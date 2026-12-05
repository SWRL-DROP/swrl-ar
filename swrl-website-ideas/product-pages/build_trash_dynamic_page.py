#!/usr/bin/env python3
"""Build the DYNAMIC trash product page: one HTML shell + one Velo snippet
that make the Wix dynamic trash page update per product. Mirrors
build_dynamic_page.py (planters).

How it works
------------
- trash-product-page-dynamic.html goes into the trash dynamic page's
  HtmlComponent (#html1) via Edit Code (paste the whole file). It is the
  same template and the same CSS as the static trash pages, but with empty
  containers and a renderProduct() function. It holds a small built-in
  catalogue (titles, thumbnail, URL, sort order) ONLY for the Related
  products cards.
  Gallery: the shell looks for the gallery under several field keys
  (mediaGallery, gallery, ...) and scans every field of the item for an
  array of image URIs, so it works whatever the collection's field key is.
  It also accepts direct static.wixstatic.com URLs, not just wix:image:// URIs.
- trash-product-page-dynamic-velo.js goes into the page's Page Code tab
  (Velo). It reads the current product from the page dataset and posts it
  to the HtmlComponent. Handshake: the shell posts "ready" when its iframe
  loads, and the page code sends the product only after that.
- The current product's data comes LIVE from the CMS (title, image, gallery,
  description bullets, short description), so edits in the CMS show up with
  no re-export. Only the Related cards use the built-in catalogue
  (regenerate this script only if products are added/removed/renamed).
- No estimator callout. Downloads: the 3 cards from the live product
  pages (PowerPoint, Installation, Color Options — same files for all 9),
  with the color card asking the page code to open the "Color Chart"
  lightbox (800ms fallback: chart image in a new tab). Skirting pages
  render thin: gallery + pitch + Product # + related + downloads
  (Features / Why it works / Where it works are hidden when they have no
  content for that product).

Field keys: the shell reads the dataset item with defensive fallbacks
(title, image, mediaGallery, description, shortDescription, sortOrder,
product). The confirmed keys from the planter page are title, length,
width, height, waterStorage, soilCapacity; the trash collection uses the
same Wix auto-generated keys for its own columns.

Re-run: python3 build_trash_dynamic_page.py
"""
import csv
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

from build_trash_pages import build_trash_product, extract_css  # noqa: E402

CSV_PATH = Path.home() / "workspace/user/files/Products.csv"
SITE = "https://www.swrl.com"

SHELL_TEMPLATE = r"""<!doctype html>
<!-- DYNAMIC TRASH PRODUCT PAGE — Sybertech Trash & Recycling
Paste this WHOLE file into the trash dynamic page's HtmlComponent (#html1)
via Edit Code. It renders whichever product the page's Velo code sends it -
one file serves all 9 trash products on the dynamic page. Do NOT paste this
into the Velo Page Code tab; the Velo snippet is the separate file
trash-product-page-dynamic-velo.js.
HOW IT WORKS: the shell posts "ready" to the page when its iframe loads; the
Velo code answers with the current product from the dataset, and the shell
renders it. Product data comes live from the CMS, so CMS edits show up with
no re-export. Only the Related products cards use the built-in catalogue
below (regenerate with build_trash_dynamic_page.py if products are
added/removed).
-->
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<meta name="color-scheme" content="light" />
<link rel="icon" href="data:," />
<title>In-Ground Trash &amp; Recycling — Sybertech</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800;900&family=IBM+Plex+Mono:wght@500;600&display=swap" rel="stylesheet">
<style>
__CSS__
</style>
</head>
<body>
<div class="wrap">
  <div id="loading" style="padding:40px 0;text-align:center;color:var(--muted);font-weight:700">Loading product…</div>
  <div id="pageBody" style="display:none">
    <div class="eyebrow">Sybertech · Trash &amp; Recycling</div>
    <h1 id="prodTitle"></h1>
    <p class="pitch" id="prodPitch"></p>
    <p class="prodno" id="prodNo"></p>
    <div class="top-actions"><a class="btn btn-primary top-quote" href="https://www.swrl.com/request-quote" target="_top">✉ Request a Quote</a><div class="prod-switch"><label for="prodSelect">Product</label><select id="prodSelect" aria-label="Choose a product"></select></div></div>

    <section class="card gallery" aria-label="Product photos">
      <div class="main-photo">
        <button class="nav-arrow prev" type="button" id="galPrev" aria-label="Previous photo">‹</button>
        <img id="galMain" src="" alt="">
        <button class="nav-arrow next" type="button" id="galNext" aria-label="Next photo">›</button>
      </div>
      <div class="thumbs-wrap">
        <button class="thumb-nav prev" type="button" id="thumbPrev" aria-label="Scroll photos left">‹</button>
        <div class="thumbs" id="galThumbs" role="group" aria-label="Choose a photo"></div>
        <button class="thumb-nav next" type="button" id="thumbNext" aria-label="Scroll photos right">›</button>
      </div>
    </section>

    <section class="card" id="specsSection" aria-label="Specifications">
      <h2>Specifications</h2>
      <table class="spec-table">
        <thead><tr><th>Spec</th><th>Value</th></tr></thead>
        <tbody id="specBody"></tbody>
      </table>
    </section>

    <section class="card" id="featuresSection" aria-label="Features">
      <h2>Features</h2>
      <ul class="tight" id="featuresList"></ul>
    </section>

    <section class="card" id="benefitsSection" aria-label="Key benefits">
      <h2>Why it works</h2>
      <ul class="tight" id="benefitsList"></ul>
    </section>

    <section class="card" id="appsSection" aria-label="Applications">
      <h2>Where it works</h2>
      <div class="chips" id="appsChips"></div>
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
   is tried first (see findGallery). On the planter page the live read has
   been returning just 1 photo per product in production, for an unknown
   reason, so when it yields fewer than 2 photos the page uses this built-in
   gallery for the product instead. Regenerate with
   build_trash_dynamic_page.py if gallery photos are added/removed in the
   CMS. */
var GALLERY_CATALOGUE = __GALLERY_JSON__;
var BENEFITS = [
  "Large capacity means far fewer collections",
  "Self-closing sealed lid keeps waste contained between collections",
  "Lockable against vandalism",
  "One-piece roto-moulded polyethylene — no leaks, no rust",
  "Sunk design with ADA-compliant lid height for all users"
];
var APPLICATIONS = [
  "Parks and trails",
  "Streetscapes and downtowns",
  "Campgrounds and beaches",
  "Golf courses",
  "Municipal facilities",
  "Schools and universities"
];
/* Accessories (added Nov 28, 2026): not cans, so the can benefits /
   applications and the container pitch do not apply — thin pages, same
   as the skirting. */
var ACCESSORIES = ["Replacement Bags", "Lifting Platform Assembly"];
var ACCESSORY_PITCH = {
  "Replacement Bags": "Single-use thick plastic bags in a lifting harness, black for trash or clear for recycling.",
  "Lifting Platform Assembly": "Lifting platform and straps for crane-removing a full bag from an in-ground container."
};
/* Downloads — the 3 cards on the live product pages, same files for all 9
   products (ugd IDs match on the 1000 and 3000 pages, checked Nov 14,
   2026). From the live page, not the CMS: the CSV carries no docs for
   these 7. The fan photo is the color card's icon; COLOR_CHART_URL is the
   chart image the lightbox shows (and the fallback tab opens). */
var TRASH_DOCS = [
  {title:"In-Ground Trash Cans PowerPoint Presentation", url:"https://www.swrl.com/_files/ugd/24bf3b_7dd6adaefe1345ca81b68b95e43c82cf.pdf", kind:"pdf"},
  {title:"In-Ground Trash Cans Installation Instructions", url:"https://www.swrl.com/_files/ugd/d478b2_0dd85217bc054b638da32e2509d5cff6.pdf", kind:"pdf"},
  {title:"In-Ground Trash Cans Color Options", url:"https://static.wixstatic.com/media/59ae597a76768a3f214a93e353f74e59.jpg", kind:"image"}
];
var COLOR_CHART_URL = "https://static.wixstatic.com/media/d478b2_b16f38db7ff94c06aefb51091519cc79~mv2.png";
function downloadCards(){
  var out = "";
  TRASH_DOCS.forEach(function(d){
    var icon = d.kind==="image"
      ? '<span class="dl-icon"><img src="'+esc(d.url)+'" alt="Color chart" loading="lazy"></span>'
      : '<span class="dl-icon dl-pdf" aria-hidden="true">PDF</span>';
    var body = '<span class="dl-body"><b>'+esc(d.title)+'</b><span class="dl-click">Click Here <span class="dl-arrow">›</span></span></span>';
    if(d.kind==="image"){
      out += '<button type="button" class="dl-card dl-color" data-img="'+esc(COLOR_CHART_URL)+'">'+icon+body+'</button>';
    } else {
      out += '<a class="dl-card" href="'+esc(d.url)+'" target="_blank" rel="noopener">'+icon+body+'</a>';
    }
  });
  return out;
}
/* The color card asks the page code to open the "Color Chart" lightbox and
   the page code posts back when it opens. If no answer comes back within
   800ms (old page code, or the lightbox missing), the chart image opens in
   a new tab instead. */
var colorChartTimer=null; var colorChartAcked=false;
function openColorChart(url){
  colorChartAcked=false;
  if(window.parent && window.parent.postMessage){ window.parent.postMessage({type:"openLightbox", name:"Color Chart", url:url}, "*"); }
  if(colorChartTimer) clearTimeout(colorChartTimer);
  colorChartTimer=setTimeout(function(){ if(!colorChartAcked){ window.open(url, "_blank"); } }, 800);
}

function esc(s){ return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
/* "3000 Model - In-Ground Trash Can" -> "3000 Model<br><span>In-Ground Trash Can</span>".
   The dash after the model goes; the second half sits below it on one line. */
function formatTitle(t){
  t = (t || "").trim();
  var i = t.indexOf(" - ");
  if (i === -1) return esc(t);
  return esc(t.slice(0, i)) + "<br><span>" + esc(t.slice(i + 3)) + "</span>";
}
function cleanText(s){
  if(!s) return "";
  var d = s.replace(/<[^>]+>/g, " ");
  d = d.replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");
  return d.replace(/\s+/g, " ").trim();
}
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
     fields. */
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
function parseBullets(descHtml){
  var out=[]; if(!descHtml) return out;
  var re=/<li>([\s\S]*?)<\/li>/g, m;
  while((m=re.exec(descHtml))!==null){ var t=cleanText(m[1]); if(t) out.push(t); }
  return out;
}
/* Spec rows mirror build_trash_pages.parse_trash_specs (Python): same
   regexes, same order, same omissions. */
function parseSpecs(bullets, productNo){
  var blob = bullets.join("\n");
  var rows=[];
  function add(label, value){ if(value) rows.push([label, value]); }
  var m, i, b;
  m = blob.match(/([\d.]+)\s*gallon capacity/i);
  if(m){ add("Capacity", m[1]+" gal"); }
  else if(/Large capacity/i.test(blob)){ add("Capacity", "Large capacity"); }
  m = blob.match(/([\d.]+)\s*feet tall and ([\d.]+)\s*inch diameter/i);
  if(m){ add("Dimensions", m[1]+" ft tall × "+m[2]+'" dia.'); }
  else {
    m = blob.match(/([\d.]+)\s*inches tall and ([\d.]+)\s*inch diameter/i);
    if(m){ add("Dimensions", m[1]+'" tall × '+m[2]+'" dia.'); }
  }
  m = blob.match(/Sunk into the ground\s*([\d.]+)\s*(feet|foot|inches|inch)/i);
  if(m){ var u=m[2].toLowerCase(); add("Buried depth", (u==="feet"||u==="foot") ? m[1]+" ft" : m[1]+'"'); }
  for(i=0;i<bullets.length;i++){
    b=bullets[i];
    if(b.indexOf("One-piece polyethylene container")!==-1){
      add("Construction", b.indexOf("roto-molding")!==-1 ? b : "One-piece polyethylene container — no leach in or out");
      break;
    }
  }
  if(/Self-closing counterweighted lid/i.test(blob)) add("Lid", "Self-closing counterweighted lid with seal — ADA compliant");
  for(i=0;i<bullets.length;i++){
    if(/locking system/i.test(bullets[i])){ add("Locking system", bullets[i]); break; }
  }
  m = blob.match(/Uses\s*([\d.]+)\s*foot waste bag/i);
  if(m){ add("Waste bag", m[1]+" ft waste bag — 1 use only (available in black for trash & clear for recycling)"); }
  else {
    for(i=0;i<bullets.length;i++){ if(bullets[i].indexOf("Can use standard bag")!==-1){ add("Waste bag", bullets[i]); break; } }
    m = blob.match(/Replacement bag size:\s*(.+)/);
    if(m) add("Replacement bag size", m[1].trim());
  }
  add("Product #", productNo || null);
  return rows;
}
function pick(obj){
  for(var i=1;i<arguments.length;i++){
    var k=arguments[i];
    if(obj && obj[k]!==undefined && obj[k]!==null && obj[k]!=="") return obj[k];
  }
  return "";
}
function shortDescLines(shortHtml){
  var lines=[];
  if(!shortHtml) return lines;
  var re=/<p[^>]*>([\s\S]*?)<\/p>/g, m;
  while((m=re.exec(shortHtml))!==null){ var t=cleanText(m[1]); if(t) lines.push(t); }
  if(!lines.length){ var t2=cleanText(shortHtml); if(t2) lines.push(t2); }
  return lines;
}
function productFromItem(item){
  var title = (item.title || "").trim();
  var bullets = parseBullets(item.description || "");
  /* The primary photo is the FIRST image of the Media Gallery — the old
     "image" field is not referenced anymore. */
  var gallery=[]; var seen={};
  var gal = findGallery(item);
  if(!gal.length && typeof console!=="undefined" && console.warn){
    console.warn("Trash product page: no gallery found for this product. Item keys:", Object.keys(item||{}));
  }
  gal.forEach(function(it){
    var u = it.src;
    if(!u || seen[u.id]) return;
    seen[u.id]=true;
    gallery.push({ thumb:sizedUrl(u.base, u.name, 160, 120), full:sizedUrl(u.base, u.name, 1200, 900), alt:(it.title||"").trim()||title });
  });
  /* Live gallery read has been returning just 1 photo per product in
     production on the planter page. Keep whatever the live read returned
     (a newly added CMS photo shows up here if the dataset delivers it)
     and fill in the rest from the built-in gallery (same data, from the
     CMS export), instead of throwing the live photos away. A new photo
     still needs a re-export + rebuild only if the live read does not
     deliver it at all. */
  if(gallery.length < 2){
    var embedded = GALLERY_CATALOGUE[title] || [];
    if(embedded.length >= 2){
      var have = {};
      gallery.forEach(function(s){ have[s.full]=true; });
      var merged = gallery.slice();
      embedded.forEach(function(s){
        if(!have[s.full]){ merged.push({ thumb:s.thumb, full:s.full, alt:s.alt||title }); have[s.full]=true; }
      });
      if(typeof console!=="undefined" && console.log){ console.log("Trash product page: live gallery had only "+gallery.length+" photo(s) for "+title+"; showing those first, plus "+(merged.length-gallery.length)+" from the built-in gallery ("+merged.length+" total)."); }
      gallery = merged;
    }
  }
  /* Primary = first photo of the final gallery (live first, baked fill-in
     behind it); the rest are the gallery thumbnails. */
  var primary = null;
  if(gallery.length){
    primary = { thumb:gallery[0].thumb, full:gallery[0].full, alt:title+" — Sybertech in-ground trash container" };
    gallery = gallery.slice(1);
  }
  var lines = shortDescLines(item.shortDescription || "");
  var pitch = lines.join(" · ");
  if(!pitch){ pitch = ACCESSORY_PITCH[title] || (/skirting/i.test(title) ? "Skirting for the in-ground trash and recycling system." : "A large-capacity in-ground container that cuts collections and reduces surface litter."); }
  var productNo = String(pick(item, "product", "productNumber", "productNo", "product #", "productNum")||"").replace(/^Product\s*#\s*:?\s*/, "");
  return {
    title:title, group:"trash",
    sort: parseInt(item.sortOrder, 10) || 999,
    productNo: productNo,
    primary:primary, gallery:gallery, pitch:pitch,
    specs: parseSpecs(bullets, productNo),
    features: bullets,
    applications: APPLICATIONS,
    isSkirting: /skirting/i.test(title),
    isAccessory: ACCESSORIES.indexOf(title) !== -1
  };
}
function relatedFor(p){
  var same = CATALOGUE.filter(function(c){ return c.title!==p.title; });
  same.sort(function(a,b){ return (Math.abs(a.sort-p.sort)-Math.abs(b.sort-p.sort)) || (a.sort-b.sort); });
  return same.slice(0,3);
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
}
function renderProduct(p){
  $("loading").style.display="none";
  $("pageBody").style.display="";
  /* Top-right product selector: all 9 trash products in CMS sort order,
     the current product selected. Picking another navigates to that
     product's page (same as the related cards), so the URL, dataset and
     details all stay in sync. */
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
  $("prodTitle").innerHTML = formatTitle(p.title);
  document.title = p.title + " — Sybertech";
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
  showSlide(0);
  /* Specifications section stays hidden when the CMS has no spec values
     beyond the Product # (which already shows at the top of the page) —
     the two skirting products have only the Product # row, so no empty
     table. The Product # row itself stays in the table on the can pages. */
  var hasRealSpecs = p.specs.some(function(r){ return r[0] !== "Product #"; });
  if(hasRealSpecs){
    var s=""; p.specs.forEach(function(r){ s+="<tr><td>"+esc(r[0])+"</td><td>"+esc(r[1])+"</td></tr>"; });
    $("specBody").innerHTML=s;
    $("specsSection").style.display="";
  } else { $("specsSection").style.display="none"; }
  if(p.features.length){
    var f=""; p.features.forEach(function(x){ f+="<li>"+esc(x)+"</li>"; });
    $("featuresList").innerHTML=f;
    $("featuresSection").style.display="";
  } else { $("featuresSection").style.display="none"; }
  /* Skirting pages are thin by design: the can benefits and application
     chips do not apply to a skirt, so those sections stay hidden. Same
     for the accessories (bags / lifting platform): they are not cans. */
  if(!p.isSkirting && !p.isAccessory){
    var b=""; BENEFITS.forEach(function(x){ b+="<li>"+esc(x)+"</li>"; });
    $("benefitsList").innerHTML=b;
    $("benefitsSection").style.display="";
    var a=""; p.applications.forEach(function(x){ a+='<span class="chip">'+esc(x)+"</span>"; });
    $("appsChips").innerHTML=a;
    $("appsSection").style.display="";
  } else {
    $("benefitsSection").style.display="none";
    $("appsSection").style.display="none";
  }
  var rel="";
  relatedFor(p).forEach(function(r){
    rel += '<a class="rel-card" href="'+esc(r.url)+'" target="_top">';
    rel += r.thumb ? '<div class="pic"><img src="'+esc(r.thumb)+'" alt="'+esc(r.title)+'" loading="lazy"></div>' : '<div class="pic"></div>';
    rel += '<div class="body"><b>'+esc(r.title)+'</b><span>'+esc(r.best)+'</span></div></a>';
  });
  $("relatedGrid").innerHTML=rel;
  $("docsGrid").innerHTML = downloadCards();
  var cbs = document.querySelectorAll(".dl-color");
  for(var ci=0; ci<cbs.length; ci++){ (function(btn){ btn.addEventListener("click", function(){ openColorChart(btn.getAttribute("data-img")); }); })(cbs[ci]); }
  $("docsSection").style.display="";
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
if(typeof window!=="undefined"){ window.__test = { productFromItem:productFromItem, parseSpecs:parseSpecs, parseBullets:parseBullets, relatedFor:relatedFor, wixImageUrl:wixImageUrl, downloadCards:downloadCards, openColorChart:openColorChart, sendHeight:sendHeight, showSlide:showSlide }; }
})();
</script>
</body>
</html>
"""

VELO_SNIPPET = """import wixWindowFrontend from "wix-window-frontend";

// Trash product page — dynamic data for the HTML embed (#html1).
// Paste this into the PAGE CODE tab of the In Ground Trash Products (Title)
// dynamic page. It reads the product the visitor is viewing from the
// page dataset and sends it to the HTML embed, which renders the page.
// CHECK THESE THREE IDS in the editor before publishing:
//   1. The dataset element ID below ("dynamicDataset") - click the dataset
//      in the editor and read its ID in the Properties panel. Change the
//      string below if yours is different.
//   2. The HtmlComponent ID ("html1") - click the HTML embed and read its ID.
//      Change it below if yours is different.
//   3. The section ID below ("section1") - the section the embed sits in.
//      Click the section in the editor and read its ID; change the string
//      below if yours is different.
// No other changes needed. The embed's file is trash-product-page-dynamic.html.

$w.onReady(function () {
  var html = $w("#html1");
  var dataset = $w("#dynamicDataset");
  var compReady = false;
  var itemReady = false;
  var currentItem = null;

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
    console.log("Trash product page: dataset item keys:", Object.keys(currentItem || {}));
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
    // The Custom Code (product-page-resize-custom-code.html, Body-end) does
    // the real section growing on the published site.
    if (event.data && event.data.type === "resize") {
      var h = Number(event.data.height);
      if (h > 100 && h < 20000) {
        html.height = h;
        try {
          var section = $w("#section1");
          var offset = html.top - section.top;
          if (!(offset >= 0) || offset > 2000) { offset = 0; }
          section.height = offset + h + 24;
        } catch (err) {
          console.warn("Trash product page: could not resize section", err);
        }
      }
      return;
    }
    // The embed asks for the "Color Chart" lightbox when the visitor clicks
    // the Color Options download card. Post back whether it opened, so the
    // embed knows whether to fall back to opening the chart image in a tab.
    if (event.data && event.data.type === "openLightbox") {
      try {
        var opened = wixWindowFrontend.openLightbox(event.data.name);
        html.postMessage({ type: "lightboxOpened", name: event.data.name });
        if (opened && opened.catch) {
          opened.catch(function (err) {
            console.error("Trash product page: could not open lightbox", event.data.name, err);
            html.postMessage({ type: "lightboxFailed", name: event.data.name, url: event.data.url });
          });
        }
      } catch (err) {
        console.error("Trash product page: could not open lightbox", event.data.name, err);
        html.postMessage({ type: "lightboxFailed", name: event.data.name, url: event.data.url });
      }
      return;
    }
  });
});
"""


def main():
    with open(CSV_PATH, encoding="utf-8-sig", newline="") as f:
        rows = list(csv.DictReader(f))
    trash = [build_trash_product(r) for r in rows
             if (r.get("Product Type") or "") == "Trash Container"]
    trash.sort(key=lambda p: p["sort"])
    catalogue = [
        {
            "title": p["title"],
            "url": p["url"],
            "thumb": p["primary"]["thumb"] if p["primary"] else "",
            "group": p["group"],
            "sort": p["sort"],
            "best": p["card_line"],
        }
        for p in trash
    ]
    # Gallery fallback catalogue: the full gallery per product, from the CMS
    # export (same data the static pages use). Used only when the live
    # gallery read yields fewer than 2 photos.
    gallery_catalogue = {p["title"]: p["gallery"] for p in trash}
    shell = SHELL_TEMPLATE.replace("__CSS__", extract_css()).replace(
        "__CATALOGUE_JSON__", json.dumps(catalogue)).replace(
        "__GALLERY_JSON__", json.dumps(gallery_catalogue))
    out_html = HERE / "trash-product-page-dynamic.html"
    out_html.write_text(shell, encoding="utf-8")
    out_velo = HERE / "trash-product-page-dynamic-velo.js"
    out_velo.write_text(VELO_SNIPPET, encoding="utf-8")
    print(f"wrote {out_html.name} ({out_html.stat().st_size} bytes, "
          f"catalogue: {len(catalogue)} products, "
          f"gallery fallback: {sum(len(v) for v in gallery_catalogue.values())} photos)")
    print(f"wrote {out_velo.name} ({out_velo.stat().st_size} bytes)")


if __name__ == "__main__":
    sys.exit(main())
