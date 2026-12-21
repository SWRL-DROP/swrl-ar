#!/usr/bin/env python3
"""Build the DYNAMIC product page: one HTML shell + one Velo snippet that make
the Wix dynamic product page update per product.

How it works
------------
- product-page-dynamic.html goes into the page's HtmlComponent (#html1) via
  Edit Code (paste the whole file). It is the same template and the
  same CSS as the static pages, but with empty containers and a renderProduct()
  function. It holds a small built-in catalogue (titles, thumbnail, URL, group,
  sort order) ONLY for the Related products cards.
  Gallery: the shell looks for the gallery under several field keys
  (mediaGallery, gallery, ...) and scans every field of the item for an
  array of image URIs, so it works whatever the collection's field key is.
  It also accepts direct static.wixstatic.com URLs, not just wix:image:// URIs.
- product-page-dynamic-velo.js goes into the page's Page Code tab (Velo).
  It reads the current product from the page dataset and posts it to the
  HtmlComponent. The two sides handshake: the shell posts "ready" when its
  iframe loads, and the page code sends the product only after that, so no
  message is ever lost to a race.
- The current product's data comes LIVE from the CMS (title, image, gallery,
  description bullets, documents), so edits in the CMS show up with no
  re-export. Only the Related cards use the built-in catalogue (regenerate
  this script only if products are added/removed/renamed).

Field keys: the shell reads the dataset item with defensive fallbacks
(title, image, mediaGallery, description, shortDescription, sortOrder,
length, waterStorage, soilCapacity, product, multiDocument, document).
The confirmed keys from Dean's editor screenshot are title, length, width,
height, waterStorage, soilCapacity; the rest are Wix's standard auto-generated
keys for those CMS column titles.

Re-run: python3 build_dynamic_page.py
"""
import csv
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

from build_product_pages import (  # noqa: E402
    BASE_COLOR_BY_TITLE, COLORS, PAGE_TEMPLATE, best_line, build_product,
    color_slug_from_filename, related_for,
)

CSV_PATH = Path.home() / "workspace/user/files/Products.csv"
SITE = "https://www.swrl.com"

SHELL_TEMPLATE = r"""<!doctype html>
<!-- DYNAMIC PRODUCT PAGE — Sybertech Millennium Series
Paste this WHOLE file into the page's HtmlComponent (#html1) via Edit Code.
It renders whichever product the page's Velo code sends it - one file serves
all products on the dynamic page. Do NOT paste this into the Velo Page Code
tab; the Velo snippet is the separate file product-page-dynamic-velo.js.
HOW IT WORKS: the shell posts "ready" to the page when its iframe loads; the
Velo code answers with the current product from the dataset, and the shell
renders it. Product data comes live from the CMS, so CMS edits show up with
no re-export. Only the Related products cards use the built-in catalogue
below (regenerate with build_dynamic_page.py if products are added/removed).
CALCULATOR LINKS: the two calculator links are "#" placeholders - replace
them with the live calculator page URLs once the calculators are published.
-->
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<meta name="color-scheme" content="light" />
<link rel="icon" href="data:," />
<title>Self-Watering Planter — Sybertech</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800;900&family=IBM+Plex+Mono:wght@500;600&display=swap" rel="stylesheet">
<style>
__CSS__
/* Engineered Features + Why It Works: two cards side by side (dynamic
   shell only, so the static pages keep the shared CSS untouched). */
.feat-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:18px;align-items:stretch}
.feat-grid.feat-single{grid-template-columns:1fr}
.feat-grid section.card{margin-top:0;padding:26px 28px;border-radius:16px;box-shadow:0 6px 20px rgba(19,32,23,.06),0 1px 4px rgba(19,32,23,.05)}
.feat-head{display:flex;align-items:center;gap:12px;margin-bottom:16px}
.feat-head h2{margin:0;font-size:21px}
.feat-icon{flex:0 0 auto;width:40px;height:40px;border-radius:10px;background:#e8f3ea;color:var(--green);display:flex;align-items:center;justify-content:center}
.feat-icon svg{width:20px;height:20px}
ul.feat-list{margin:0;padding:0;list-style:none}
ul.feat-list li{position:relative;padding-left:20px;margin:0 0 14px;line-height:1.55;color:var(--ink-2);font-size:15.5px}
ul.feat-list li:last-child{margin-bottom:0}
ul.feat-list li::before{content:"";position:absolute;left:2px;top:.52em;width:7px;height:7px;border-radius:50%;background:var(--green)}
ul.feat-list strong{color:var(--ink);font-weight:800}
@media(max-width:719px){.feat-grid{grid-template-columns:1fr}.feat-grid section.card{padding:22px}}
</style>
</head>
<body>
<div class="gal-overlay" id="galOverlay" style="display:none" role="dialog" aria-label="Photo viewer">
  <button class="gal-ov-close" type="button" id="galOvClose" aria-label="Close">&#10005;</button>
  <button class="gal-ov-arrow prev" type="button" id="galOvPrev" aria-label="Previous photo">&#8249;</button>
  <img id="galOvImg" src="" alt="">
  <button class="gal-ov-arrow next" type="button" id="galOvNext" aria-label="Next photo">&#8250;</button>
  <div class="gal-ov-count" id="galOvCount"></div>
</div>
<div class="wrap">
  <div id="loading" style="padding:40px 0;text-align:center;color:var(--muted);font-weight:700">Loading product…</div>
  <div id="pageBody" style="display:none">
    <div class="eyebrow">Sybertech · Millennium Series</div>
    <h1 id="prodTitle"></h1>
    <p class="pitch" id="prodPitch"></p>
    <p class="prodno" id="prodNo"></p>
    <div class="top-actions"><a class="btn btn-primary top-quote" href="https://www.swrl.com/request-quote" target="_top">✉ Request a Quote</a><div class="prod-switch"><label for="prodSelect">Product</label><select id="prodSelect" aria-label="Choose a product"></select></div></div>

    <div class="gal-side">
    <section class="card gallery" aria-label="Product photos">
      <div class="main-photo">
        <button class="nav-arrow prev" type="button" id="galPrev" aria-label="Previous photo">‹</button>
        <img id="galMain" src="" alt="">
        <button class="nav-arrow next" type="button" id="galNext" aria-label="Next photo">&#8250;</button>
        <button class="gal-expand" type="button" id="galExpandBtn" aria-label="View photo full screen">&#10548; Full screen</button>
      </div>
      <div class="thumbs-wrap">
        <button class="thumb-nav prev" type="button" id="thumbPrev" aria-label="Scroll photos left">‹</button>
        <div class="thumbs" id="galThumbs" role="group" aria-label="Choose a photo"></div>
        <button class="thumb-nav next" type="button" id="thumbNext" aria-label="Scroll photos right">&#8250;</button>
      </div>
      <p class="gal-hint">Double-click the photo to view it full screen</p>
    </section>

    <section class="card color-section" id="colorSection" aria-label="Choose a color" style="display:none">
      <h2>Choose a color</h2>
      <p class="color-line">Color: <strong id="colorName">Millstone</strong></p>
      <div id="swatchRows"></div>
    </section>
    </div>

    <section class="card" aria-label="Specifications">
      <h2>Specifications</h2>
      <table class="spec-table">
        <thead><tr><th>Spec</th><th>Value</th></tr></thead>
        <tbody id="specBody"></tbody>
      </table>
      <p class="spec-note" id="weightsNote">*Weights may vary depending on soil/plants used</p>
    </section>

    <div class="feat-grid" id="featGrid">
    <section class="card" id="featuresCard" aria-label="Engineered Features">
      <div class="feat-head"><span class="feat-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M6 4v16M12 4v16M18 4v16"/><circle cx="6" cy="9" r="2.4" fill="#e8f3ea"/><circle cx="12" cy="15" r="2.4" fill="#e8f3ea"/><circle cx="18" cy="7" r="2.4" fill="#e8f3ea"/></svg></span><h2>Engineered Features</h2></div>
      <ul class="feat-list" id="featuresList"></ul>
    </section>

    <section class="card" id="benefitsCard" aria-label="Why It Works">
      <div class="feat-head"><span class="feat-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 3.2c3.4 4.1 5.8 7.4 5.8 10.2a5.8 5.8 0 1 1-11.6 0C6.2 10.6 8.6 7.3 12 3.2Z"/></svg></span><h2>Why It Works</h2></div>
      <ul class="feat-list" id="benefitsList"></ul>
    </section>
    </div>

    <section class="card" aria-label="Applications">
      <h2>Where it works</h2>
      <div class="chips" id="appsChips"></div>
    </section>

    <section class="card calc-callout" id="calcSection" aria-label="Plan your project">
      <h2>Plan how many you need</h2>
      <p>Work out the count and spacing for your project.</p>
      <p><a class="btn btn-primary btn-estimator" href="https://www.swrl.com/planter-estimator" target="_top">Open the Planter Spacing Estimator &rarr;</a></p>
      <div class="tape-strip" aria-hidden="true"><div class="tape-planters"><svg class="tape-planter" viewBox="0 0 64 52" aria-hidden="true" focusable="false"><path d="M32 24C26 12 20 10 18 16c4 6 10 8 14 8Z" fill="#7cc79a"/><path d="M32 24c-2-16 2-20 8-16 0 8-4 16-8 16Z" fill="#57b878"/><path d="M32 24c6-12 12-14 14-8-4 6-10 8-14 8Z" fill="#3a9e5f"/><path d="M12 24h40l-4 22H16Z" fill="#f4f6f1"/><rect x="10" y="22" width="44" height="5" rx="2" fill="#ffffff"/></svg><svg class="tape-planter" viewBox="0 0 64 52" aria-hidden="true" focusable="false"><path d="M32 24C26 12 20 10 18 16c4 6 10 8 14 8Z" fill="#7cc79a"/><path d="M32 24c-2-16 2-20 8-16 0 8-4 16-8 16Z" fill="#57b878"/><path d="M32 24c6-12 12-14 14-8-4 6-10 8-14 8Z" fill="#3a9e5f"/><path d="M12 24h40l-4 22H16Z" fill="#f4f6f1"/><rect x="10" y="22" width="44" height="5" rx="2" fill="#ffffff"/></svg><svg class="tape-planter" viewBox="0 0 64 52" aria-hidden="true" focusable="false"><path d="M32 24C26 12 20 10 18 16c4 6 10 8 14 8Z" fill="#7cc79a"/><path d="M32 24c-2-16 2-20 8-16 0 8-4 16-8 16Z" fill="#57b878"/><path d="M32 24c6-12 12-14 14-8-4 6-10 8-14 8Z" fill="#3a9e5f"/><path d="M12 24h40l-4 22H16Z" fill="#f4f6f1"/><rect x="10" y="22" width="44" height="5" rx="2" fill="#ffffff"/></svg><svg class="tape-planter" viewBox="0 0 64 52" aria-hidden="true" focusable="false"><path d="M32 24C26 12 20 10 18 16c4 6 10 8 14 8Z" fill="#7cc79a"/><path d="M32 24c-2-16 2-20 8-16 0 8-4 16-8 16Z" fill="#57b878"/><path d="M32 24c6-12 12-14 14-8-4 6-10 8-14 8Z" fill="#3a9e5f"/><path d="M12 24h40l-4 22H16Z" fill="#f4f6f1"/><rect x="10" y="22" width="44" height="5" rx="2" fill="#ffffff"/></svg><svg class="tape-planter" viewBox="0 0 64 52" aria-hidden="true" focusable="false"><path d="M32 24C26 12 20 10 18 16c4 6 10 8 14 8Z" fill="#7cc79a"/><path d="M32 24c-2-16 2-20 8-16 0 8-4 16-8 16Z" fill="#57b878"/><path d="M32 24c6-12 12-14 14-8-4 6-10 8-14 8Z" fill="#3a9e5f"/><path d="M12 24h40l-4 22H16Z" fill="#f4f6f1"/><rect x="10" y="22" width="44" height="5" rx="2" fill="#ffffff"/></svg><svg class="tape-planter" viewBox="0 0 64 52" aria-hidden="true" focusable="false"><path d="M32 24C26 12 20 10 18 16c4 6 10 8 14 8Z" fill="#7cc79a"/><path d="M32 24c-2-16 2-20 8-16 0 8-4 16-8 16Z" fill="#57b878"/><path d="M32 24c6-12 12-14 14-8-4 6-10 8-14 8Z" fill="#3a9e5f"/><path d="M12 24h40l-4 22H16Z" fill="#f4f6f1"/><rect x="10" y="22" width="44" height="5" rx="2" fill="#ffffff"/></svg></div></div>
    </section>

    <section class="card" aria-label="Related products">
      <h2>Related products</h2>
      <div class="related-grid" id="relatedGrid"></div>
    </section>

    <section class="card" id="docsSection" aria-label="Downloads">
      <h2>Downloads</h2>
      <div class="dl-grid" id="docsGrid"></div>
    </section>

  </div>
</div>

<script>
(function(){
"use strict";
/* Built-in catalogue - ONLY used for the Related products cards. */
var CATALOGUE = __CATALOGUE_JSON__;
/* Built-in gallery catalogue - FALLBACK only. The live gallery from the CMS
   is tried first (see findGallery). In production the live read has been
   returning just 1 photo per planter, for an unknown reason, so when it
   yields fewer than 2 photos the page uses this built-in gallery for the
   product instead. Regenerate with build_dynamic_page.py if gallery photos
   are added/removed in the CMS. */
var GALLERY_CATALOGUE = __GALLERY_JSON__;
/* Built-in downloads catalogue - FALLBACK only, same pattern as the gallery:
   the live docs from the CMS are tried first; when they come back empty the
   page uses this built-in set for the product. Regenerate with
   build_dynamic_page.py if downloads change in the CMS. */
var DOCS_CATALOGUE = __DOCS_JSON__;
/* Built-in color catalogue - FALLBACK only, same pattern as the gallery:
   the live color photos from the CMS are tried first; when none come back
   the page uses this built-in set for the product. The tinted photos live
   in the product's Media Gallery as planter-<slug>.jpg; the base color
   needs no tint (the original photo IS the base color) and maps to the
   primary image. */
var COLOR_CATALOGUE = __COLOR_JSON__;
var COLORS = __COLORS_JSON__;
/* Base color per product: the color of the product's primary photo, which
   needs no tint and is the default selection. 54" Rectangular is Millstone;
   34" Square is Sandstone (Dean, Nov 15). Anything not listed defaults to
   Millstone. */
var BASE_COLORS = __BASE_JSON__;
function baseSlug(title){ return BASE_COLORS[title] || "millstone"; }
var currentBaseSlug = "millstone";
/* Why It Works bullets are built per product by benefitsFor() below, so the
   reservoir capacity and filter-column count match the planter on screen. */
var PITCH_54 = "A large self-watering rectangular planter for streetscapes, bike lanes, and entrances — no daily watering.";
var APPLICATIONS = {
  ground: ["Protected bike lanes", "Streetscape beautification", "Outdoor patios / parklets", "School and community gardens"],
  hanging: ["Streetscape beautification", "Outdoor patios / parklets", "Entrances"],
  sconce: ["Entrances", "Outdoor patios / parklets", "Building exteriors"]
};

function esc(s){ return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
function cleanText(s){
  if(!s) return "";
  var d = s.replace(/<[^>]+>/g, " ");
  d = d.replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");
  return d.replace(/\s+/g, " ").trim();
}
function displayTitle(t){ return (t||"").replace(/(\d+)\s+Inch\b/g, '$1"'); }
function productGroup(title){
  if(/Hanging/.test(title)) return "hanging";
  if(title.trim().toLowerCase()==="sconce") return "sconce";
  return "ground";
}
function cm(i){ return Math.round(parseFloat(i)*2.54); }
/* Accepts both the wix:image:// URI the CMS hands over and a direct
   static.wixstatic.com URL. Returns {base, id, name} or null (.heic skipped). */
function imageParts(uri){
  if(!uri || typeof uri!=="string") return null;
  var m;
  if(uri.indexOf("wix:image://v1/")===0){
    m = uri.match(/^wix:image:\/\/v1\/([^\/]+)\/([^#]+)/);
    if(!m || /\.heic$/i.test(m[2])) return null;
    return { base:"https://static.wixstatic.com/media/"+m[1], id:m[1], name:m[2] };
  }
  if(uri.indexOf("https://static.wixstatic.com/media/")===0){
    m = uri.match(/^https:\/\/static\.wixstatic\.com\/media\/([^\/]+)\/(?:v1\/(?:fit|fill)\/[^\/]+\/)?([^?#]+)/);
    if(!m || /\.heic$/i.test(m[2])) return null;
    return { base:"https://static.wixstatic.com/media/"+m[1], id:m[1], name:m[2] };
  }
  return null;
}
function wixImageUrl(uri){ return imageParts(uri); }
/* A tinted color photo is recognised by its filename: planter-<slug>.jpg
   (the file Dean uploads to the product's Color Options field — or, as a
   fallback, to its Media Gallery). Returns the slug or null. Works on both
   wix:image:// URIs and static.wixstatic.com URLs. */
function colorSlugFromUrl(url){
  if(!url || typeof url!=="string") return null;
  var name = url.split("/").pop().split("#")[0].split("?")[0];
  try{ name = decodeURIComponent(name); }catch(e){}
  var m = name.toLowerCase().match(/^planter-([a-z-]+)\.(jpg|jpeg|png)$/);
  if(!m) return null;
  for(var i=0;i<COLORS.length;i++){ if(COLORS[i][1]===m[1]) return m[1]; }
  return null;
}
/* Turn any gallery-shaped value into [{src:{base,id,name}, title}].
   Handles: an array of {type,src,title} objects (the CMS shape), an array of
   plain URI strings, a JSON string, or an object with an .items array. */
function galleryItemsFrom(val){
  var arr = val;
  if(typeof val==="string"){ try{ arr=JSON.parse(val); }catch(e){ return []; } }
  if(arr && typeof arr==="object" && !Array.isArray(arr) && Array.isArray(arr.items)) arr = arr.items;
  if(!Array.isArray(arr)) return [];
  var out=[];
  arr.forEach(function(it){
    if(typeof it==="string"){ var p=imageParts(it); if(p) out.push({src:p, title:""}); return; }
    if(!it || typeof it!=="object") return;
    if(it.type && it.type!=="image") return; /* skip wix:video items */
    var p2=imageParts(it.src || it.image || it.url || it.fileUrl || "");
    if(p2) out.push({src:p2, title:(it.title||"")});
  });
  return out;
}
/* The gallery lives in the CMS Media Gallery field — field ID "mediagallery"
   (lowercase). Try that first, then the other known keys, then scan every
   field of the item for an array of image URIs. */
function findGallery(item){
  var keys=["mediagallery","mediaGallery","gallery","media","additionalImages","images","productGallery","mediaGalleryItems","extraImages"];
  var i, g;
  for(i=0;i<keys.length;i++){ g=galleryItemsFrom(item[keys[i]]); if(g.length) return g; }
  /* Last resort: scan every field except the primary image and the document
     fields — the color-chart image in Multi Document is not a photo. */
  var skip={image:true, multiDocument:true, document:true};
  for(var k in item){
    if(skip[k] || !Object.prototype.hasOwnProperty.call(item, k)) continue;
    g=galleryItemsFrom(item[k]);
    if(g.length) return g;
  }
  return [];
}
function sizedUrl(base, filename, w, h, q){
  q = q||80;
  return base + "/v1/fit/w_"+w+",h_"+h+",al_c,q_"+q+",enc_avif,quality_auto/" + filename.replace(/ /g, "%20");
}
function wixDocUrl(uri){
  if(!uri) return null;
  if(uri.indexOf("wix:document://v1/ugd/")===0){
    var m = uri.match(/^wix:document:\/\/v1\/ugd\/([^\/]+\.pdf)(?:\/(.*))?$/);
    if(!m) return null;
    return { url:"https://docs.wixstatic.com/ugd/"+m[1], label:decodeURIComponent(m[2]||m[1]) };
  }
  if(uri.indexOf("wix:image://v1/")===0){
    var im = wixImageUrl(uri);
    if(!im) return null;
    return { url:im.base, label:decodeURIComponent(im.name) };
  }
  return null;
}
function parseBullets(descHtml){
  var out=[]; if(!descHtml) return out;
  var re=/<li>([\s\S]*?)<\/li>/g, m;
  while((m=re.exec(descHtml))!==null){ var t=cleanText(m[1]); if(t) out.push(t); }
  return out;
}
function parseSpecs(row, bullets){
  var blob = bullets.join("\n");
  var rows=[];
  function add(label, value){ if(value) rows.push([label, value]); }
  var dims=null, m;
  var lf = row.length||"";
  m = lf.match(/Diameter:\s*([\d.]+)"\s*\n?\s*Height:\s*([\d.]+)"/);
  if(m){ dims = m[1]+'" dia. × '+m[2]+'" H ('+cm(m[1])+' dia. × '+cm(m[2])+' cm)'; }
  else {
    m = lf.match(/Length:\s*([\d.]+)"\s*\n?\s*Width:\s*([\d.]+)"\s*\n?\s*Height:\s*([\d.]+)"/);
    if(m){ dims = m[1]+'" × '+m[2]+'" × '+m[3]+'" ('+cm(m[1])+' × '+cm(m[2])+' × '+cm(m[3])+' cm)'; }
  }
  if(!dims && bullets.length){
    var b0 = bullets[0].replace(/[”″]/g, '"');
    if(/\d/.test(b0) && (/x/i.test(b0) || /dia/i.test(b0))) dims = b0;
  }
  add("Dimensions (L × W × H)", dims);
  var res=null;
  m = blob.match(/Water Reservoir Capacity of\s*([\d.]+)\s*Litres?\s*or\s*([\d.]+)\s*US Gallons?/i);
  if(m){ res = m[1]+" L / "+m[2]+" US gal"; }
  else {
    var ws = row.waterStorage||"";
    m = ws.match(/([\d.]+)\s*US Gallons?\s*\n?\s*([\d.]+)\s*Litres?/);
    if(m) res = m[2]+" L / "+m[1]+" US gal";
  }
  add("Reservoir", res);
  var soil=null;
  m = blob.match(/([\d.]+)\s*Cubic Feet of Soil/i);
  if(m){ soil = m[1]+" cu ft"; }
  else {
    m = (row.soilCapacity||"").match(/([\d.]+)\s*Cubic Feet/);
    if(m) soil = m[1]+" cu ft";
  }
  add("Soil capacity", soil);
  m = blob.match(/Soil depth\s*([\d.]+)\s*[”"]/i);
  add("Soil depth", m ? m[1]+'"' : null);
  m = blob.match(/Comes with\s*(\d+)\s*pieces? of rock wool/i);
  add("Rock wool", m ? m[1]+" pieces" : null);
  m = blob.match(/(\d+)\s*filter columns?/i);
  add("Filter columns", m ? m[1] : null);
  m = blob.match(/Planter weight unfilled:\s*([\d.]+)\s*kgs?\s*\/\s*([\d.]+)\s*lbs?/i);
  add("Weight — unfilled", m ? m[1]+" kg / "+m[2]+" lb" : null);
  m = blob.match(/Planter weight filled:\s*([\d.]+)\s*kgs?\s*\/\s*([\d.]+)\s*lbs?/i);
  add("Weight — filled", m ? m[1]+" kg / "+m[2]+" lb" : null);
  if(/One-piece/i.test(blob)) add("Construction", "One-piece roto-mould, UV-protected virgin polyethylene");
  add("Product #", row.productNo || null);
  return rows;
}
/* Engineered Features: [CMS keyword, bold lead-in, explanation]. A feature
   only shows when the product's CMS bullets actually mention it, so hanging
   baskets and the sconce (no filler tube, no forklift slots) show just the
   overflow drain and cleanout access they really have. */
var FEATURE_PATTERNS = [
  ["filler tube", "Filler tube with tethered cap", "convenient top-fill access while preventing lost or vandalized caps."],
  ["overflow drain", "Overflow drain", "the planter is never over-saturated by heavy rainfall or over-watering."],
  ["cleanout", "Cleanout access", "simple reservoir maintenance between planting seasons."],
  ["forklift", "Forklift & strap slots", "built-in lifting slots for fast, safe placement and relocation."]
];
function parseFeatures(bullets, group){
  var feats=[]; var blob=bullets.join("\n").toLowerCase();
  FEATURE_PATTERNS.forEach(function(p){ if(blob.indexOf(p[0])!==-1) feats.push([p[1], p[2]]); });
  /* Ground planters all have lifting slots, even when the CMS bullets do
     not call out the forklift/strap wording specifically. */
  if(group==="ground" && blob.indexOf("forklift")===-1){
    feats.push(["Built-in lifting slots", "for fast, safe placement and relocation."]);
  }
  return feats;
}
/* Why It Works: [bold lead-in, explanation] pairs. Reservoir capacity and
   filter-column count come from the product's own specs/bullets (the same
   values parseSpecs puts in the spec table); generic wording when a
   product has no value. The old "Built-in lifting slots" benefit is gone —
   it duplicated the Engineered Features forklift bullet. */
function benefitsFor(specs, bullets){
  var res=null, cols=null, cones=null;
  (specs||[]).forEach(function(r){
    var m;
    if(r[0]==="Reservoir"){ m=String(r[1]).match(/^([\d.]+)\s*L\b/); if(m) res=m[1]; }
    if(r[0]==="Filter columns"){ cols=String(r[1]); }
  });
  if(!cols){
    var m=(bullets||[]).join("\n").match(/(\d+)\s*filter cones?/i);
    if(m) cones=m[1];
  }
  var capillary = cols
    ? "Capillary action via "+cols+" filter column"+(cols==="1"?"":"s")
    : cones
      ? "Capillary action via "+cones+" filter cone"+(cones==="1"?"":"s")
      : "Capillary action via filter columns";
  return [
    [res ? "Large "+res+" L water reservoir" : "Large water reservoir",
     "eliminates daily watering schedules and cuts labour costs."],
    ["Up to 80% reduction in water usage",
     "compared to conventional top-watered planters."],
    [capillary,
     "feeds water upward through the soil, encouraging deep, resilient root growth."],
    ["Dry soil surface area",
     "reduces weed germination and keeps streetscapes cleaner."]
  ];
}
function pick(obj){
  for(var i=1;i<arguments.length;i++){
    var k=arguments[i];
    if(obj && obj[k]!==undefined && obj[k]!==null && obj[k]!=="") return obj[k];
  }
  return "";
}
/* Downloads: display titles match the download cards on swrl.com. */
var DL_ORDER = {
  "Self-Watering Planters Installation Instructions": 0,
  "Self-Watering Planters PowerPoint Presentation": 1,
  "Self-Watering Planters Soil & Water Capacities": 2,
  "Self-Watering Planters Color Options": 3
};
function docDisplay(label, url){
  var low = (label||"").toLowerCase();
  var isPdf = /\.pdf$/i.test(url||"");
  if(low.indexOf("installation instruction")!==-1) return ["Self-Watering Planters Installation Instructions", "pdf"];
  if(low.indexOf("powerpoint")!==-1) return ["Self-Watering Planters PowerPoint Presentation", "pdf"];
  if(low.indexOf("soil and water")!==-1) return ["Self-Watering Planters Soil & Water Capacities", "pdf"];
  if(low.indexOf("color chart")!==-1 || low.indexOf("color chart")!==-1 || !isPdf) return ["Self-Watering Planters Color Options", "image"];
  var title = (label||"").replace(/\.(pdf|docx?|xlsx?|pptx?)$/i, "").trim();
  return [title||"Download", isPdf ? "pdf" : "image"];
}
function downloadCards(docs){
  var seen={}; var list=[];
  docs.forEach(function(d){
    var dd=docDisplay(d.label, d.url); var title=dd[0], kind=dd[1];
    if(!seen[title]){ seen[title]=true; list.push({title:title, kind:kind, url:d.url}); }
  });
  list.sort(function(a,b){
    var oa=(DL_ORDER[a.title]===undefined?4:DL_ORDER[a.title]);
    var ob=(DL_ORDER[b.title]===undefined?4:DL_ORDER[b.title]);
    return (oa-ob) || (a.title<b.title?-1:a.title>b.title?1:0);
  });
  var out="";
  list.forEach(function(c){
    var icon = c.kind==="image"
      ? '<span class="dl-icon"><img src="'+esc(c.url)+'" alt="Color chart" loading="lazy"></span>'
      : '<span class="dl-icon dl-pdf" aria-hidden="true">PDF</span>';
    var body = '<span class="dl-body"><b>'+esc(c.title)+'</b><span class="dl-click">Click Here <span class="dl-arrow">›</span></span></span>';
    if(c.kind==="image"){
      out += '<button type="button" class="dl-card dl-color" data-img="'+esc(c.url)+'">'+icon+body+'</button>';
    } else {
      out += '<a class="dl-card" href="'+esc(c.url)+'" target="_blank" rel="noopener">'+icon+body+'</a>';
    }
  });
  return out;
}
/* Color Options opens the "Color Chart" lightbox on the page. The embed
   cannot open a lightbox itself, so it asks the page code (Velo) via
   postMessage. If no answer comes back within 800ms (old page code, or the
   lightbox missing), the color-chart image opens in a new tab instead. */
var colorChartTimer=null; var colorChartAcked=false;
function openColorChart(url){
  colorChartAcked=false;
  if(window.parent && window.parent.postMessage){ window.parent.postMessage({type:"openLightbox", name:"Color Chart", url:url}, "*"); }
  if(colorChartTimer) clearTimeout(colorChartTimer);
  colorChartTimer=setTimeout(function(){ if(!colorChartAcked){ window.open(url, "_blank"); } }, 800);
}
function productFromItem(item){
  var rawTitle = item.title || "";
  var title = displayTitle(rawTitle);
  var group = productGroup(rawTitle);
  var bullets = parseBullets(item.description || "");
  /* The primary photo is the FIRST image of the Media Gallery — the old
     "image" field is not referenced anymore. */
  var gallery=[]; var seen={};
  var colorPhotos={};
  var base = baseSlug(title);
  var gal = findGallery(item);
  if(!gal.length && typeof console!=="undefined" && console.warn){
    console.warn("Product page: no gallery found for this product. Item keys:", Object.keys(item||{}));
  }
  gal.forEach(function(it){
    var u = it.src;
    if(!u || seen[u.id]) return;
    seen[u.id]=true;
    /* Tinted color photo: the color selector's, never the gallery's.
       The base color is the original photo, so a tint in the base color
       is ignored. */
    var cslug = colorSlugFromUrl(u.name);
    if(cslug){
      if(cslug!==base) colorPhotos[cslug]=sizedUrl(u.base, u.name, 1200, 900);
      return;
    }
    gallery.push({ thumb:sizedUrl(u.base, u.name, 160, 120), full:sizedUrl(u.base, u.name, 1200, 900), alt:(it.title||"").trim()||title });
  });
  /* Live gallery read has been returning just 1 photo per planter in
     production. Keep whatever the live read returned (a newly added CMS
     photo shows up here if the dataset delivers it) and fill in the rest
     from the built-in gallery (same data, from the CMS export), instead
     of throwing the live photos away. A new photo still needs a
     re-export + rebuild only if the live read does not deliver it at
     all — see the wix-data trial Velo for the full fix. */
  if(gallery.length < 2){
    var embedded = GALLERY_CATALOGUE[title] || [];
    if(embedded.length >= 2){
      var have = {};
      gallery.forEach(function(s){ have[s.full]=true; });
      var merged = gallery.slice();
      embedded.forEach(function(s){
        if(!have[s.full]){ merged.push({ thumb:s.thumb, full:s.full, alt:s.alt||title }); have[s.full]=true; }
      });
      if(typeof console!=="undefined" && console.log){ console.log("Product page: live gallery had only "+gallery.length+" photo(s) for "+title+"; showing those first, plus "+(merged.length-gallery.length)+" from the built-in gallery ("+merged.length+" total)."); }
      gallery = merged;
    }
  }
  /* Primary = first photo of the final gallery (live first, baked fill-in
     behind it); the rest are the gallery thumbnails. */
  var primary = null;
  if(gallery.length){
    primary = { thumb:gallery[0].thumb, full:gallery[0].full, alt:title+" — Millennium Series self-watering planter" };
    gallery = gallery.slice(1);
  }
  /* The tints live in their own CMS field (Color Options, field ID
     colorOptions) — read them directly when the dataset exposes the field,
     so the live page picks up new colors without a rebuild. */
  galleryItemsFrom(item.colorOptions).forEach(function(it){
    var u = it.src; if(!u) return;
    var cslug = colorSlugFromUrl(u.name);
    if(cslug && cslug!==base) colorPhotos[cslug]=sizedUrl(u.base, u.name, 1200, 900);
  });
  /* Color photos come from the live gallery read when it works; when the
     page fell back to the built-in gallery, take them from the built-in
     color catalogue instead (same CMS data). */
  if(!Object.keys(colorPhotos).length){
    colorPhotos = COLOR_CATALOGUE[title] || {};
  }
  var pitch = cleanText(item.shortDescription||"");
  if(!pitch){ pitch = title.indexOf('54"')===0 ? PITCH_54 : "A self-watering "+title.toLowerCase()+" planter with a large reservoir — no daily watering, up to 80% less water."; }
  var docs=[]; var seenDocs={};
  [item.multiDocument, item.document].forEach(function(col){
    var vals=[];
    if(Array.isArray(col)) vals=col;
    else if(typeof col==="string" && col){
      try{ vals=JSON.parse(col); if(typeof vals==="string") vals=[vals]; }catch(e){ vals=[col]; }
    }
    vals.forEach(function(v){ var d=wixDocUrl(v); if(d && !seenDocs[d.url]){ seenDocs[d.url]=true; docs.push(d); } });
  });
  var productNo = String(pick(item, "product", "productNumber", "productNo", "product #", "productNum")||"").replace(/^Product #\s*/, "");
  var specs = parseSpecs({length:item.length||"", waterStorage:item.waterStorage||"", soilCapacity:item.soilCapacity||"", productNo:productNo}, bullets);
  return {
    title:title, group:group,
    sort: parseInt(item.sortOrder, 10) || 999,
    productNo: productNo,
    primary:primary, gallery:gallery, colors:colorPhotos, pitch:pitch,
    specs: specs,
    features: parseFeatures(bullets, group),
    benefits: benefitsFor(specs, bullets),
    applications: APPLICATIONS[group],
    docs: docs,
    weightsNote: (item.description||"").indexOf("*Weights may vary depending on soil/plants used")!==-1
  };
}
function relatedFor(p){
  if(p.title.indexOf('54"')===0){
    var want=['48" Divider', '48" Flat End', '20" Hanging Basket'];
    var byTitle={}; CATALOGUE.forEach(function(c){ byTitle[c.title]=c; });
    return want.map(function(t){ return byTitle[t]; }).filter(Boolean);
  }
  var same = CATALOGUE.filter(function(c){ return c.group===p.group && c.title!==p.title; });
  same.sort(function(a,b){ return (Math.abs(a.sort-p.sort)-Math.abs(b.sort-p.sort)) || (a.sort-b.sort); });
  var picks = same.slice(0,3);
  if(picks.length<3){
    var rest = CATALOGUE.filter(function(c){ return c.title!==p.title && c.group==="ground" && picks.indexOf(c)===-1; });
    rest.sort(function(a,b){ return (Math.abs(a.sort-p.sort)-Math.abs(b.sort-p.sort)) || (a.sort-b.sort); });
    picks = picks.concat(rest.slice(0,3-picks.length));
  }
  return picks;
}
var $ = function(id){ return document.getElementById(id); };
var slides=[], current=0;
function showSlide(i){
  if(!slides.length) return;
  current = (i+slides.length)%slides.length;
  var t = slides[current];
  var main = $("galMain");
  /* Re-measure when the new photo finishes loading (set before src, so it
     fires even for cached images): a taller photo makes the page longer,
     and the embed has to grow with it instead of scrolling inside itself. */
  main.onload = function(){ sendHeight(); };
  main.src = t.full; main.alt = t.alt;
  var btns = document.querySelectorAll(".thumb");
  for(var j=0;j<btns.length;j++) btns[j].setAttribute("aria-pressed", j===current?"true":"false");
  /* Keep the color selector in sync with the gallery: the primary slide is
     the base color; any other gallery photo has no color selected. */
  if(currentColors){ if(current===0){ colorUI(currentBaseSlug); } else { colorUI(null); } }
}
/* Color selector. currentColors is the tint map for the product being
   shown (slug -> full-size tint URL); the base color maps to the primary
   photo. The selector is only shown when the product has tinted photos.
   Picking a color also names it in the Request a Quote link, so the quote
   form is prefilled with the color. */
var currentColors = null;
var currentColorTitle = "";
function colorUI(slug){
  var sec = $("colorSection"); if(!sec) return;
  var btn = slug ? sec.querySelector('.swatch[data-slug="'+slug+'"]') : null;
  var all = sec.querySelectorAll(".swatch");
  for(var i=0;i<all.length;i++) all[i].setAttribute("aria-pressed", all[i]===btn ? "true" : "false");
  $("colorName").textContent = btn ? btn.getAttribute("data-name") : "—";
  var q = document.querySelector(".top-quote");
  if(q){
    var base = q.getAttribute("href").split("?")[0];
    q.setAttribute("href", btn ? base + "?message=" + encodeURIComponent(currentColorTitle + " — Color: " + btn.getAttribute("data-name")) : base);
  }
}
function selectColor(slug){
  var sec = $("colorSection"); if(!sec || !currentColors) return;
  var btn = sec.querySelector('.swatch[data-slug="'+slug+'"]');
  if(!btn) return;
  var main = $("galMain");
  main.onload = function(){ sendHeight(); };
  main.src = btn.getAttribute("data-full");
  main.alt = btn.getAttribute("data-name") + " " + currentColorTitle;
  colorUI(slug);
  var isBase = slug === currentBaseSlug;
  var btns = document.querySelectorAll(".thumb");
  for(var j=0;j<btns.length;j++) btns[j].setAttribute("aria-pressed", isBase && j===0 ? "true" : "false");
}
function buildColorSection(p){
  var sec = $("colorSection"); if(!sec) return;
  var q = document.querySelector(".top-quote");
  function resetQuote(){ if(q) q.setAttribute("href", q.getAttribute("href").split("?")[0]); }
  /* AR products (Dec 3, 2026, Dean): the AR card is the colour picker now,
     so the old tint-image picker is hidden. No more colour shading images
     for products with a 3D model. */
  if(typeof AR_MODELS !== "undefined" && AR_MODELS[p.title]){ sec.style.display="none"; currentColors=null; resetQuote(); return; }
  var cols = p.colors || {};
  if(!Object.keys(cols).length || !p.primary){ sec.style.display="none"; currentColors=null; resetQuote(); return; }
  currentColors = cols;
  currentColorTitle = p.title + " Self-Watering Planter";
  var base = baseSlug(p.title);
  currentBaseSlug = base;
  var present = [];
  COLORS.forEach(function(c){
    var name=c[0], slug=c[1], hex=c[2];
    if(slug===base) present.push({name:name, slug:slug, hex:hex, full:p.primary.full});
    else if(cols[slug]) present.push({name:name, slug:slug, hex:hex, full:cols[slug]});
  });
  if(present.length < 2){ sec.style.display="none"; currentColors=null; resetQuote(); return; }
  /* Grouped by finish (Dean, Nov 15): "Standard color" (the 12 solid
     colors) then "Stone finish" (the 5 speckled colors — Greystone,
     Sandstone, Millstone, Greenstone, Bluestone — the bottom row of the
     chart). Compact 5-column grids of 34px squares, chart order within
     each group; the base color maps to the primary photo. */
  var STONE = {greystone:1, sandstone:1, millstone:1, greenstone:1, bluestone:1};
  function swatchBtn(s){
    return '<button type="button" class="swatch" data-slug="'+esc(s.slug)+'" data-full="'+esc(s.full)+'" data-name="'+esc(s.name)+'" aria-pressed="'+(s.slug===base?"true":"false")+'"><span class="sw-chip" style="background:'+esc(s.hex)+'"></span><span class="sw-name">'+esc(s.name)+'</span></button>';
  }
  function groupHtml(list, label){
    if(!list.length) return "";
    var h = '<div class="sw-group"><h3>'+label+'</h3><div class="swatch-grid">';
    list.forEach(function(s){ h += swatchBtn(s); });
    return h + '</div></div>';
  }
  var std = present.filter(function(s){ return !STONE[s.slug]; });
  var stone = present.filter(function(s){ return !!STONE[s.slug]; });
  var html = groupHtml(std, "Standard color") + groupHtml(stone, "Stone finish");
  $("swatchRows").innerHTML = html;
  sec.style.display = "";
  var all = sec.querySelectorAll(".swatch");
  for(var k=0;k<all.length;k++){ (function(b){ b.addEventListener("click", function(){ selectColor(b.getAttribute("data-slug")); }); })(all[k]); }
  colorUI(base);
}
function renderProduct(p){
  $("loading").style.display="none";
  $("pageBody").style.display="";
  /* Top-right product selector: all 14 planters in CMS sort order, the
     current product selected. Picking another navigates to that product's
     page (same as the related cards), so the URL, dataset and details all
     stay in sync. */
  var sel = $("prodSelect");
  if(sel){
    var opts = "";
    var currentUrl = "";
    var sorted = CATALOGUE.slice().sort(function(a,b){ return a.sort-b.sort; });
    sorted.forEach(function(c){
      opts += '<option value="'+esc(c.url)+'"'+(c.title===p.title?' selected':'')+'>'+esc(c.title)+'</option>';
      if(c.title===p.title) currentUrl = c.url;
    });
    sel.innerHTML = opts;
    if(currentUrl) sel.value = currentUrl;
    sel.onchange = function(){ if(this.value && window.top) window.top.location.href = this.value; };
  }
  $("prodTitle").innerHTML = esc(p.title)+' <span>Self-Watering Planter</span>';
  $("prodPitch").textContent = p.pitch;
  var pn = $("prodNo");
  if(p.productNo){ pn.textContent = p.productNo; pn.style.display=""; } else { pn.style.display="none"; }
  slides = [];
  if(p.primary) slides.push(p.primary);
  slides = slides.concat(p.gallery);
  var thumbsHtml = "";
  slides.forEach(function(s,i){
    thumbsHtml += '<button type="button" class="thumb" data-full="'+esc(s.full)+'" data-alt="'+esc(s.alt)+'" aria-pressed="'+(i===0?"true":"false")+'"><img src="'+esc(s.thumb)+'" alt="'+esc(s.alt)+'" loading="lazy"></button>';
  });
  $("galThumbs").innerHTML = thumbsHtml;
  var btns = document.querySelectorAll(".thumb");
  for(var i=0;i<btns.length;i++){ (function(idx){ btns[idx].addEventListener("click", function(){ showSlide(idx); }); })(i); }
  /* Clear the previous product's color map before the first slide renders,
     so showSlide's color sync does not touch the old selector. */
  currentColors = null;
  showSlide(0);
  buildColorSection(p);
  /* Two-card row: bold lead-in, then the explanation. Engineered Features
     separates them with an em dash; Why It Works runs on, as in Dean's
     reference layout. An empty card is hidden and the other goes full
     width instead of leaving a blank box. */
  function featItems(items, dash){
    var out="";
    (items||[]).forEach(function(x){
      out += "<li><strong>"+esc(x[0])+"</strong>"+(dash?" — ":" ")+esc(x[1])+"</li>";
    });
    return out;
  }
  $("featuresList").innerHTML = featItems(p.features, true);
  $("benefitsList").innerHTML = featItems(p.benefits, false);
  var hasFeatures = !!(p.features && p.features.length);
  var hasBenefits = !!(p.benefits && p.benefits.length);
  $("featuresCard").style.display = hasFeatures ? "" : "none";
  $("benefitsCard").style.display = hasBenefits ? "" : "none";
  $("featGrid").style.display = (hasFeatures || hasBenefits) ? "" : "none";
  $("featGrid").className = "feat-grid" + ((hasFeatures && hasBenefits) ? "" : " feat-single");
  var s=""; p.specs.forEach(function(r){ s+="<tr><td>"+esc(r[0])+"</td><td>"+esc(r[1])+"</td></tr>"; });
  $("specBody").innerHTML=s;
  $("weightsNote").style.display = p.weightsNote ? "" : "none";
  var a=""; p.applications.forEach(function(x){ a+='<span class="chip">'+esc(x)+"</span>"; });
  $("appsChips").innerHTML=a;
  $("calcSection").style.display = p.group==="ground" ? "" : "none";
  var rel="";
  relatedFor(p).forEach(function(r){
    rel += '<a class="rel-card" href="'+esc(r.url)+'" target="_top">';
    rel += r.thumb ? '<div class="pic"><img src="'+esc(r.thumb)+'" alt="'+esc(r.title)+'" loading="lazy"></div>' : '<div class="pic"></div>';
    rel += '<div class="body"><b>'+esc(r.title)+'</b><span>'+esc(r.best)+'</span></div></a>';
  });
  $("relatedGrid").innerHTML=rel;
  var liveDocs = p.docs || [];
  var docs = liveDocs.length ? liveDocs
    : (DOCS_CATALOGUE[p.title] || []).map(function(d){ return {label:d[0], url:d[1]}; });
  if(docs.length){
    $("docsGrid").innerHTML = downloadCards(docs);
    var cbs = document.querySelectorAll(".dl-color");
    for(var ci=0; ci<cbs.length; ci++){ (function(btn){ btn.addEventListener("click", function(){ openColorChart(btn.getAttribute("data-img")); }); })(cbs[ci]); }
    $("docsSection").style.display="";
  } else { $("docsSection").style.display="none"; }
  sendHeight();
}
$("galPrev").addEventListener("click", function(){ showSlide(current-1); });
$("galNext").addEventListener("click", function(){ showSlide(current+1); });
$("thumbPrev").addEventListener("click", function(){ $("galThumbs").scrollBy({left:-240, behavior:"smooth"}); });
$("thumbNext").addEventListener("click", function(){ $("galThumbs").scrollBy({left:240, behavior:"smooth"}); });
document.addEventListener("keydown", function(e){
  if(e.key==="ArrowLeft") showSlide(current-1);
  if(e.key==="ArrowRight") showSlide(current+1);
});
window.addEventListener("message", function(event){
  var data = event.data;
  if(data && data.type==="product" && data.item){
    try { renderProduct(productFromItem(data.item)); }
    catch(err){ var l=$("loading"); if(l){ l.textContent="Could not load this product."; } }
    return;
  }
  if(data && data.type==="lightboxOpened"){
    colorChartAcked=true;
    if(colorChartTimer){ clearTimeout(colorChartTimer); colorChartTimer=null; }
    return;
  }
  if(data && data.type==="lightboxFailed"){
    colorChartAcked=true;
    if(colorChartTimer){ clearTimeout(colorChartTimer); colorChartTimer=null; }
    if(data.url){ window.open(data.url, "_blank"); }
    return;
  }
});
if(window.parent && window.parent.postMessage){ window.parent.postMessage("ready", "*"); }
/* Auto-resize: a Wix HtmlComponent is a fixed-height box, so content taller
   than the box scrolls inside it. Tell the page how tall this content is
   and the page code stretches the embed to match, so the whole page scrolls
   as one instead. Re-measured whenever the content changes (render, images
   and fonts loading, window resize). Debounced 100ms so a photo swap — the
   old image unloading (page briefly shorter) then the new one loading
   (page longer) — posts one message with the final height, not two. */
var heightTimer = null;
function contentHeight(){
  /* Measure the content wrapper, NOT the document. documentElement's
     scrollHeight is at least the iframe's viewport height, so measuring
     it feeds back on itself: the page posts H+2, the embed grows to H+2,
     the next measurement reads the new viewport height H+2 and posts
     H+4, and the page grows 2px per cycle forever. The .wrap div's height
     is purely content-driven, so the measurement is stable. */
  var wrap = document.querySelector ? document.querySelector(".wrap") : null;
  if (wrap) return wrap.scrollHeight || 0;
  return document.body ? (document.body.scrollHeight || 0) : 0;
}
function sendHeight(){
  if(heightTimer) clearTimeout(heightTimer);
  heightTimer = setTimeout(function(){
    heightTimer = null;
    var h = contentHeight();
    if(h > 0 && window.parent && window.parent.postMessage){
      window.parent.postMessage({type:"resize", height: Math.ceil(h) + 2}, "*");
    }
  }, 100);
}
if(typeof ResizeObserver !== "undefined" && document.body){
  new ResizeObserver(function(){ sendHeight(); }).observe(document.body);
}
window.addEventListener("resize", sendHeight);
window.addEventListener("load", sendHeight);
sendHeight();
if(typeof window!=="undefined"){ window.__test = { productFromItem:productFromItem, parseSpecs:parseSpecs, parseBullets:parseBullets, parseFeatures:parseFeatures, benefitsFor:benefitsFor, relatedFor:relatedFor, wixImageUrl:wixImageUrl, downloadCards:downloadCards, docDisplay:docDisplay, openColorChart:openColorChart, sendHeight:sendHeight, showSlide:showSlide, colorSlugFromUrl:colorSlugFromUrl, selectColor:selectColor, buildColorSection:buildColorSection }; }
})();
</script>
</body>
</html>
"""

VELO_SNIPPET = """// Product page — dynamic data for the HTML embed (#html1).
// Paste this into the PAGE CODE tab of the Self Watering Planters Products
// (Title) dynamic page. It reads the product the visitor is viewing from the
// page dataset and sends it to the HTML embed, which renders the page.
// It also opens the "Color Chart" lightbox when the visitor clicks the
// Color Options download card in the embed.
// It also grows the embed to the viewport height and scrolls it into view
// when the visitor taps Expand on the 3D view, so the expanded view covers
// the phone screen instead of sitting mid-page inside the embed box.
// CHECK THESE THREE IDS in the editor before publishing:
//   1. The dataset element ID below ("dynamicDataset") - click the dataset
//      in the editor and read its ID in the Properties panel. Change the
//      string below if yours is different.
//   2. The HtmlComponent ID ("html1") - click the HTML embed and read its ID.
//      Change it below if yours is different.
//   3. The section ID below ("section1") - the section the embed sits in
//      ("Products (Item)" on this page). Click the section in the editor
//      and read its ID; change the string below if yours is different.
// No other changes needed. The embed's file is product-page-dynamic.html.

import wixWindowFrontend from "wix-window-frontend";

$w.onReady(function () {
  var html = $w("#html1");
  var dataset = $w("#dynamicDataset");
  var compReady = false;
  var itemReady = false;
  var currentItem = null;
  var arExpanded = false;

  function send() {
    if (compReady && itemReady && currentItem) {
      html.postMessage({ type: "product", item: currentItem });
    }
  }

  dataset.onReady(function () {
    currentItem = dataset.getCurrentItem();
    itemReady = true;
    // Diagnostic: if the gallery is still empty after this, the keys logged
    // here tell us which field name the collection actually uses.
    console.log("Product page: dataset item keys:", Object.keys(currentItem || {}));
    send();
  });

  // The embed says "ready" once its iframe has loaded. Only then is it
  // safe to post the product - posting earlier would be lost.
  html.onMessage(function (event) {
    if (event.data === "ready") {
      compReady = true;
      send();
      return;
    }
    // The embed reports its content height so the box grows to fit it
    // instead of scrolling inside itself. Growing the embed alone does
    // NOT grow its section, so the section is grown too - otherwise the
    // page below does not move down and the extra content overlaps it.
    // NOTE: Velo does not officially expose a settable height on sections,
    // so this is best-effort and guarded - if it does not take, the embed
    // still grows and nothing else breaks (see the console warning).
    // The embed's expanded 3D view lives in a fixed overlay inside the
    // iframe, so it only covers the embed box - on a phone that sits
    // mid-page and is not centred on the screen. Grow the embed to the
    // viewport height and scroll it to the top, so the overlay covers the
    // phone screen.
    if (event.data && event.data.type === "arExpand") {
      arExpanded = true;
      try {
        var vp = wixWindowFrontend.getBoundingRect();
        var vh = vp && vp.window ? vp.window.height : 800;
        if (!(vh > 200)) { vh = 800; }
        var eh = Math.max(400, vh - 8);
        html.height = eh;
        try {
          var section = $w("#section1");
          var offset = html.top - section.top;
          if (!(offset >= 0) || offset > 2000) { offset = 0; }
          section.height = offset + eh + 24;
        } catch (err) {
          console.warn("Product page: could not resize section", err);
        }
        // Let the layout settle after the grow, then bring the embed to
        // the top of the screen.
        setTimeout(function () {
          try { html.scrollTo(); } catch (err) {}
        }, 60);
      } catch (err) {
        console.warn("Product page: could not expand embed", err);
      }
      return;
    }
    if (event.data && event.data.type === "arCollapse") {
      // The embed's closeAR() already reports its collapsed height, and
      // the resize branch restores the embed + section. Just clear the flag.
      arExpanded = false;
      return;
    }
    if (event.data && event.data.type === "resize") {
      // While the 3D view is expanded the shell's resize reports its
      // collapsed content height - honouring one would shrink the embed
      // back down under the overlay. The embed stays viewport-height
      // until the collapse message clears this flag.
      if (arExpanded) { return; }
      var h = Number(event.data.height);
      if (h > 100 && h < 20000) {
        html.height = h;
        try {
          var section = $w("#section1");
          var offset = html.top - section.top;
          if (!(offset >= 0) || offset > 2000) { offset = 0; }
          section.height = offset + h + 24;
        } catch (err) {
          console.warn("Product page: could not resize section", err);
        }
      }
      return;
    }
    // The embed asks for the "Color Chart" lightbox when the visitor clicks
    // the Color Options download card.
    if (event.data && event.data.type === "openLightbox") {
      try {
        var opened = wixWindowFrontend.openLightbox(event.data.name);
        html.postMessage({ type: "lightboxOpened", name: event.data.name });
        if (opened && opened.catch) {
          opened.catch(function (err) {
            console.error("Product page: could not open lightbox", event.data.name, err);
            html.postMessage({ type: "lightboxFailed", name: event.data.name, url: event.data.url });
          });
        }
      } catch (err) {
        console.error("Product page: could not open lightbox", event.data.name, err);
        html.postMessage({ type: "lightboxFailed", name: event.data.name, url: event.data.url });
      }
    }
  });
});
"""


# 3D + AR section (compact picker) - ported from the approved mockup
# (Dec 3, 2026). Shows only for products with a model in AR_MODELS;
# products without a model show the normal view. The test-only pieces
# (test bar, layout-flip toggle, mockup banner) were NOT ported.
AR_CSS = r"""<style>
/* 3D + AR section (compact) - shows only for products with a 3D model
   set up in AR_MODELS. Products without a model never see this card. */
.ar-section{padding:20px;display:flex;flex-direction:column}
/* The AR card stretches to the gallery's height (the two boxes match),
   and the viewer grows inside it so the model fills the space. */
.ar-viewer{width:100%;height:300px;flex:1 1 auto;min-height:300px;background:#eef1ee;border:1px solid var(--line);border-radius:14px;--poster-color:#eef1ee;display:block}
/* Right column of the gallery row: AR view on top, colour selector below.
   The column is 350px, same width the colour panel had on its own. The AR
   card takes the column's leftover height so it matches the gallery box;
   the colour panel stays content height. */
.gal-right{flex:0 0 350px;display:flex;flex-direction:column;gap:16px;min-width:0}
.gal-side .gal-right .color-section{flex:0 1 auto;margin-top:0}
.gal-side .gal-right .ar-section{flex:1 1 auto;margin-top:0}
@media(max-width:720px){.gal-side .gal-right{flex:1 1 auto}}
.ar-section h2{margin:0}
.ar-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:12px}
.ar-head h2{flex:1;min-width:0}
.ar-phone-note{flex:none;font-size:12px;color:var(--muted);white-space:nowrap;align-self:center}
.ar-expand{flex:none;background:#fff;border:1px solid var(--line);border-radius:8px;padding:6px 10px;font:inherit;font-size:13px;font-weight:700;color:var(--ink);cursor:pointer;white-space:nowrap}
.ar-expand:hover{border-color:var(--ink)}
/* Expanded view: the whole AR card moves to just above the gallery, full
   width, with the 3D viewer tall, and the embed grows through the normal
   resize channel. The fixed-overlay pop-out is retired (Dec 3, 2026): a
   fixed box inside the Wix iframe does not track the phone screen, and
   the page code cannot shrink the embed to viewport height. Expanding
   in place inside the narrow side column was too small to be useful. */
.ar-section.ar-expanded .ar-viewer{height:640px;min-height:640px}
#arSwatches{margin-top:12px}
.ar-sw-group{margin-top:10px}
.ar-sw-group:first-child{margin-top:0}
.ar-sw-label{font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin:0 0 6px}
.ar-swatches{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.ar-swatch{width:28px;height:28px;border-radius:50%;border:2px solid var(--line-strong);cursor:pointer;padding:0}
.ar-swatch[aria-pressed="true"]{border-color:var(--ink);box-shadow:0 0 0 2px #fff,0 0 0 4px var(--green-bright)}
.ar-color-line{margin:12px 0 0;font-size:14px;color:var(--ink-2)}
.ar-color-line strong{font-weight:800}
.ar-button{position:absolute;bottom:14px;left:50%;transform:translateX(-50%);background:var(--green);color:#fff;font-size:15px;font-weight:700;padding:11px 24px;border:none;border-radius:999px;cursor:pointer;box-shadow:0 6px 18px rgba(20,40,25,.35);white-space:nowrap}
.ar-button:active{transform:translateX(-50%) scale(.97)}
</style>"""

BARRIER_CSS = r"""<style>
/* Barrier rows inside the AR card (48" Divider only, Dec 6, 2026, Dean):
   the Divider's AR viewer IS the barrier viewer, so the barrier dropdown
   lives in the AR card instead of a separate section. */
.barrier-intro{margin:0 0 12px;color:var(--ink-2)}
.barrier-select-row{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:14px}
.barrier-select-row label{font-weight:700}
.barrier-select-row select{font:inherit;font-weight:700;padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:#fff;color:var(--ink);max-width:100%}
.barrier-note{margin:12px 0 0;font-size:13px;color:var(--muted)}
</style>"""

LIGHTBOX_CSS = r"""<style>
/* Gallery full-screen overlay (Dec 6, 2026, Dean): double-click the main
   photo (or the Full screen button) opens the current photo large, with
   arrows to move through the gallery and Escape / backdrop tap / X to
   close. The overlay is absolutely positioned at the gallery: a fixed box
   inside the Wix iframe does not track the phone screen (retired Dec 3),
   so it anchors where the viewer is looking instead of fixing to the
   iframe. */
.gal-overlay{position:absolute;left:0;width:100%;min-height:640px;background:rgba(15,20,15,.96);z-index:50;display:flex;align-items:center;justify-content:center;padding:24px 60px;box-sizing:border-box}
.gal-overlay img{max-width:100%;max-height:600px;width:auto;height:auto;object-fit:contain;display:block}
.gal-ov-arrow{position:absolute;top:50%;transform:translateY(-50%);width:44px;height:44px;border-radius:50%;border:1.5px solid rgba(255,255,255,.6);background:rgba(255,255,255,.12);color:#fff;font-size:22px;font-weight:800;cursor:pointer;display:flex;align-items:center;justify-content:center}
.gal-ov-arrow.prev{left:12px}
.gal-ov-arrow.next{right:12px}
.gal-ov-close{position:absolute;top:12px;right:12px;width:40px;height:40px;border-radius:50%;border:1.5px solid rgba(255,255,255,.6);background:rgba(255,255,255,.12);color:#fff;font-size:18px;font-weight:800;cursor:pointer;display:flex;align-items:center;justify-content:center}
.gal-ov-count{position:absolute;bottom:12px;left:50%;transform:translateX(-50%);color:rgba(255,255,255,.8);font-size:13px;font-weight:700}
.gal-expand{position:absolute;right:10px;bottom:10px;background:var(--surface);border:1px solid var(--line-strong);border-radius:8px;padding:6px 10px;font:inherit;font-size:13px;font-weight:700;color:var(--ink);cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.15);white-space:nowrap}
.gal-expand:hover{border-color:var(--ink)}
.gal-hint{margin:10px 0 0;font-size:12px;color:var(--muted);text-align:center}
</style>"""

AR_HTML = r"""    <section class="card ar-section" id="arSection" aria-label="See it in 3D and View In your space" style="display:none">
      <div class="ar-head"><h2 id="arTitle">See it in 3D &amp; View In your space</h2><span class="ar-phone-note">(on phone)</span><button type="button" class="ar-expand" id="arExpandBtn">Expand</button></div>
      <p class="barrier-intro" id="barrierIntro" style="display:none">The 48&quot; Divider sits on standard concrete road barriers. Pick a barrier to see the fit &mdash; and view it in your space in AR.</p>
      <div class="barrier-select-row" id="barrierSelectRow" style="display:none"><label for="barrierSelect">Barrier</label><select id="barrierSelect" aria-label="Choose a barrier"></select></div>
      <model-viewer id="arViewer" class="ar-viewer" camera-controls auto-rotate auto-rotate-delay="500" shadow-intensity="0.6" ar ar-modes="scene-viewer webxr quick-look" exposure="1.05" alt="3D model of this planter">
        <button slot="ar-button" class="ar-button" type="button">View in your space</button>
      </model-viewer>
      <p class="ar-color-line">Colour: <strong id="arColorName">Black</strong></p>
      <div id="arSwatches"></div>
      <p class="barrier-note" id="barrierNote" style="display:none">AR shows the planter in Millstone. Other colours are available on request.</p>
    </section>

"""

AR_JS = r"""/* ---- 3D + AR (compact picker) ----
   AR_MODELS lists the products that have a 3D model set up. A product NOT
   in this list shows no AR section at all - the page is exactly the normal
   view (gallery + colour switcher) as before. To add a product, add one
   entry: the GLB for the on-page model, one USDZ per colour for iPhone AR,
   and the colour hexes the model is painted with (the test-page hexes,
   which can differ from the shell's chart hexes - e.g. Millstone is
   #736b6d on the model, #94938b on the chart). */
var AR_MODELS = {
  '20" Square': {
    glb: 'https://static.wixstatic.com/3d/d478b2_6020def40ab045a9a6544c04b3783372.glb',
    usdzBase: 'https://swrl-drop.github.io/swrl-ar/planter-20in-square-',
    cameraTarget: '0m 11.5m 0m',
    cameraOrbit: '38deg 68deg 60m',
    defaultColor: 'black',
    hexes: {black:'#21252e', grey:'#929dbd', 'dark-green':'#2e4744', 'lime-green':'#01a14b', 'dark-blue':'#0a2c5c', 'recycle-blue':'#1487d8', teal:'#25bfbd', red:'#910a1e', orange:'#b92f15', 'dark-brown':'#563e37', tan:'#ac6645', magenta:'#b136a0', greystone:'#9c9b96', sandstone:'#a48a70', millstone:'#736b6d', greenstone:'#3d8274', bluestone:'#3067a7'}
  },
  'Sconce': {
    glb: 'https://static.wixstatic.com/3d/d478b2_2d31b046389d4983b20bfbc2e5d4984e.glb',
    usdzBase: 'https://swrl-drop.github.io/swrl-ar/planter-sconce-',
    cameraTarget: '0m 8.35m 0m',
    cameraOrbit: '38deg 68deg 80m',
    defaultColor: 'millstone',
    hexes: {black:'#21252e', grey:'#929dbd', 'dark-green':'#2e4744', 'lime-green':'#01a14b', 'dark-blue':'#0a2c5c', 'recycle-blue':'#1487d8', teal:'#25bfbd', red:'#910a1e', orange:'#b92f15', 'dark-brown':'#563e37', tan:'#ac6645', magenta:'#b136a0', greystone:'#9c9b96', sandstone:'#a48a70', millstone:'#736b6d', greenstone:'#3d8274', bluestone:'#3067a7'}
  },
  '54" Rectangular': {
    glb: 'https://static.wixstatic.com/3d/d478b2_9f601d44b0b04d4783ab40d8ab20905b.glb',
    usdzBase: 'https://swrl-drop.github.io/swrl-ar/planter-54in-rectangular-',
    cameraTarget: '0m 10.73m 0m',
    cameraOrbit: '38deg 68deg 170m',
    defaultColor: 'millstone',
    hexes: {black:'#21252e', grey:'#929dbd', 'dark-green':'#2e4744', 'lime-green':'#01a14b', 'dark-blue':'#0a2c5c', 'recycle-blue':'#1487d8', teal:'#25bfbd', red:'#910a1e', orange:'#b92f15', 'dark-brown':'#563e37', tan:'#ac6645', magenta:'#b136a0', greystone:'#9c9b96', sandstone:'#a48a70', millstone:'#736b6d', greenstone:'#3d8274', bluestone:'#3067a7'}
  },
  '36" Bowl Planter': {
    glb: 'https://static.wixstatic.com/3d/d478b2_6eee8f1a79d24da9aadb96bf31270114.glb',
    usdzBase: 'https://swrl-drop.github.io/swrl-ar/planter-36in-bowl-',
    cameraTarget: '0m 11.8m 0m',
    cameraOrbit: '38deg 68deg 110m',
    defaultColor: 'millstone',
    hexes: {black:'#21252e', grey:'#929dbd', 'dark-green':'#2e4744', 'lime-green':'#01a14b', 'dark-blue':'#0a2c5c', 'recycle-blue':'#1487d8', teal:'#25bfbd', red:'#910a1e', orange:'#b92f15', 'dark-brown':'#563e37', tan:'#ac6645', magenta:'#b136a0', greystone:'#9c9b96', sandstone:'#a48a70', millstone:'#736b6d', greenstone:'#3d8274', bluestone:'#3067a7'}
  },
  '48" Flat End': {
    glb: 'https://static.wixstatic.com/3d/d478b2_f9620b16350e448bb56b1cf4905aa43d.glb',
    usdzBase: 'https://swrl-drop.github.io/swrl-ar/planter-48in-flat-end-',
    cameraTarget: '0m 11.5m 0m',
    cameraOrbit: '38deg 68deg 150m',
    defaultColor: 'black',
    hexes: {black:'#21252e', grey:'#929dbd', 'dark-green':'#2e4744', 'lime-green':'#01a14b', 'dark-blue':'#0a2c5c', 'recycle-blue':'#1487d8', teal:'#25bfbd', red:'#910a1e', orange:'#b92f15', 'dark-brown':'#563e37', tan:'#ac6645', magenta:'#b136a0', greystone:'#9c9b96', sandstone:'#a48a70', millstone:'#736b6d', greenstone:'#3d8274', bluestone:'#3067a7'}
  },
  '42" Round': {
    glb: 'https://static.wixstatic.com/3d/d478b2_b1c8eb67a94c42e7a77832f1c2b3cb88.glb',
    usdzBase: 'https://swrl-drop.github.io/swrl-ar/planter-42in-round-',
    cameraTarget: '0m 15m 0m',
    cameraOrbit: '38deg 68deg 130m',
    defaultColor: 'millstone',
    hexes: {black:'#21252e', grey:'#929dbd', 'dark-green':'#2e4744', 'lime-green':'#01a14b', 'dark-blue':'#0a2c5c', 'recycle-blue':'#1487d8', teal:'#25bfbd', red:'#910a1e', orange:'#b92f15', 'dark-brown':'#563e37', tan:'#ac6645', magenta:'#b136a0', greystone:'#9c9b96', sandstone:'#a48a70', millstone:'#736b6d', greenstone:'#3d8274', bluestone:'#3067a7'}
  },
  '48" Round End': {
    glb: 'https://static.wixstatic.com/3d/d478b2_ebe0de07920641e1b931f7d442f829f7.glb',
    usdzBase: 'https://swrl-drop.github.io/swrl-ar/planter-48in-round-end-',
    cameraTarget: '0m 11.5m 0m',
    cameraOrbit: '38deg 68deg 150m',
    defaultColor: 'sandstone',
    hexes: {black:'#21252e', grey:'#929dbd', 'dark-green':'#2e4744', 'lime-green':'#01a14b', 'dark-blue':'#0a2c5c', 'recycle-blue':'#1487d8', teal:'#25bfbd', red:'#910a1e', orange:'#b92f15', 'dark-brown':'#563e37', tan:'#ac6645', magenta:'#b136a0', greystone:'#9c9b96', sandstone:'#a48a70', millstone:'#736b6d', greenstone:'#3d8274', bluestone:'#3067a7'}
  },
  '34" Square': {
    glb: 'https://static.wixstatic.com/3d/d478b2_95c20f71eed74346b44763d4f4898be1.glb',
    usdzBase: 'https://swrl-drop.github.io/swrl-ar/planter-34in-square-',
    cameraTarget: '0m 13m 0m',
    cameraOrbit: '38deg 68deg 105m',
    defaultColor: 'sandstone',
    hexes: {black:'#21252e', grey:'#929dbd', 'dark-green':'#2e4744', 'lime-green':'#01a14b', 'dark-blue':'#0a2c5c', 'recycle-blue':'#1487d8', teal:'#25bfbd', red:'#910a1e', orange:'#b92f15', 'dark-brown':'#563e37', tan:'#ac6645', magenta:'#b136a0', greystone:'#9c9b96', sandstone:'#a48a70', millstone:'#736b6d', greenstone:'#3d8274', bluestone:'#3067a7'}
  },
  '33" Conical': {
    glb: 'https://static.wixstatic.com/3d/d478b2_b6b15a693d334dbab917761131763671.glb',
    usdzBase: 'https://swrl-drop.github.io/swrl-ar/planter-33in-conical-',
    cameraTarget: '0m 11.7m 0m',
    cameraOrbit: '38deg 68deg 105m',
    defaultColor: 'greenstone',
    hexes: {black:'#21252e', grey:'#929dbd', 'dark-green':'#2e4744', 'lime-green':'#01a14b', 'dark-blue':'#0a2c5c', 'recycle-blue':'#1487d8', teal:'#25bfbd', red:'#910a1e', orange:'#b92f15', 'dark-brown':'#563e37', tan:'#ac6645', magenta:'#b136a0', greystone:'#9c9b96', sandstone:'#a48a70', millstone:'#736b6d', greenstone:'#3d8274', bluestone:'#3067a7'}
  },
  '24" Hanging Basket': {
    /* Dec 21, 2026: new STL with chains (51.5" total height) replaces the
       basket-only model; camera reframed for the full hanging height. */
    glb: 'https://static.wixstatic.com/3d/d478b2_5b055ae8a1804c47942db9e92c7eb5ea.glb',
    usdzBase: 'https://swrl-drop.github.io/swrl-ar/planter-hanging-basket-24in-',
    cameraTarget: '0m 25.75m 0m',
    cameraOrbit: '38deg 68deg 150m',
    defaultColor: 'sandstone',
    hexes: {black:'#21252e', grey:'#929dbd', 'dark-green':'#2e4744', 'lime-green':'#01a14b', 'dark-blue':'#0a2c5c', 'recycle-blue':'#1487d8', teal:'#25bfbd', red:'#910a1e', orange:'#b92f15', 'dark-brown':'#563e37', tan:'#ac6645', magenta:'#b136a0', greystone:'#9c9b96', sandstone:'#a48a70', millstone:'#736b6d', greenstone:'#3d8274', bluestone:'#3067a7'}
  },
  '48" Divider': {
    glb: 'https://static.wixstatic.com/3d/d478b2_3173c8dca8ef4f198d43bcd7eb5a1709.glb',
    usdzBase: 'https://swrl-drop.github.io/swrl-ar/planter-48in-divider-',
    cameraTarget: '0m 11m 0m',
    cameraOrbit: '38deg 68deg 150m',
    defaultColor: 'millstone',
    hexes: {black:'#21252e', grey:'#929dbd', 'dark-green':'#2e4744', 'lime-green':'#01a14b', 'dark-blue':'#0a2c5c', 'recycle-blue':'#1487d8', teal:'#25bfbd', red:'#910a1e', orange:'#b92f15', 'dark-brown':'#563e37', tan:'#ac6645', magenta:'#b136a0', greystone:'#9c9b96', sandstone:'#a48a70', millstone:'#736b6d', greenstone:'#3d8274', bluestone:'#3067a7'}
  },
  '30" Round': {
    glb: 'https://static.wixstatic.com/3d/d478b2_c06ea221bce54d1dac9b78c4ad2d7524.glb',
    usdzBase: 'https://swrl-drop.github.io/swrl-ar/planter-30in-round-',
    cameraTarget: '0m 10m 0m',
    cameraOrbit: '38deg 68deg 90m',
    defaultColor: 'millstone',
    hexes: {black:'#21252e', grey:'#929dbd', 'dark-green':'#2e4744', 'lime-green':'#01a14b', 'dark-blue':'#0a2c5c', 'recycle-blue':'#1487d8', teal:'#25bfbd', red:'#910a1e', orange:'#b92f15', 'dark-brown':'#563e37', tan:'#ac6645', magenta:'#b136a0', greystone:'#9c9b96', sandstone:'#a48a70', millstone:'#736b6d', greenstone:'#3d8274', bluestone:'#3067a7'}
  },
  '36" Round': {
    glb: 'https://static.wixstatic.com/3d/d478b2_c06d91d5ecb241f2a9a52f314aec84be.glb',
    usdzBase: 'https://swrl-drop.github.io/swrl-ar/planter-36in-round-',
    cameraTarget: '0m 12m 0m',
    cameraOrbit: '38deg 68deg 110m',
    defaultColor: 'millstone',
    hexes: {black:'#21252e', grey:'#929dbd', 'dark-green':'#2e4744', 'lime-green':'#01a14b', 'dark-blue':'#0a2c5c', 'recycle-blue':'#1487d8', teal:'#25bfbd', red:'#910a1e', orange:'#b92f15', 'dark-brown':'#563e37', tan:'#ac6645', magenta:'#b136a0', greystone:'#9c9b96', sandstone:'#a48a70', millstone:'#736b6d', greenstone:'#3d8274', bluestone:'#3067a7'}
  },
  '20" Hanging Basket': {
    glb: 'https://static.wixstatic.com/3d/d478b2_75ae2f5290f04922982c3d59d2f38dd0.glb',
    usdzBase: 'https://swrl-drop.github.io/swrl-ar/planter-hanging-basket-20in-',
    cameraTarget: '0m 4.75m 0m',
    cameraOrbit: '38deg 68deg 60m',
    defaultColor: 'sandstone',
    hexes: {black:'#21252e', grey:'#929dbd', 'dark-green':'#2e4744', 'lime-green':'#01a14b', 'dark-blue':'#0a2c5c', 'recycle-blue':'#1487d8', teal:'#25bfbd', red:'#910a1e', orange:'#b92f15', 'dark-brown':'#563e37', tan:'#ac6645', magenta:'#b136a0', greystone:'#9c9b96', sandstone:'#a48a70', millstone:'#736b6d', greenstone:'#3d8274', bluestone:'#3067a7'}
  }
};
var AR_STONE = {greystone:1, sandstone:1, millstone:1, greenstone:1, bluestone:1};
var arModel = null, arViewer = null, arOriginalBase = null, arOriginalTextures = null, arPendingPick = null;
var arStoneTexture = null, arStoneTexturePromise = null, arFineSandTexture = null, arFineSandTexturePromise = null, arViewerScriptLoading = false, arListenersOn = false;
function arHexFor(slug){
  if(arModel && arModel.hexes && arModel.hexes[slug]) return arModel.hexes[slug];
  for(var i=0;i<COLORS.length;i++) if(COLORS[i][1]===slug) return COLORS[i][2];
  return '#21252e';
}
function arNameFor(slug){
  for(var i=0;i<COLORS.length;i++) if(COLORS[i][1]===slug) return COLORS[i][0];
  return slug;
}
function srgbToLinear(c){ c = c/255; return c <= 0.04045 ? c/12.92 : Math.pow((c+0.055)/1.055, 2.4); }
function hexToLinear(hex){
  var n = parseInt(hex.slice(1), 16);
  return [srgbToLinear((n>>16)&255), srgbToLinear((n>>8)&255), srgbToLinear(n&255), 1];
}
function makeStoneCanvas(){
  /* Sand-size grain, same recipe as the 20" Square test page (Dec 1, 2026):
     dense 1-2mm grains over the whole face. 512px canvas, one UV tile = 24in. */
  var s = 512;
  var cv = document.createElement('canvas'); cv.width = s; cv.height = s;
  var ctx = cv.getContext('2d');
  var seed = 987654321;
  var rnd = function(){ return (seed = (seed*1664525 + 1013904223) >>> 0) / 4294967296; };
  var img = ctx.createImageData(s, s); var d = img.data;
  for(var i=0;i<d.length;i+=4){ var g = 232 + Math.floor(rnd()*23); d[i]=g; d[i+1]=g; d[i+2]=g; d[i+3]=255; }
  ctx.putImageData(img, 0, 0);
  var dot = function(x, y, r, g, a){ ctx.globalAlpha = a; ctx.fillStyle = 'rgb('+g+','+g+','+g+')'; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); };
  for(var j=0;j<16000;j++){ dot(rnd()*s, rnd()*s, 0.3+rnd()*0.5, 150+Math.floor(rnd()*85), 0.35+rnd()*0.35); }
  for(var k=0;k<800;k++){ dot(rnd()*s, rnd()*s, 0.7+rnd()*0.5, 120+Math.floor(rnd()*80), 0.35+rnd()*0.3); }
  for(var m=0;m<2000;m++){ dot(rnd()*s, rnd()*s, 0.3+rnd()*0.3, 95+Math.floor(rnd()*40), 0.4+rnd()*0.3); }
  for(var n=0;n<10;n++){
    var x = rnd()*s, y = rnd()*s, r = 50+rnd()*40;
    var grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, 'rgba(200,200,200,0.04)'); grad.addColorStop(1, 'rgba(200,200,200,0)');
    ctx.globalAlpha = 1; ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
  }
  ctx.globalAlpha = 1;
  return cv;
}
function ensureStoneTexture(){
  if(arStoneTexture) return Promise.resolve(arStoneTexture);
  if(!arStoneTexturePromise){
    arStoneTexturePromise = new Promise(function(resolve){
      makeStoneCanvas().toBlob(function(blob){
        var url = URL.createObjectURL(blob);
        arViewer.createTexture(url).then(function(tex){
          /* 10497 is model-viewer/glTF Repeat - tile the texture on both
             axes so it wraps across the long faces instead of clamping
             at the edges (same fix as the 48" Flat End test page, Dec 1). */
          try { if(tex && tex.sampler){ tex.sampler.setWrapS(10497); tex.sampler.setWrapT(10497); } } catch(e){}
          arStoneTexture = tex; resolve(tex);
        }).catch(function(){ arStoneTexture = null; resolve(null); });
      }, 'image/png');
    });
  }
  return arStoneTexturePromise;
}
function makeFineSandCanvas(){
  /* Fine sand grain for the STANDARD colours: the real finish is not
     smooth, it is slightly textured. Finer and subtler than the stone
     speckle - a light near-white grain that tints cleanly under any
     colour, no chunky grains, no blotches. 512px canvas, one UV tile = 24in. */
  var s = 512;
  var cv = document.createElement('canvas'); cv.width = s; cv.height = s;
  var ctx = cv.getContext('2d');
  var seed = 123456789;
  var rnd = function(){ return (seed = (seed*1664525 + 1013904223) >>> 0) / 4294967296; };
  var img = ctx.createImageData(s, s); var d = img.data;
  for(var i=0;i<d.length;i+=4){ var g = 242 + Math.floor(rnd()*11); d[i]=g; d[i+1]=g; d[i+2]=g; d[i+3]=255; }
  ctx.putImageData(img, 0, 0);
  var dot = function(x, y, r, g, a){ ctx.globalAlpha = a; ctx.fillStyle = 'rgb('+g+','+g+','+g+')'; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); };
  for(var j=0;j<22000;j++){ dot(rnd()*s, rnd()*s, 0.2+rnd()*0.3, 185+Math.floor(rnd()*55), 0.25+rnd()*0.25); }
  for(var m=0;m<3000;m++){ dot(rnd()*s, rnd()*s, 0.2+rnd()*0.2, 150+Math.floor(rnd()*50), 0.3+rnd()*0.2); }
  ctx.globalAlpha = 1;
  return cv;
}
function ensureFineSandTexture(){
  if(arFineSandTexture) return Promise.resolve(arFineSandTexture);
  if(!arFineSandTexturePromise){
    arFineSandTexturePromise = new Promise(function(resolve){
      makeFineSandCanvas().toBlob(function(blob){
        var url = URL.createObjectURL(blob);
        arViewer.createTexture(url).then(function(tex){
          /* Repeat wrap, same as the stone texture above - the UVs span
             beyond [0,1] on the big models, so clamp would smear the
             grain at the edges. */
          try { if(tex && tex.sampler){ tex.sampler.setWrapS(10497); tex.sampler.setWrapT(10497); } } catch(e){}
          arFineSandTexture = tex; resolve(tex);
        }).catch(function(){ arFineSandTexture = null; resolve(null); });
      }, 'image/png');
    });
  }
  return arFineSandTexturePromise;
}
/* Only the planter body gets colour-painted. Multi-material GLBs (the
   24" Hanging Basket's stainless chain_metal, Dec 21, 2026) keep their other
   materials untouched; single-material models paint as before. */
function arPaintableMats(mats){
  var body = mats.filter(function(m){ return m.name === 'planter_body'; });
  return body.length ? body : mats;
}
function arPaintModel(slug){
  var mats = arPaintableMats((arViewer.model && arViewer.model.materials) || []);
  if(!mats.length) return;
  /* The model's baked colour is its default colour (black on the 20" Square,
     Millstone on the 54" / Sconce / Bowl / 42" Round): restore the captured
     base factor instead of painting over it - but apply the texture that
     matches the default colour's finish: stone speckle for the 5 stone
     finishes, fine sand for the standards. (Dec 5, 2026: the old code
     always used fine sand here, so Millstone defaults showed no speckle.)
     (Dec 6, 2026: the 6 newly uploaded GLBs carry the default colour BAKED
     into a texture with a white factor - swapping in the near-white
     procedural texture would wash them out to white. For those, restore
     the captured baked texture per material instead; only materials that
     never had a baked texture (the 8 flat GLBs) get the procedural one.
     Restoring the captured texture also survives a round-trip: picking
     another colour replaces it with the procedural texture, and picking
     the default back restores the baked one.) */
  if(slug === arModel.defaultColor){
    mats.forEach(function(m){ if(arOriginalBase) m.pbrMetallicRoughness.setBaseColorFactor(arOriginalBase); });
    var bare = [];
    mats.forEach(function(m, i){
      var orig = (arOriginalTextures && arOriginalTextures[i]) || null;
      if(orig){
        try{ m.pbrMetallicRoughness.baseColorTexture.setTexture(orig); }catch(e){}
      } else {
        bare.push(m);
      }
    });
    if(!bare.length) return;
    if(AR_STONE[slug]){
      ensureStoneTexture().then(function(tex){
        if(tex) bare.forEach(function(m){ m.pbrMetallicRoughness.baseColorTexture.setTexture(tex); });
      });
    } else {
      ensureFineSandTexture().then(function(tex){
        if(tex) bare.forEach(function(m){ m.pbrMetallicRoughness.baseColorTexture.setTexture(tex); });
      });
    }
    return;
  }
  var rgba = hexToLinear(arHexFor(slug));
  if(AR_STONE[slug]){
    ensureStoneTexture().then(function(tex){
      mats.forEach(function(m){ m.pbrMetallicRoughness.setBaseColorFactor(rgba); if(tex) m.pbrMetallicRoughness.baseColorTexture.setTexture(tex); });
    });
  } else {
    mats.forEach(function(m){ m.pbrMetallicRoughness.setBaseColorFactor(rgba); });
    ensureFineSandTexture().then(function(tex){
      if(tex) mats.forEach(function(m){ m.pbrMetallicRoughness.baseColorTexture.setTexture(tex); });
    });
  }
}
/* Repaint the 3D model + point AR at this colour's USDZ. Safe to call
   before the model has loaded (the pick is applied on load) and safe when
   no model is set up (no-op). */
function arPaint(slug){
  if(!arModel || !arViewer) return;
  /* Divider barrier mode: the AR viewer IS the barrier viewer, so a
     colour pick tints the barrier GLB's planter_body and never touches
     the per-colour Divider USDZ (barrier AR is always Millstone). */
  if(barrierMode){ barrierPaint(slug); return; }
  var row = $('arSwatches');
  if(row){ var bs = row.querySelectorAll('.ar-swatch'); for(var i=0;i<bs.length;i++) bs[i].setAttribute('aria-pressed', bs[i].getAttribute('data-slug')===slug ? 'true' : 'false'); }
  var cn = $('arColorName'); if(cn) cn.textContent = arNameFor(slug);
  arViewer.setAttribute('ios-src', arModel.usdzBase + slug + '.usdz');
  if(!arViewer.model){ arPendingPick = slug; return; }
  arPaintModel(slug);
}
/* Name the picked colour in the Request a Quote link, so the quote form is
   prefilled with it. (The old colour section did this via colorUI; the AR
   card does it directly now that the old picker is hidden for AR products.) */
function arQuote(slug){
  var q = document.querySelector(".top-quote");
  if(!q) return;
  var base = q.getAttribute("href").split("?")[0];
  q.setAttribute("href", base + "?message=" + encodeURIComponent(currentColorTitle + " \u2014 Color: " + arNameFor(slug)));
}
function arLoadViewer(){
  if(window.customElements && window.customElements.get('model-viewer')) return;
  if(arViewerScriptLoading) return; arViewerScriptLoading = true;
  var s = document.createElement('script');
  s.type = 'module';
  s.src = 'https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js';
  document.head.appendChild(s);
}
/* The right column shows the AR view only when this product has a model,
   and the colour panel only when it has tints. When neither is showing,
   the whole column hides so the gallery takes the full width. */
function syncGalRight(){
  var gr = $('galRight'); if(!gr) return;
  var ar = $('arSection'), cs = $('colorSection');
  var arVis = ar && ar.style.display !== 'none';
  var csVis = cs && cs.style.display !== 'none';
  gr.style.display = (arVis || csVis) ? '' : 'none';
}
function buildARSection(p){
  var sec = $('arSection'); if(!sec) return;
  var model = AR_MODELS[p.title] || null;
  if(!model){ sec.style.display = 'none'; arModel = null; arViewer = null; syncGalRight(); return; }
  arModel = model;
  /* Barrier mode resets on every product: the rows/h2/FOV from a Divider
     visit must not leak into the next product's AR card. */
  barrierMode = false;
  var _bRow = $('barrierSelectRow'); if(_bRow) _bRow.style.display = 'none';
  var _bIntro = $('barrierIntro'); if(_bIntro) _bIntro.style.display = 'none';
  var _bNote = $('barrierNote'); if(_bNote) _bNote.style.display = 'none';
  var _arT = $('arTitle'); if(_arT) _arT.textContent = 'See it in 3D & View In your space';
  var _mv0 = $('arViewer'); if(_mv0) _mv0.removeAttribute('field-of-view');
  currentColorTitle = p.title + " Self-Watering Planter";
  var mv = $('arViewer');
  arViewer = mv;
  mv.setAttribute('src', model.glb);
  if(model.cameraTarget) mv.setAttribute('camera-target', model.cameraTarget);
  /* 60m: closer than the auto framing, but far enough that the whole
     planter fits inside the viewer with breathing room (45m cropped the
     top rim and the base). Zoomable 25m-90m. */
  if(model.cameraOrbit) mv.setAttribute('camera-orbit', model.cameraOrbit);
  mv.setAttribute('min-camera-orbit', 'auto auto 25m');
  /* 200m max so tall/large models' initial orbits (up to 170m) are not
     clamped; the chained 24" basket frames at 150m (Dec 21, 2026). */
  mv.setAttribute('max-camera-orbit', 'auto auto 200m');
  mv.setAttribute('alt', '3D model of the Sybertech ' + p.title + ' planter');
  /* Swatches in the shell's chart order, split into the same two groups as
     the page's colour panel: Standard color, then Stone finish. */
  var row = $('arSwatches');
  function arSwatchBtn(c){
    var slug = c[1]; var hex = (model.hexes && model.hexes[slug]) || c[2];
    return '<button type="button" class="ar-swatch" data-slug="'+esc(slug)+'" data-name="'+esc(c[0])+'" aria-pressed="false" title="'+esc(c[0])+'" aria-label="'+esc(c[0])+'" style="background:'+esc(hex)+'"></button>';
  }
  var std = [], stone = [];
  COLORS.forEach(function(c){ if(AR_STONE[c[1]]) stone.push(arSwatchBtn(c)); else std.push(arSwatchBtn(c)); });
  row.innerHTML = '<div class="ar-sw-group"><div class="ar-sw-label">Standard color</div><div class="ar-swatches">' + std.join('') + '</div></div>'
    + '<div class="ar-sw-group"><div class="ar-sw-label">Stone finish</div><div class="ar-swatches">' + stone.join('') + '</div></div>';
  var sws = row.querySelectorAll('.ar-swatch');
  for(var i=0;i<sws.length;i++){ (function(b){ b.addEventListener('click', function(){
    var slug = b.getAttribute('data-slug');
    arPaint(slug);
    /* The AR card is the only colour picker now (Dec 3, 2026, Dean) — the
       old tint-image picker is hidden for AR products, so picking a colour
       here recolours the model and names the colour in the quote link, but
       no longer swaps the main photo to a tint image. */
    arQuote(slug);
  }); })(sws[i]); }
  if(!arListenersOn){
    arListenersOn = true;
    /* The shell's script is wrapped in an IIFE, so toggleExpand is not
       global - the Expand button is wired here in scope, not with an
       inline onclick (an inline handler cannot reach it and silently
       does nothing). Bound once, like the viewer listeners below. */
    var expBtn = $('arExpandBtn');
    if(expBtn) expBtn.addEventListener('click', toggleExpand);
    mv.addEventListener('load', function(){
      var mats = arPaintableMats((mv.model && mv.model.materials) || []);
      if(mats.length && mats[0].pbrMetallicRoughness) arOriginalBase = mats[0].pbrMetallicRoughness.baseColorFactor.slice();
      /* Capture each material's baked base-colour texture (null when the
         GLB has none): the default-colour branch restores it, so
         baked-texture GLBs (the 6 new uploads) survive a colour
         round-trip instead of washing out to white. */
      arOriginalTextures = mats.map(function(m){
        try{
          var bt = m.pbrMetallicRoughness && m.pbrMetallicRoughness.baseColorTexture;
          return (bt && bt.texture) || null;
        }catch(e){ return null; }
      });
      if(arPendingPick){ var pk = arPendingPick; arPendingPick = null; if(barrierMode) barrierPaint(pk); else arPaintModel(pk); }
    });
    mv.addEventListener('pointerdown', function(){ if(mv.hasAttribute('auto-rotate')) mv.removeAttribute('auto-rotate'); });
  }
  /* Start colour: the model's own colour. (The old page picker is hidden for
     AR products now, so there is no page colour to follow.) */
  /* The Divider's AR viewer IS the barrier viewer (Dec 6, 2026, Dean):
     no standalone non-barrier card, a barrier is always shown. */
  if(p.title === '48" Divider') setupBarrierMode();
  var start = model.defaultColor || 'black';
  sec.style.display = '';
  arLoadViewer();
  arPaint(start);
  arQuote(start);
  syncGalRight();
  sendHeight();
}
/* ---- Expanded view, full width at the top ----
   Expand moves the whole AR card out of the narrow side column to just
   above the gallery, full width, with the 3D viewer tall, and the embed
   grows through the normal resize channel. The card keeps its state
   (colour, camera) - moving the element does not reload the model.
   Minimize moves it back into the side column exactly where it was.
   The fixed-overlay pop-out is retired (Dec 3, 2026): a fixed box
   inside the Wix iframe does not track the phone screen, and the page
   code cannot shrink the embed to viewport height. Expanding in place
   inside the 350px column was too small to be useful. No overlay, no
   postMessage, no page-code grow or scroll is involved now. */
var arExpanded = false, arHome = null;
function toggleExpand(){
  if(arExpanded) closeAR(); else expandAR();
}
function expandAR(){
  var sec = $('arSection');
  var galSide = document.querySelector('.gal-side');
  arHome = {parent: sec.parentNode, next: sec.nextSibling};
  if(galSide && galSide.parentNode) galSide.parentNode.insertBefore(sec, galSide);
  sec.classList.add('ar-expanded');
  arExpanded = true;
  var btn = $('arExpandBtn'); if(btn) btn.textContent = 'Minimize';
  document.addEventListener('keydown', arEsc);
  if(typeof sendHeight === 'function') sendHeight();
}
function closeAR(){
  var sec = $('arSection');
  if(arHome && arHome.parent) arHome.parent.insertBefore(sec, arHome.next);
  sec.classList.remove('ar-expanded');
  arExpanded = false;
  var btn = $('arExpandBtn'); if(btn) btn.textContent = 'Expand';
  document.removeEventListener('keydown', arEsc);
  if(typeof sendHeight === 'function') sendHeight();
}
function arEsc(e){ if(e.key === 'Escape') closeAR(); }
"""

BARRIER_JS = r"""/* ---- Divider barrier mode (Dec 6, 2026, Dean) ----
   The 48" Divider's AR viewer IS the barrier viewer: one pre-baked GLB
   per barrier (planter seated on the barrier), switched by a dropdown in
   the AR card; the planter colour is a runtime tint of the GLB material
   named 'planter_body' (the barrier's 'concrete' material is never
   touched) - stone finishes also get the procedural speckle texture, the
   same finish the other planters show (Dec 6, 2026, Dean). AR is wired to the Millstone base USDZ per barrier from
   swrl-ar-barriers - per-colour barrier USDZ do not exist yet, so iOS AR
   always shows Millstone for now. A barrier is always shown (default
   Roadside 686 (CTB-3)); there is no standalone non-barrier AR card for the
   Divider. Other products never enter barrier mode.
   The view always starts with the planter facing the field of view
   (Dec 6, 2026, Dean): azimuth 250deg is the planter's front (long side,
   panel details), verified by Blender renders of the Roadside 686 GLB -
   the old 55deg start showed the barrier's face with the planter behind
   it. A barrier change returns the view to that front-facing start. */
var BARRIERS = [
  {slug:'median-810', name:'Median 810', code:'CMB'},
  {slug:'pier-810', name:'Pier 810', code:'CPB'},
  {slug:'roadside-686', name:'Roadside 686', code:'CTB-3'},
  {slug:'roadside-690', name:'Roadside 690', code:'CRB'},
  {slug:'drainage-690', name:'Drainage 690', code:'CDB'},
  {slug:'jersey', name:'Jersey', code:''}
];
var BARRIER_GLB_BASE = 'https://swrl-drop.github.io/swrl-ar-barriers/barrier-test-';
var BARRIER_USDZ_BASE = 'https://swrl-drop.github.io/swrl-ar-barriers/divider-';
var barrierMode = false, barrierColor = 'millstone', barrierCurrent = 'roadside-686', barrierListenersOn = false;
/* Front-facing start orbit for the Divider barrier viewer: azimuth 250deg
   faces the planter's front (long side, panel details), polar 60deg,
   auto distance (FOV 32deg). Set on load and reset on every barrier
   change, so the view always opens on the planter's front. */
var BARRIER_START_ORBIT = '250deg 60deg auto';
function barrierName(b){ return b.name + (b.code ? ' (' + b.code + ')' : ''); }
function barrierPaint(slug){
  barrierColor = slug;
  var row = $('arSwatches');
  if(row){ var bs = row.querySelectorAll('.ar-swatch'); for(var i=0;i<bs.length;i++) bs[i].setAttribute('aria-pressed', bs[i].getAttribute('data-slug')===slug ? 'true' : 'false'); }
  var cn = $('arColorName'); if(cn) cn.textContent = arNameFor(slug);
  if(!arViewer || !arViewer.model){ arPendingPick = slug; return; }
  var mats = arViewer.model.materials || [];
  for(var i=0;i<mats.length;i++){
    if(mats[i].name === 'planter_body'){
      /* Stone finishes show the real stone finish (Dec 6, 2026, Dean):
         the barrier GLB's planter_body is factor-only, so a flat factor
         alone reads as a plain tint. Apply the same procedural speckle
         texture arPaintModel() uses for stone slugs on the other
         planters (same AR_STONE set). Standard colours keep the flat
         tint: clear any stone texture a previous stone pick left behind,
         so the speckle cannot leak into a standard colour. */
      mats[i].pbrMetallicRoughness.setBaseColorFactor(hexToLinear(arHexFor(slug)));
      if(AR_STONE[slug]){
        (function(m){
          ensureStoneTexture().then(function(tex){
            if(tex) m.pbrMetallicRoughness.baseColorTexture.setTexture(tex);
          });
        })(mats[i]);
      } else {
        try{ mats[i].pbrMetallicRoughness.baseColorTexture.setTexture(null); }catch(e){}
      }
    }
  }
}
function selectBarrier(slug){
  var b = null;
  for(var i=0;i<BARRIERS.length;i++) if(BARRIERS[i].slug===slug) b = BARRIERS[i];
  if(!b || !arViewer) return;
  barrierCurrent = slug;
  var sel = $('barrierSelect'); if(sel) sel.value = slug;
  arViewer.setAttribute('src', BARRIER_GLB_BASE + slug + '.glb');
  arViewer.setAttribute('ios-src', BARRIER_USDZ_BASE + slug + '-millstone.usdz');
  arViewer.setAttribute('alt', '48" Divider planter seated on a ' + barrierName(b) + ' barrier');
  /* The view always returns to the front-facing start on a barrier
     change (Dec 6, 2026, Dean) - never stays at the user's rotated angle. */
  arViewer.setAttribute('camera-orbit', BARRIER_START_ORBIT);
  /* Colour is re-applied on the viewer's load event (see below), so the
     picked colour survives a barrier change. */
}
function setupBarrierMode(){
  barrierMode = true;
  var mv = arViewer; if(!mv) return;
  var intro = $('barrierIntro'); if(intro) intro.style.display = '';
  var srow = $('barrierSelectRow'); if(srow) srow.style.display = '';
  var note = $('barrierNote'); if(note) note.style.display = '';
  var t = $('arTitle'); if(t) t.textContent = 'See it on a barrier & View In your space';
  var sel = $('barrierSelect');
  if(sel && !sel.options.length){
    for(var i=0;i<BARRIERS.length;i++){
      var o = document.createElement('option');
      o.value = BARRIERS[i].slug; o.textContent = barrierName(BARRIERS[i]);
      sel.appendChild(o);
    }
    sel.addEventListener('change', function(){ selectBarrier(sel.value); });
  }
  if(sel) sel.value = barrierCurrent;
  /* Barrier camera (Dec 6, 2026, Dean): the view always starts with the
     planter facing the field of view - azimuth 250deg is the planter's
     front (long side, panel details), verified by Blender renders of the
     Roadside 686 GLB; no camera-target, FOV 32deg, orbit in inches - the
     barrier + planter is a much bigger model than the planter alone, so
     the Divider's metre framing does not fit. */
  mv.removeAttribute('camera-target');
  mv.setAttribute('camera-orbit', BARRIER_START_ORBIT);
  mv.setAttribute('field-of-view', '32deg');
  mv.setAttribute('min-camera-orbit', 'auto auto 60in');
  mv.setAttribute('max-camera-orbit', 'auto auto 600in');
  selectBarrier(barrierCurrent);
  if(!barrierListenersOn){
    barrierListenersOn = true;
    mv.addEventListener('load', function(){ barrierPaint(barrierColor); });
  }
}
"""

LIGHTBOX_JS = r"""/* ---- Gallery full-screen overlay (Dec 6, 2026, Dean) ----
   Double-click the main photo (or the Full screen button) opens the
   current photo large, with arrows to move through the gallery and
   Escape / backdrop tap / X to close. The overlay is absolutely
   positioned at the gallery: a fixed box inside the Wix iframe does not
   track the phone screen (retired Dec 3), so it anchors where the viewer
   is looking instead. showSlide keeps the overlay in sync (patched in
   main), so keyboard arrows navigate it too. */
var galOverlayOpen = false;
function galOverlaySync(){
  if(!galOverlayOpen) return;
  var t = slides[current];
  if(!t) return;
  var img = $('galOvImg'); if(img){ img.src = t.full; img.alt = t.alt; }
  var c = $('galOvCount'); if(c) c.textContent = (current+1) + ' / ' + slides.length;
}
function galOverlayShow(i){
  if(!slides.length) return;
  current = (i+slides.length)%slides.length;
  var ov = $('galOverlay'); if(!ov) return;
  var sec = document.querySelector('section.gallery');
  var top = 0;
  if(sec){ var r = sec.getBoundingClientRect(); top = Math.max(0, (r.top + (window.scrollY||0)) - 8); }
  ov.style.top = top + 'px';
  ov.style.display = 'flex';
  galOverlayOpen = true;
  galOverlaySync();
  document.addEventListener('keydown', galOvEsc);
}
function galOverlayHide(){
  var ov = $('galOverlay'); if(!ov) return;
  ov.style.display = 'none';
  galOverlayOpen = false;
  document.removeEventListener('keydown', galOvEsc);
}
function galOvEsc(e){ if(e.key === 'Escape') galOverlayHide(); }
function galOverlayNav(d){ showSlide(current+d); galOverlaySync(); }
var _galMain = $('galMain');
if(_galMain){ _galMain.addEventListener('dblclick', function(){ galOverlayShow(current); }); }
var _galExp = $('galExpandBtn');
if(_galExp){ _galExp.addEventListener('click', function(){ galOverlayShow(current); }); }
var _galOvClose = $('galOvClose');
if(_galOvClose){ _galOvClose.addEventListener('click', function(){ galOverlayHide(); }); }
var _galOvPrev = $('galOvPrev');
if(_galOvPrev){ _galOvPrev.addEventListener('click', function(){ galOverlayNav(-1); }); }
var _galOvNext = $('galOvNext');
if(_galOvNext){ _galOvNext.addEventListener('click', function(){ galOverlayNav(1); }); }
var _galOv = $('galOverlay');
if(_galOv){ _galOv.addEventListener('click', function(e){ if(e.target === _galOv) galOverlayHide(); }); }
"""


def replace_once(text, old, new, label):
    n = text.count(old)
    if n != 1:
        print(f"FAIL: anchor '{label}' found {n} times, expected 1")
        sys.exit(1)
    return text.replace(old, new, 1)


def extract_css():
    m = re.search(r"<style>(.*?)</style>", PAGE_TEMPLATE, re.S)
    return m.group(1).strip()


def main():
    with open(CSV_PATH, encoding="utf-8-sig", newline="") as f:
        rows = list(csv.DictReader(f))
    planters = [build_product(r) for r in rows if (r.get("Product Type") or "") == "Planter"]
    planters.sort(key=lambda p: p["sort"])
    catalogue = [
        {
            "title": p["title"],
            "url": p["url"],
            "thumb": p["primary"]["thumb"] if p["primary"] else "",
            "group": p["group"],
            "sort": p["sort"],
            "best": best_line(p),
        }
        for p in planters
    ]
    # Gallery fallback catalogue: the full gallery per product, from the CMS
    # export (same data the static pages use). Used only when the live
    # gallery read yields fewer than 2 photos.
    gallery_catalogue = {p["title"]: p["gallery"] for p in planters}
    # Downloads fallback catalogue: [(label, url)] per product, from the CMS
    # export. Used only when the live docs read comes back empty.
    docs_catalogue = {p["title"]: p["docs"] for p in planters}
    # Color fallback catalogue: {slug: full-size tint URL} per product,
    # from the CMS export. Used only when the live color read comes back
    # empty. The base color is never in it (the primary photo IS the base
    # color).
    # (Stored as plain URL strings — the shell's color code expects a
    # string per slug, not the {full, thumb} objects build_product keeps.)
    color_catalogue = {
        p["title"]: {slug: c["full"] for slug, c in p["colors"].items()}
        for p in planters
    }
    shell = SHELL_TEMPLATE.replace("__CSS__", extract_css()).replace(
        "__CATALOGUE_JSON__", json.dumps(catalogue)).replace(
        "__GALLERY_JSON__", json.dumps(gallery_catalogue)).replace(
        "__DOCS_JSON__", json.dumps(docs_catalogue)).replace(
        "__COLOR_JSON__", json.dumps(color_catalogue)).replace(
        "__COLORS_JSON__", json.dumps(COLORS)).replace(
        "__BASE_JSON__", json.dumps(BASE_COLOR_BY_TITLE))
    # 3D + AR section (compact picker) - ported from the approved mockup
    # (Dec 3, 2026). Shows only for products with a model in AR_MODELS.
    shell = replace_once(shell, "</style>\n</head>", "</style>\n" + AR_CSS + BARRIER_CSS + LIGHTBOX_CSS + "\n</head>", "main style close")
    shell = replace_once(shell,
        '    <section class="card color-section" id="colorSection" aria-label="Choose a color" style="display:none">',
        '    <div class="gal-right" id="galRight">\n' + AR_HTML +
        '    <section class="card color-section" id="colorSection" aria-label="Choose a color" style="display:none">',
        "gal-right open")
    shell = replace_once(shell,
        '    </section>\n    </div>\n\n    <section class="card" aria-label="Specifications">',
        '    </section>\n    </div>\n    </div>\n\n    <section class="card" aria-label="Specifications">',
        "gal-right close")
    shell = replace_once(shell,
        '  if(!Object.keys(cols).length || !p.primary){ sec.style.display="none"; currentColors=null; resetQuote(); return; }',
        '  if(!Object.keys(cols).length || !p.primary){ sec.style.display="none"; currentColors=null; resetQuote(); syncGalRight(); return; }',
        "colorSection early return 1")
    shell = replace_once(shell,
        '  if(present.length < 2){ sec.style.display="none"; currentColors=null; resetQuote(); return; }',
        '  if(present.length < 2){ sec.style.display="none"; currentColors=null; resetQuote(); syncGalRight(); return; }',
        "colorSection early return 2")
    shell = replace_once(shell, "  colorUI(base);\n}", "  colorUI(base);\n  syncGalRight();\n}", "colorSection success path")
    shell = replace_once(shell, "function renderProduct(p){", AR_JS + BARRIER_JS + LIGHTBOX_JS + "function renderProduct(p){", "renderProduct def")
    shell = replace_once(shell, "  main.src = t.full; main.alt = t.alt;", "  main.src = t.full; main.alt = t.alt;\n  if(typeof galOverlaySync === \"function\") galOverlaySync();", "showSlide syncs overlay")
    shell = replace_once(shell,
        "  colorUI(slug);\n  var isBase = slug === currentBaseSlug;",
        "  colorUI(slug);\n  arPaint(slug);\n  var isBase = slug === currentBaseSlug;",
        "selectColor repaints model")
    shell = replace_once(shell, "  buildColorSection(p);\n", "  buildColorSection(p);\n  buildARSection(p);\n", "renderProduct builds AR")
    out_html = HERE / "product-page-dynamic.html"
    out_html.write_text(shell, encoding="utf-8")
    out_velo = HERE / "product-page-dynamic-velo.js"
    out_velo.write_text(VELO_SNIPPET, encoding="utf-8")
    print(f"wrote {out_html.name} ({out_html.stat().st_size} bytes, "
          f"catalogue: {len(catalogue)} products, "
          f"gallery fallback: {sum(len(v) for v in gallery_catalogue.values())} photos, "
          f"color fallback: {sum(len(v) for v in color_catalogue.values())} tints)")
    print(f"wrote {out_velo.name} ({out_velo.stat().st_size} bytes)")


if __name__ == "__main__":
    sys.exit(main())
