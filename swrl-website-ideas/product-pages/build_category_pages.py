#!/usr/bin/env python3
"""Build the new Wix CATEGORY pages: planters + trash.

Each page is one dynamic HTML shell + one Velo snippet, mirroring the
product-page builders (build_dynamic_page.py / build_trash_dynamic_page.py).

- planters-category-page.html + planters-category-page-velo.js
  Video hero -> product list (Example C compact rows, CMS sort order) ->
  estimator bar -> Downloads (4 cards).
- trash-category-page.html + trash-category-page-velo.js
  Video hero -> product list (compact rows, same design, 7 products) ->
  Downloads (3 cards). No filter pills, no estimator bar (no trash
  calculator exists).

CMS PULL: the Velo reads the page dataset (assumed ID "dataset1" — Dean
confirms it in the editor) via getItems(0, 50) and posts {type:"items",
items:[...]} to the shell; the shell renders rows from the live items
first. The shell ALSO embeds the full catalogue (from Products.csv) as
fallback, used when the dataset returns nothing — same live-first +
embedded-fallback pattern as the product-page shells, with console
diagnostics when the fallback is used.

Re-run: python3 build_category_pages.py
  (after a CSV change, re-run build_planter_list_data.py /
   build_trash_list_data.py first, then this script)
"""
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

from build_dynamic_page import extract_css as planter_extract_css  # noqa: E402
from build_trash_pages import (  # noqa: E402
    COLOR_CHART_URL, extract_css as trash_extract_css,
)

SITE = "https://www.swrl.com"
VIDEO_URL = ("https://video.wixstatic.com/video/"
             "11062b_7e61ffd6dbb040ee8b0e4dc604e8fd4e/720p/mp4/file.mp4")
ESTIMATOR_URL = "https://www.swrl.com/planter-estimator"
FAN_URL = ("https://static.wixstatic.com/media/"
           "59ae597a76768a3f214a93e353f74e59.jpg")

# Trash category downloads — the 3 cards from the live trash category page.
# NOTE: the PowerPoint here (24bf3b_ff95ef3a…) is the category page's own
# file, NOT the product pages' PowerPoint (24bf3b_7dd6adae…) — different
# ugd IDs, both verified 200. Installation is the same file as the product
# pages (d478b2_0dd85217…).
TRASH_CATEGORY_DOCS = [
    ("PowerPoint Presentation",
     "https://www.swrl.com/_files/ugd/24bf3b_ff95ef3a61dd41db98a5bbaf3730f071.pdf",
     "pdf"),
    ("Installation Instructions",
     "https://www.swrl.com/_files/ugd/d478b2_0dd85217bc054b638da32e2509d5cff6.pdf",
     "pdf"),
    ("Color Options", FAN_URL, "image"),
]

# Planter downloads — the 4 cards from the live category page (not the CMS).
# Same files the product pages link, except these are the category page's
# own copies (different ugd IDs for Installation / PowerPoint).
PLANTER_DOCS = [
    ("Installation Instructions",
     "https://www.swrl.com/_files/ugd/24bf3b_2304e07316cf4211a1865b7d69fd0d1a.pdf",
     "pdf"),
    ("PowerPoint Presentation",
     "https://www.swrl.com/_files/ugd/24bf3b_c35ed5e2dc484dffaa6bd7dc47e7aae0.pdf",
     "pdf"),
    ("Soil & Water Capacities",
     "https://www.swrl.com/_files/ugd/d478b2_e5c9aca478f44c78801655568c4fe49a.pdf",
     "pdf"),
    ("Color Options", FAN_URL, "image"),
]

# Category-page additions, appended after the shared template CSS: two-column
# top section (small video beside heading + benefits + stat), About icon
# rows, compact list rows (Example C design, colors from the shared theme),
# filter pills. The shared .wrap is 960px; category lists run wider.
CATEGORY_CSS = """
/* category page additions */
.wrap{max-width:1100px}
/* top section: small video beside the text (live layout is two ~490px
   columns) — NOT a full-width hero. Stacks on mobile. */
.top-section{display:grid;grid-template-columns:minmax(0,490px) minmax(0,1fr);gap:24px;align-items:start;margin-bottom:18px}
.top-video video{width:100%;border-radius:var(--radius);display:block;background:#000;box-shadow:var(--shadow)}
.page-heading{font-size:27px;text-align:center;color:#222222;margin:0 0 12px;line-height:1.3}
.benefits{font-size:13px;line-height:1.9;margin:0;padding-left:18px;color:var(--ink)}
.benefits li::marker{color:var(--green-bright)}
.benefits a{color:var(--ink)}
.stat{text-align:center;margin-top:16px}
.stat .stat-up{display:block;font-size:15px;font-weight:700;color:var(--ink-2)}
.stat .stat-num{display:block;font-size:44px;font-weight:900;line-height:1.1;color:var(--green)}
.stat .stat-label{display:block;font-size:15px;font-weight:700;color:var(--ink-2)}
/* About rows: icon beside a paragraph, as on the live pages */
.about-row{display:flex;gap:16px;align-items:flex-start;margin-top:18px}
.about-icon{flex:0 0 86px}
.about-icon img{width:86px;height:86px;display:block;object-fit:contain}
.about-icon.lg{flex-basis:96px}
.about-icon.lg img{width:96px;height:96px}
.about-row p{margin:0;line-height:1.6;font-size:15px}
.about-row a{color:var(--ink)}
/* "Click here" buttons open Wix lightbox popups (same postMessage pattern
   as the Color Chart card — the Velo opens them by name, no fallback tab) */
.popup-link{background:none;border:0;padding:0;font:inherit;font-weight:700;text-decoration:underline;color:inherit;cursor:pointer}
.list-section{margin-top:18px}
.filters{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}
.filters button{border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:999px;padding:7px 14px;font:inherit;font-size:14px;cursor:pointer}
.filters button.active{background:#1d2a20;color:#fff;border-color:#1d2a20}
.list{display:flex;flex-direction:column;gap:10px}
.row{display:flex;gap:16px;align-items:center;border:1px solid var(--line);border-radius:12px;background:var(--surface);padding:12px 16px}
.row .pic{flex:0 0 120px;display:block}
.row .pic img{width:120px;height:90px;object-fit:contain;display:block}
.row .info{flex:1;min-width:0}
.row .name{font-size:17px;font-weight:700;color:var(--ink);text-decoration:none}
.row .name:hover{text-decoration:underline}
.row .specs{font-size:13.5px;line-height:1.55;color:var(--ink-2);margin-top:4px}
.row .prodno{font-size:13px;color:var(--muted);margin-top:2px}
.row .btn{flex:0 0 auto;background:#111;color:#fff;border-radius:999px;padding:10px 20px;font-size:14px;font-weight:700;text-decoration:none;white-space:nowrap}
.row .btn:hover{background:#1d2a20}
@media(max-width:720px){
  .top-section{grid-template-columns:1fr}
  .row{flex-wrap:wrap}
  .row .pic{flex-basis:96px}
  .row .pic img{width:96px;height:72px}
  .row .btn{margin-left:auto}
}
"""

# The tape-planter SVG (Idea 3 callout), copied verbatim from
# build_product_pages.TAPE_PLANTER_SVG — white pot, light-green leaves.
TAPE_SVG = (
    '<svg class="tape-planter" viewBox="0 0 64 52" aria-hidden="true" focusable="false">'
    '<path d="M32 24C26 12 20 10 18 16c4 6 10 8 14 8Z" fill="#7cc79a"/>'
    '<path d="M32 24c-2-16 2-20 8-16 0 8-4 16-8 16Z" fill="#57b878"/>'
    '<path d="M32 24c6-12 12-14 14-8-4 6-10 8-14 8Z" fill="#3a9e5f"/>'
    '<path d="M12 24h40l-4 22H16Z" fill="#f4f6f1"/>'
    '<rect x="10" y="22" width="44" height="5" rx="2" fill="#ffffff"/>'
    '</svg>')

ESTIMATOR_BAR = (
    '<section class="card calc-callout" aria-label="Plan your project">'
    '<h2>Plan how many you need</h2>'
    '<p>Work out the count and spacing for your project.</p>'
    '<p><a class="btn btn-primary btn-estimator" href="' + ESTIMATOR_URL + '" target="_top">'
    'Open the Planter Spacing Estimator &rarr;</a></p>'
    '<div class="tape-strip" aria-hidden="true"><div class="tape-planters">'
    + TAPE_SVG * 6 +
    '</div></div></section>')

# ---------------------------------------------------------------- About content
# Verbatim copy + icons from the live category pages (v2 — the v1 shells
# shipped only video/list/estimator/downloads and left all of this out).
# Icon URLs are the live page's bullet images, re-pointed from /v1/fill/ to
# /v1/fit/ (never fill — it crops) at 172x172 (displayed 86px, planters)
# and 192x192 (displayed 96px, trash). All verified 200.
def _icon(media_id, filename, w, h):
    return ("https://static.wixstatic.com/media/" + media_id +
            "/v1/fit/w_" + str(w) + ",h_" + str(h) +
            ",al_c,q_80,enc_avif,quality_auto/" +
            filename.replace(" ", "%20"))

PLANTER_ICONS = {
    "time": _icon("d478b2_c3c120c548bc4177b7592b507edb8abb~mv2.png",
                  "Time Savings Bullet(2).png", 172, 172),
    "bike": _icon("d478b2_5f4154c73ae348f69a612f808ad0dc57~mv2.png",
                  "Bike Bullet(1).png", 172, 172),
    "planter": _icon("d478b2_6dadbfbc7dea475f8a8c92eed5794f58~mv2.png",
                     "Planter Bullet(1).png", 172, 172),
    "savings": _icon("d478b2_733bca775a5749dcb44df3825fa166fa~mv2.png",
                     "Planter Savings Bullet(1).png", 172, 172),
    "moisture": _icon("d478b2_d395f68e7c604868b5f5bd0d3b580122~mv2.png",
                      "Moisture Bullet(1).png", 172, 172),
    "water": _icon("d478b2_c9be5fb3e8524f9a8dd5bcae03019d88~mv2.png",
                   "Water Percentage Bullet(1).png", 172, 172),
}
TRASH_ICONS = {
    "trash": _icon("d478b2_2304f7f0e61f44039dc5ba60627e9105~mv2.png",
                  "Trash Container Bullet(2).png", 192, 192),
    "time": _icon("d478b2_c3c120c548bc4177b7592b507edb8abb~mv2.png",
                  "Time Savings Bullet(2).png", 192, 192),
    "recycle": _icon("d478b2_2e7364758d6d40cca7203691931af917~mv2.png",
                     "Recycle Bullet(1).png", 192, 192),
    "odor": _icon("d478b2_7d60a67f43684c4ab91423904edf523a~mv2.png",
                  "Odor Bullet(1).png", 192, 192),
    "bear": _icon("d478b2_15a55d7f118345b68f18066c2660d24e~mv2.png",
                  "Bear Bullet(1).png", 192, 192),
    "options": _icon("d478b2_d0c47b0d100f481d99677a783fc95c53~mv2.png",
                     "Options Bullet(1).png", 192, 192),
}

# Popup lightbox names (from the live page's pages map): dbf9v="Filter",
# dbf9u="Planter", dbf9x="Lifting Slots". The "Click here" anchors on the
# live page are <a role="button" data-popupid="..."> — they open Wix
# lightbox popups, NOT links. Wired here as buttons posting openLightbox.
PLANTER_TOP_HTML = (
    '<section class="top-section" aria-label="About">'
    '<div class="top-video"><video autoplay muted loop playsinline preload="metadata" src="' + VIDEO_URL + '"></video></div>'
    '<div class="top-text">'
    '<h1 class="page-heading">Millennium Series Self-Watering Reservoir Planters</h1>'
    '<ul class="benefits">'
    '<li>Promotes superior, lush plant growth</li>'
    '<li>Large water reservoir that eliminates daily watering</li>'
    '<li>Up to 80% reduction in water usage</li>'
    '<li>Dry surface area equaling less weed growth</li>'
    '<li>Filter columns allow water to permeate through the soil encouraging deep root growth via capillary action - <button type="button" class="popup-link" data-popup="Filter">Click here</button></li>'
    '<li>Overflow drain &amp; large, built-in fill tubes on all models - <button type="button" class="popup-link" data-popup="Planter">Click here</button></li>'
    '<li>All Sybertech planters have built-in lifting slots for ease of relocation - <button type="button" class="popup-link" data-popup="Lifting Slots">Click here</button></li>'
    '</ul>'
    '<div class="stat"><span class="stat-up">Up to</span><span class="stat-num">80%</span><span class="stat-label">Reduction in Water Usage</span></div>'
    '</div></section>')

PLANTER_ABOUT_HTML = (
    '<section class="about-section" aria-label="About the planters">'
    '<div class="about-row"><span class="about-icon"><img src="' + PLANTER_ICONS["time"] + '" alt="" loading="lazy"></span>'
    '<p>Our Millennium Series Self-Watering Reservoir Planters will give you more time to stop and smell the roses, instead of spending the time watering them daily. These commercial grade planters come in both hanging and floor mount styles - in a wide variety of shapes, sizes and colors, including stone finish options.</p></div>'
    '<div class="about-row"><span class="about-icon"><img src="' + PLANTER_ICONS["bike"] + '" alt="" loading="lazy"></span>'
    '<p>Sybertech planters work very well in many different areas, including <a href="https://www.swrl.com/bike-lanes-and-crosswalk-applications" target="_top">protected bike lanes</a>, <a href="https://www.swrl.com/bike-lanes-and-crosswalk-applications" target="_top">crosswalk applications</a>, <a href="https://www.swrl.com/community-gardens-and-streetscape-projects" target="_top">streetscape beautification projects</a>, <a href="https://www.swrl.com/community-gardens-and-streetscape-projects" target="_top">school/community gardens</a>, and <a href="https://www.swrl.com/outdoor-patio-and-residential-use" target="_top">outdoor patios/parklets</a> - see our photo galleries under the products tab!</p></div>'
    '<div class="about-row"><span class="about-icon"><img src="' + PLANTER_ICONS["planter"] + '" alt="" loading="lazy"></span>'
    '<p>All of our planters have a water reservoir in the bottom of the planter with perforated tubes or <button type="button" class="popup-link" data-popup="Filter">filter columns</button> that extend up to up to the &ldquo;floor&rdquo; that holds the soil. The perforations allow water into the tubes while rock wool is provided to limit soil erosion back into the water chamber and act as the wicking material.</p></div>'
    '<div class="about-row"><span class="about-icon"><img src="' + PLANTER_ICONS["savings"] + '" alt="" loading="lazy"></span>'
    '<p>The planters are designed to store 7 to 8 inches of water in the reservoir. This eliminates the requirement of daily watering with some planters going a month in between filling the reservoir. (There is an overflow drain just below the soil level to make sure that the planter is never over-saturated by rainfall and/or over-watering.)</p></div>'
    '<div class="about-row"><span class="about-icon"><img src="' + PLANTER_ICONS["moisture"] + '" alt="" loading="lazy"></span>'
    '<p>Plants flourish best in an environment where they are never under stress. The solution is our self-watering reservoir planters which work by capillary action - never too much or too little moisture. Deep rooting is encouraged because of the lower water table.</p></div>'
    '<div class="about-row"><span class="about-icon"><img src="' + PLANTER_ICONS["water"] + '" alt="" loading="lazy"></span>'
    '<p>Sybertech planters have the additional advantage that the surface area is generally dry, therefore less weed germination is noticed and a cleaner presentation is achieved. The results are stronger, larger plants with more vibrant color &amp; more bloom.</p></div>'
    '</section>')

TRASH_TOP_HTML = (
    '<section class="top-section" aria-label="About">'
    '<div class="top-video"><video autoplay muted loop playsinline preload="metadata" src="' + VIDEO_URL + '"></video></div>'
    '<div class="top-text">'
    '<h1 class="page-heading">A Trash Can for the Next Generation</h1>'
    '<ul class="benefits">'
    '<li>Huge Operational Cost Savings of up to 72%</li>'
    '<li>Less frequent pick-ups required allowing for redeployment of staff time</li>'
    '<li>Emptied with <a href="https://www.swrl.com/cranes-for-servicing" target="_top">equipment</a> reducing possible staff injuries from lifting, sharp objects and contact with trash</li>'
    '<li>One-piece plastic construction, rust &amp; decay free - no leachate in or out</li>'
    '<li>Self compacts for larger holding capacity, reducing litter and overflow of trash cans</li>'
    '<li>Anchor flange provides stability in frost and high ground water conditions</li>'
    '<li>Below ground, built-in odor suppressing design - cooled by the ground naturally</li>'
    '<li>No smell of trash to attract animals, birds and insects</li>'
    '<li>Less residential waste going in due to smaller access openings</li>'
    '<li>Not disturbed from wind or vandals (no way to get loose or tip over)</li>'
    '<li>Once trash is in the can, it STAYS IN THE CAN</li>'
    '</ul>'
    '<div class="stat"><span class="stat-up">Up to</span><span class="stat-num">72%</span><span class="stat-label">Operational Cost Savings</span></div>'
    '</div></section>')

TRASH_ABOUT_HTML = (
    '<section class="about-section" aria-label="About the trash cans">'
    '<div class="about-row"><span class="about-icon lg"><img src="' + TRASH_ICONS["trash"] + '" alt="" loading="lazy"></span>'
    '<p>The Millennium Series In-Ground Trash Cans and Recycling Containers consist of impermeable cylinders of plastic planted into the ground. Above ground, these look like regular trash cans; however they have a much greater trash capacity. Inside the cylinder is a single use, large, thick plastic bag supported by a platform and lifting harness.</p></div>'
    '<div class="about-row"><span class="about-icon lg"><img src="' + TRASH_ICONS["time"] + '" alt="" loading="lazy"></span>'
    '<p>Each unit has a capacity far greater then a regular trash can - up to 3-4 cubic yards of self-compacting trash. Due to this capacity, less frequent emptying is required, as well as solving a number of trash related issues.</p></div>'
    '<div class="about-row"><span class="about-icon lg"><img src="' + TRASH_ICONS["recycle"] + '" alt="" loading="lazy"></span>'
    '<p>The In-Ground Trash Can system has a dual locking system and all parts/pieces are stainless steel. The lids are sloped, as well as air &amp; water tight. The public access openings are available in 3 sizes (9&quot; Round, 9&quot;X12&quot; Rectangular and 5&quot; Round Recycling) and are self-closing (&amp; ADA compliant).</p></div>'
    '<div class="about-row"><span class="about-icon lg"><img src="' + TRASH_ICONS["odor"] + '" alt="" loading="lazy"></span>'
    '<p>An odor flange aids in minimizing smells, complemented by the self-closing, counter-weighted lid. The cooler temperatures underground further help mitigate odors by slowing down the decay process. Each unit also comes with a molded-in anchor flange.</p></div>'
    '<div class="about-row"><span class="about-icon lg"><img src="' + TRASH_ICONS["bear"] + '" alt="" loading="lazy"></span>'
    '<p>The <a href="https://www.swrl.com" target="_top">Millennium 4000</a> model has an animal proof access opening and has been certified as &quot;Bear Resistant&quot; by the North American Bear Resistant Products Testing Program by withstanding over 60 minutes of black bear contact without being breached.</p></div>'
    '<div class="about-row"><span class="about-icon lg"><img src="' + TRASH_ICONS["options"] + '" alt="" loading="lazy"></span>'
    '<p>Sybertech also offers many different options for our trash cans, including customizable plastic or steel skirting (see below), stainless steel t-handles, recycle baskets and tamper bars. Contact us today to learn more!</p></div>'
    '</section>')

# ---------------------------------------------------------------- shared JS
# Helpers shared by both shells (copied from the product-page shells).
SHARED_JS = r"""
function esc(s){ return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
function cleanText(s){
  if(!s) return "";
  var d = s.replace(/<[^>]+>/g, " ");
  d = d.replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");
  return d.replace(/\s+/g, " ").trim();
}
function pick(obj){
  for(var i=1;i<arguments.length;i++){
    var k=arguments[i];
    if(obj && obj[k]!==undefined && obj[k]!==null && obj[k]!=="") return obj[k];
  }
  return "";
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
function findPrimary(item){
  var keys=["image","mainImage","productImage","photo","primaryImage","imageUrl"];
  for(var i=0;i<keys.length;i++){ var p=imageParts(item[keys[i]]||""); if(p) return p; }
  return null;
}
function sizedUrl(base, filename, w, h, q){
  q = q||80;
  return base + "/v1/fit/w_"+w+",h_"+h+",al_c,q_"+q+",enc_avif,quality_auto/" + filename.replace(/ /g, "%20");
}
/* The product-page URL field: try the CMS column title as the dataset hands
   it over, then camelCase variants, then a plain url/link. A relative path
   gets the site prefix; a missing URL falls back to the embedded catalogue
   entry for the same title (so a mis-keyed dataset still links right). */
function itemUrl(item, urlKeys){
  var u = pick.apply(null, [item].concat(urlKeys));
  if(u){
    u = String(u).trim();
    if(u.indexOf("http")===0) return u;
    if(u.charAt(0)==="/") return SITE + u;
    return u;
  }
  var byTitle = {};
  CATALOGUE.forEach(function(c){ byTitle[c.title]=c.url; });
  return byTitle[item.title] || byTitle[displayTitle(item.title||"")] || "";
}
var colorChartTimer=null; var colorChartAcked=false;
function openColorChart(url){
  colorChartAcked=false;
  if(window.parent && window.parent.postMessage){ window.parent.postMessage({type:"openLightbox", name:"Color Chart", url:url}, "*"); }
  if(colorChartTimer) clearTimeout(colorChartTimer);
  colorChartTimer=setTimeout(function(){ if(!colorChartAcked){ window.open(url, "_blank"); } }, 800);
}
/* "Click here" buttons in the About copy open Wix lightbox popups (Filter /
   Planter / Lifting Slots) — same postMessage as the Color Chart card, but
   with no fallback tab: there is no image URL for these popups, so if the
   lightbox does not open we just console.warn and do nothing. */
function openPopup(name){
  if(window.parent && window.parent.postMessage){ window.parent.postMessage({type:"openLightbox", name:name}, "*"); }
}
function wirePopups(){
  var btns = document.querySelectorAll ? document.querySelectorAll(".popup-link") : [];
  for(var i=0;i<btns.length;i++){
    (function(btn){ btn.addEventListener("click", function(){ openPopup(btn.getAttribute("data-popup")); }); })(btns[i]);
  }
}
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
"""

# ---------------------------------------------------------------- planters
PLANTER_SHELL = r"""<!doctype html>
<!-- PLANTERS CATEGORY PAGE — Sybertech Self-Watering Reservoir Planters
Paste this WHOLE file into the new category page's HtmlComponent (#html1)
via Edit Code. Sections top to bottom: top section (small video beside
heading + benefits + stat), About paragraphs, product list (Example C
compact rows, CMS sort order), estimator bar, Downloads.
HOW IT WORKS: the shell posts "ready" to the page when its iframe loads; the
Velo code answers with ALL items from the page dataset (getItems), and the
shell renders the list from the live CMS items. If the dataset returns
nothing, the shell renders the built-in catalogue below instead (same data,
from the CMS export — regenerate with build_category_pages.py if products
are added/removed/renamed). The top section, About copy, estimator bar and
Downloads are fixed sections, not CMS-driven.
-->
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<meta name="color-scheme" content="light" />
<link rel="icon" href="data:," />
<title>Self-Watering Reservoir Planters — Sybertech</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800;900&family=IBM+Plex+Mono:wght@500;600&display=swap" rel="stylesheet">
<style>
__CSS__
</style>
</head>
<body>
<div class="wrap">
  <div id="loading" style="padding:40px 0;text-align:center;color:var(--muted);font-weight:700">Loading products…</div>
  <div id="pageBody" style="display:none">
    __PLANTER_TOP_HTML__

    __PLANTER_ABOUT_HTML__

    <section class="list-section" aria-label="Product list">
      <div class="filters" id="filterPills"></div>
      <div class="list" id="listRows"></div>
    </section>

    __ESTIMATOR_BAR__

    <section class="card" id="docsSection" aria-label="Downloads">
      <h2>Downloads</h2>
      <div class="dl-grid" id="docsGrid"></div>
    </section>
  </div>
</div>

<script>
(function(){
"use strict";
/* Built-in catalogue — FALLBACK only. The live items from the CMS are
   tried first; when the dataset returns nothing the page renders this
   instead (same data, from the CMS export). */
var CATALOGUE = __CATALOGUE_JSON__;
var SITE = "https://www.swrl.com";
var COLOR_CHART_URL = "__COLOR_CHART_URL__";
var PLANTER_DOCS = __PLANTER_DOCS_JSON__;
__SHARED_JS__
function displayTitle(t){ return (t||"").replace(/(\d+)\s+Inch\b/g, '$1"'); }
function shapeOf(title){
  var t = title || "";
  if(t.indexOf("Hanging Basket")!==-1 || t==="Sconce") return "hanging";
  if((t.indexOf('30"')===0 || t.indexOf('36"')===0 || t.indexOf('42"')===0) && t.indexOf("Round")!==-1) return "round";
  if(t.indexOf("Conical")!==-1 || t.indexOf("Bowl")!==-1) return "round";
  return "rect";
}
var SHAPE_LABEL = { all:"All", rect:"Rectangular & square", round:"Round", hanging:"Hanging & wall" };
/* Parse the Length field the way the CMS stores it:
   "Length: 54\"\nWidth: 26\"\nHeight: 21\"" or "Diameter: 30\"\nHeight: 20\"".
   Falls back to the separate length/width/height keys when the field is
   not the multi-line string. */
function parseDims(item){
  var out = [];
  var lf = item.length || "";
  if(typeof lf === "string" && lf.indexOf(":")!==-1){
    lf.split("\n").forEach(function(line){
      var m = line.match(/^\s*([^:]+):\s*(.+?)\s*$/);
      if(m) out.push([m[1].trim(), m[2].trim()]);
    });
  }
  if(!out.length){
    var l = item.length, w = item.width, h = item.height;
    if(l) out.push(["Length", String(l).replace(/"+$/, "")+'"']);
    if(w) out.push(["Width", String(w).replace(/"+$/, "")+'"']);
    if(h) out.push(["Height", String(h).replace(/"+$/, "")+'"']);
  }
  return out;
}
/* Water Storage field: "Water Storage\n50.14 US Gallons\n189.81 Litres"
   (CMS field values — the list uses these, NOT the Description values). */
function parseWater(ws){
  if(!ws) return ["", ""];
  var lines = String(ws).split("\n").map(function(s){ return s.trim(); }).filter(Boolean);
  if(lines.length >= 3 && /^Water Storage/i.test(lines[0])) return [lines[1], lines[2]];
  var m = String(ws).match(/([\d.]+)\s*US Gallons?\s*\n?\s*([\d.]+)\s*Litres?/i);
  if(m) return [m[1]+" US Gallons", m[2]+" Litres"];
  return ["", ""];
}
function parseSoil(sc){
  if(!sc) return "";
  return String(sc).replace(/^Soil Capacity:\s*/i, "").trim();
}
function itemToCard(item){
  var rawTitle = item.title || "";
  var title = displayTitle(rawTitle);
  var url = itemUrl(item, ["Self Watering Planters Products (Title)", "selfWateringPlantersProductsTitle", "url", "link", "pageUrl"]);
  var prim = findPrimary(item);
  var img = prim ? sizedUrl(prim.base, prim.name, 600, 450) : "";
  var imgSm = prim ? sizedUrl(prim.base, prim.name, 320, 240) : "";
  /* A live item missing its photo still shows the catalogue photo for the
     same title, so a mis-keyed image field never leaves a broken row. */
  if(!imgSm){
    CATALOGUE.forEach(function(c){ if(c.title===title){ img=c.img; imgSm=c.img_sm; } });
  }
  var w = parseWater(item.waterStorage || item["Water Storage"] || "");
  var prodno = String(pick(item, "product", "productNumber", "productNo", "Product #", "productNum")||"").replace(/^Product\s*#\s*/, "");
  return {
    title:title, url:url, img:img, img_sm:imgSm,
    dims:parseDims(item),
    gal:w[0], litres:w[1],
    soil:parseSoil(item.soilCapacity || item["Soil Capacity"] || ""),
    prodno:prodno,
    sort:parseInt(item.sortOrder, 10) || parseInt(item["Sort Order"], 10) || 999,
    shape:shapeOf(title)
  };
}
function rowHtml(c){
  var parts = [];
  var dims = c.dims.map(function(d){ return d[0]+": "+d[1]; }).join(" · ");
  if(dims) parts.push(dims);
  if(c.gal && c.litres) parts.push("Water Storage: "+c.gal+" / "+c.litres);
  else if(c.gal) parts.push("Water Storage: "+c.gal);
  if(c.soil) parts.push("Soil Capacity: "+c.soil);
  var h = '<article class="row" data-shape="'+esc(c.shape)+'">'
    + '<a class="pic" href="'+esc(c.url)+'" target="_top"><img src="'+esc(c.img_sm)+'" alt="'+esc(c.title)+'" loading="lazy"></a>'
    + '<div class="info"><a class="name" href="'+esc(c.url)+'" target="_top">'+esc(c.title)+'</a>';
  if(parts.length) h += '<div class="specs">'+esc(parts.join(" · "))+'</div>';
  if(c.prodno) h += '<div class="prodno">Product # '+esc(c.prodno)+'</div>';
  h += '</div><a class="btn" href="'+esc(c.url)+'" target="_top">View More</a></article>';
  return h;
}
var activeFilter = "all";
function applyFilter(shape){
  activeFilter = shape;
  var rows = document.querySelectorAll(".row");
  for(var i=0;i<rows.length;i++){
    rows[i].style.display = (shape==="all" || rows[i].getAttribute("data-shape")===shape) ? "" : "none";
  }
  var pills = document.querySelectorAll(".filters button");
  for(var j=0;j<pills.length;j++){
    pills[j].classList.toggle("active", pills[j].getAttribute("data-filter")===shape);
  }
  sendHeight();
}
function renderFilters(rows){
  var counts = { all:rows.length, rect:0, round:0, hanging:0 };
  rows.forEach(function(c){ if(counts[c.shape]!==undefined) counts[c.shape]++; });
  var html = "";
  ["all","rect","round","hanging"].forEach(function(k){
    html += '<button type="button" data-filter="'+k+'" class="'+(k==="all"?"active":"")+'">'+esc(SHAPE_LABEL[k])+" ("+counts[k]+")</button>";
  });
  $("filterPills").innerHTML = html;
  var pills = document.querySelectorAll(".filters button");
  for(var i=0;i<pills.length;i++){
    (function(btn){ btn.addEventListener("click", function(){ applyFilter(btn.getAttribute("data-filter")); }); })(pills[i]);
  }
  activeFilter = "all";
}
function downloadCards(){
  var out = "";
  PLANTER_DOCS.forEach(function(d){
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
function renderList(items){
  var rows = [];
  (items||[]).forEach(function(it){
    try {
      var c = itemToCard(it);
      if(c.title && c.url) rows.push(c);
    } catch(e){ /* a bad live item is dropped, not fatal */ }
  });
  if(!rows.length){
    if(typeof console!=="undefined" && console.log){
      console.log("Planters category page: dataset returned no usable items; rendering the built-in catalogue ("+CATALOGUE.length+" products).");
    }
    rows = CATALOGUE.slice();
  } else if(typeof console!=="undefined" && console.log){
    console.log("Planters category page: rendering "+rows.length+" live items from the CMS.");
  }
  rows.sort(function(a,b){ return (a.sort-b.sort) || (a.title<b.title?-1:a.title>b.title?1:0); });
  /* The embedded catalogue rows carry no shape — derive it from the title
     so the filter pills count and filter them. Live rows already have one. */
  rows.forEach(function(c){ if(!c.shape){ c.shape = shapeOf(c.title); } });
  $("listRows").innerHTML = rows.map(rowHtml).join("");
  renderFilters(rows);
  if(activeFilter!=="all") applyFilter(activeFilter);
  sendHeight();
}
var $ = function(id){ return document.getElementById(id); };
function renderDownloads(){
  $("docsGrid").innerHTML = downloadCards();
  var cbs = document.querySelectorAll(".dl-color");
  for(var ci=0; ci<cbs.length; ci++){ (function(btn){ btn.addEventListener("click", function(){ openColorChart(btn.getAttribute("data-img")); }); })(cbs[ci]); }
  $("docsSection").style.display="";
}
window.addEventListener("message", function(event){
  var data = event.data;
  if(data && data.type==="items" && Array.isArray(data.items)){
    try { renderList(data.items); }
    catch(err){ var l=$("loading"); if(l){ l.textContent="Could not load the product list."; } }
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
$("loading").style.display="none";
$("pageBody").style.display="";
renderList([]);
renderDownloads();
wirePopups();
if(window.parent && window.parent.postMessage){ window.parent.postMessage("ready", "*"); }
sendHeight();
if(typeof window!=="undefined"){ window.__test = { itemToCard:itemToCard, parseDims:parseDims, parseWater:parseWater, parseSoil:parseSoil, renderList:renderList, shapeOf:shapeOf, downloadCards:downloadCards, openColorChart:openColorChart, openPopup:openPopup, sendHeight:sendHeight }; }
})();
</script>
</body>
</html>
"""

PLANTER_VELO = """import wixWindowFrontend from "wix-window-frontend";

// Planters category page — product list for the HTML embed (#html1).
// Paste this into the PAGE CODE tab of the new planters category page. It
// reads ALL planters from the page dataset and sends them to the HTML
// embed, which renders the list rows. It also opens the "Color Chart"
// lightbox when the visitor clicks the Color Options download card.
// CHECK THESE THREE IDS in the editor before publishing:
//   1. The dataset element ID below ("dataset1") - add a dataset to the
//      page, connect it to the planters collection (the same collection
//      the product pages use), sort it by Sort Order, then click the
//      dataset in the editor and read its ID in the Properties panel.
//      Change the string below if yours is different.
//   2. The HtmlComponent ID ("html1") - click the HTML embed and read its ID.
//      Change it below if yours is different.
//   3. The section ID below ("section1") - the section the embed sits in.
//      Click the section in the editor and read its ID; change the string
//      below if yours is different.
//   4. The ticker number below ("numberone") - the "0%" text inside the
//      "Up to 0% Reduction in Water Usage" badge (a native Wix text element
//      on this page, NOT part of the embed). Confirmed by Dean in the editor
//      Nov 16, 2026: the element's ID is "numberone" (its runtime comp ID is
//      comp-ls81ds5u, which does NOT work in Velo). If the panel ever shows a
//      different ID, put that ID in COUNTER_ID below instead. The ticker
//      counts 0% up to 80% on load; it stopped when this page code replaced
//      the old code that animated it.
// No other changes needed. The embed's file is planters-category-page.html.

// The "0%" number in the native "Up to 0% Reduction in Water Usage" badge.
var COUNTER_ID = "#numberone";

$w.onReady(function () {
  // Ticker: count the badge number 0% up to 80% on page load (~1.6s). Uses
  // .html so the green 40px styling on the number is kept; falls back to
  // plain .text if that fails. Skips quietly when the element is missing or
  // does not currently read "0%" (e.g. a wrong COUNTER_ID), so a bad ID
  // can never break the rest of the page.
  try {
    var counter = $w(COUNTER_ID);
    if (counter && counter.text === "0%") {
      var n = 0;
      var timer = setInterval(function () {
        n += 1;
        if (n >= 80) { n = 80; clearInterval(timer); }
        try {
          counter.html = '<h1 style="text-align:center; font-size:40px;"><span style="font-size:40px;"><span style="color:rgb(109, 156, 116);">' + n + '%</span></span></h1>';
        } catch (e) { counter.text = n + "%"; }
      }, 20);
    }
  } catch (err) {
    console.warn("Planters category page: ticker failed", err);
  }

  var html = $w("#html1");
  var dataset = $w("#dataset1");
  var compReady = false;
  var itemsReady = false;
  var items = [];

  function send() {
    if (compReady && itemsReady) {
      html.postMessage({ type: "items", items: items });
    }
  }

  dataset.onReady(function () {
    dataset.getItems(0, 50).then(function (result) {
      items = result.items || [];
      itemsReady = true;
      // Diagnostic: if the list is empty or wrong after this, the keys
      // logged here tell us which field names the collection actually uses.
      console.log("Planters category page: dataset returned " + items.length + " items; first item keys:", items.length ? Object.keys(items[0]) : []);
      send();
    }).catch(function (err) {
      console.warn("Planters category page: dataset getItems failed", err);
      items = [];
      itemsReady = true;
      send();
    });
  });

  // The embed says "ready" once its iframe has loaded. Only then is it
  // safe to post the items - posting earlier would be lost.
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
          console.warn("Planters category page: could not resize section", err);
        }
      }
      return;
    }
    // The embed asks for the "Color Chart" lightbox when the visitor clicks
    // the Color Options download card. Post back whether it opened, so the
    // embed knows whether to fall back to opening the chart image in a tab.
    // The same branch serves the "Click here" buttons in the About copy
    // (Filter / Planter / Lifting Slots on the planters page) — the embed
    // posts the same openLightbox message with the popup's title as the name;
    // there is no image URL for those, so a failure just logs here and the
    // embed does nothing (its lightboxFailed handler only opens a tab when
    // data.url is set).
    if (event.data && event.data.type === "openLightbox") {
      try {
        var opened = wixWindowFrontend.openLightbox(event.data.name);
        html.postMessage({ type: "lightboxOpened", name: event.data.name });
        if (opened && opened.catch) {
          opened.catch(function (err) {
            console.error("Planters category page: could not open lightbox", event.data.name, err);
            html.postMessage({ type: "lightboxFailed", name: event.data.name, url: event.data.url });
          });
        }
      } catch (err) {
        console.error("Planters category page: could not open lightbox", event.data.name, err);
        html.postMessage({ type: "lightboxFailed", name: event.data.name, url: event.data.url });
      }
      return;
    }
  });
});
"""


def build_planters():
    catalogue = json.loads(
        (HERE / "planter-list-data.json").read_text(encoding="utf-8"))
    catalogue.sort(key=lambda c: c["sort"])
    shell = (PLANTER_SHELL
             .replace("__CSS__", planter_extract_css() + CATEGORY_CSS)
             .replace("__PLANTER_TOP_HTML__", PLANTER_TOP_HTML)
             .replace("__PLANTER_ABOUT_HTML__", PLANTER_ABOUT_HTML)
             .replace("__ESTIMATOR_BAR__", ESTIMATOR_BAR)
             .replace("__COLOR_CHART_URL__", COLOR_CHART_URL)
             .replace("__PLANTER_DOCS_JSON__", json.dumps(
                 [{"title": t, "url": u, "kind": k}
                  for t, u, k in PLANTER_DOCS]))
             .replace("__CATALOGUE_JSON__", json.dumps(catalogue))
             .replace("__SHARED_JS__", SHARED_JS))
    out_html = HERE / "planters-category-page.html"
    out_html.write_text(shell, encoding="utf-8")
    out_velo = HERE / "planters-category-page-velo.js"
    out_velo.write_text(PLANTER_VELO, encoding="utf-8")
    print(f"wrote {out_html.name} ({out_html.stat().st_size} bytes, "
          f"catalogue: {len(catalogue)} planters)")
    print(f"wrote {out_velo.name} ({out_velo.stat().st_size} bytes)")
    return shell


# ---------------------------------------------------------------- trash
TRASH_SHELL = r"""<!doctype html>
<!-- TRASH CATEGORY PAGE — Sybertech In-Ground Trash & Recycling Containers
Paste this WHOLE file into the new trash category page's HtmlComponent (#html1)
via Edit Code. Sections top to bottom: top section (small video beside
heading + benefits + stat), About paragraphs, product list (compact rows,
CMS sort order), Downloads.
HOW IT WORKS: the shell posts "ready" to the page when its iframe loads; the
Velo code answers with ALL items from the page dataset (getItems), and the
shell renders the list from the live CMS items. If the dataset returns
nothing, the shell renders the built-in catalogue below instead (same data,
from the CMS export — regenerate with build_category_pages.py if products
are added/removed/renamed). The top section, About copy and Downloads are
fixed sections, not CMS-driven.
No filter pills and no estimator bar on this page (no trash calculator exists).
-->
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<meta name="color-scheme" content="light" />
<link rel="icon" href="data:," />
<title>In-Ground Trash &amp; Recycling Containers — Sybertech</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800;900&family=IBM+Plex+Mono:wght@500;600&display=swap" rel="stylesheet">
<style>
__CSS__
</style>
</head>
<body>
<div class="wrap">
  <div id="loading" style="padding:40px 0;text-align:center;color:var(--muted);font-weight:700">Loading products…</div>
  <div id="pageBody" style="display:none">
    __TRASH_TOP_HTML__

    __TRASH_ABOUT_HTML__

    <section class="list-section" aria-label="Product list">
      <div class="list" id="listRows"></div>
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
/* Built-in catalogue — FALLBACK only. The live items from the CMS are
   tried first; when the dataset returns nothing the page renders this
   instead (same data, from the CMS export). */
var CATALOGUE = __CATALOGUE_JSON__;
var SITE = "https://www.swrl.com";
var COLOR_CHART_URL = "__COLOR_CHART_URL__";
var TRASH_DOCS = __TRASH_DOCS_JSON__;
__SHARED_JS__
function displayTitle(t){ return (t||"").trim(); }
function parseBullets(html){
  var s = html || "";
  var bullets = [];
  var liRe = /<li[^>]*>([\s\S]*?)<\/li>/gi;
  var m;
  while((m = liRe.exec(s)) !== null){
    var t = m[1].replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ")
      .replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
    if(t) bullets.push(t);
  }
  if(!bullets.length){
    var d = s.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ")
      .replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
    if(d) bullets = [d];
  }
  return bullets;
}
/* Spec rows from the Description bullets. The bullets are prose ("54 gallon
   capacity", "Sunk into the ground 19 inches"), NOT "Key: value" pairs, so
   each row is pulled out with a pattern — same parser as the trash product
   pages (build_trash_pages.parse_trash_specs / the trash dynamic shell).
   A row is omitted when its pattern finds nothing — never guessed. */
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
function itemToCard(item){
  var title = displayTitle(item.title || "");
  var url = itemUrl(item, ["In Ground Trash Products (Title)", "inGroundTrashProductsTitle", "url", "link", "pageUrl"]);
  var prim = findPrimary(item);
  var img = prim ? sizedUrl(prim.base, prim.name, 600, 450) : "";
  var imgSm = prim ? sizedUrl(prim.base, prim.name, 320, 240) : "";
  /* A live item missing its photo still shows the catalogue photo for the
     same title, so a mis-keyed image field never leaves a broken row. */
  if(!imgSm){
    CATALOGUE.forEach(function(c){ if(c.title===title){ img=c.img; imgSm=c.img_sm; } });
  }
  var bullets = parseBullets(item.description || "");
  var productNo = String(pick(item, "product", "productNumber", "productNo", "Product #", "productNum")||"").replace(/^Product\s*#\s*/, "");
  var specs = parseSpecs(bullets, productNo);
  var specMap = {};
  specs.forEach(function(r){ specMap[r[0]] = r[1]; });
  return {
    title:title, url:url, img:img, img_sm:imgSm,
    capacity:specMap["Capacity"]||"",
    dimensions:specMap["Dimensions"]||"",
    buried:specMap["Buried depth"]||"",
    prodno:specMap["Product #"]||productNo||"",
    sort:parseInt(item.sortOrder, 10) || parseInt(item["Sort Order"], 10) || 999,
    is_skirting:/skirting/i.test(title)
  };
}
function rowHtml(c){
  var parts = [];
  if(c.capacity) parts.push("Capacity: "+c.capacity);
  if(c.dimensions) parts.push("Dimensions: "+c.dimensions);
  if(c.buried) parts.push("Buried depth: "+c.buried);
  var h = '<article class="row">'
    + '<a class="pic" href="'+esc(c.url)+'" target="_top"><img src="'+esc(c.img_sm)+'" alt="'+esc(c.title)+'" loading="lazy"></a>'
    + '<div class="info"><a class="name" href="'+esc(c.url)+'" target="_top">'+esc(c.title)+'</a>';
  if(parts.length) h += '<div class="specs">'+esc(parts.join(" · "))+'</div>';
  if(c.prodno) h += '<div class="prodno">Product # '+esc(c.prodno)+'</div>';
  h += '</div><a class="btn" href="'+esc(c.url)+'" target="_top">View More</a></article>';
  return h;
}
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
function renderList(items){
  var rows = [];
  (items||[]).forEach(function(it){
    try {
      var c = itemToCard(it);
      if(c.title && c.url) rows.push(c);
    } catch(e){ /* a bad live item is dropped, not fatal */ }
  });
  if(!rows.length){
    if(typeof console!=="undefined" && console.log){
      console.log("Trash category page: dataset returned no usable items; rendering the built-in catalogue ("+CATALOGUE.length+" products).");
    }
    rows = CATALOGUE.slice();
  } else if(typeof console!=="undefined" && console.log){
    console.log("Trash category page: rendering "+rows.length+" live items from the CMS.");
  }
  rows.sort(function(a,b){ return (a.sort-b.sort) || (a.title<b.title?-1:a.title>b.title?1:0); });
  $("listRows").innerHTML = rows.map(rowHtml).join("");
  sendHeight();
}
var $ = function(id){ return document.getElementById(id); };
function renderDownloads(){
  $("docsGrid").innerHTML = downloadCards();
  var cbs = document.querySelectorAll(".dl-color");
  for(var ci=0; ci<cbs.length; ci++){ (function(btn){ btn.addEventListener("click", function(){ openColorChart(btn.getAttribute("data-img")); }); })(cbs[ci]); }
  $("docsSection").style.display="";
}
window.addEventListener("message", function(event){
  var data = event.data;
  if(data && data.type==="items" && Array.isArray(data.items)){
    try { renderList(data.items); }
    catch(err){ var l=$("loading"); if(l){ l.textContent="Could not load the product list."; } }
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
$("loading").style.display="none";
$("pageBody").style.display="";
renderList([]);
renderDownloads();
wirePopups();
if(window.parent && window.parent.postMessage){ window.parent.postMessage("ready", "*"); }
sendHeight();
if(typeof window!=="undefined"){ window.__test = { itemToCard:itemToCard, parseSpecs:parseSpecs, parseBullets:parseBullets, renderList:renderList, downloadCards:downloadCards, openColorChart:openColorChart, openPopup:openPopup, sendHeight:sendHeight }; }
})();
</script>
</body>
</html>
"""

TRASH_VELO = """import wixWindowFrontend from "wix-window-frontend";

// Trash category page — product list for the HTML embed (#html1).
// Paste this into the PAGE CODE tab of the new trash category page. It
// reads ALL trash products from the page dataset and sends them to the HTML
// embed, which renders the list rows. It also opens the "Color Chart"
// lightbox when the visitor clicks the Color Options download card.
// CHECK THESE THREE IDS in the editor before publishing:
//   1. The dataset element ID below ("dataset1") - add a dataset to the
//      page, connect it to the trash collection (the same collection
//      the trash product pages use), sort it by Sort Order, then click the
//      dataset in the editor and read its ID in the Properties panel.
//      Change the string below if yours is different.
//   2. The HtmlComponent ID ("html1") - click the HTML embed and read its ID.
//      Change it below if yours is different.
//   3. The section ID below ("section1") - the section the embed sits in.
//      Click the section in the editor and read its ID; change the string
//      below if yours is different.
// No other changes needed. The embed's file is trash-category-page.html.

$w.onReady(function () {
  var html = $w("#html1");
  var dataset = $w("#dataset1");
  var compReady = false;
  var itemsReady = false;
  var items = [];

  function send() {
    if (compReady && itemsReady) {
      html.postMessage({ type: "items", items: items });
    }
  }

  dataset.onReady(function () {
    dataset.getItems(0, 50).then(function (result) {
      items = result.items || [];
      itemsReady = true;
      // Diagnostic: if the list is empty or wrong after this, the keys
      // logged here tell us which field names the collection actually uses.
      console.log("Trash category page: dataset returned " + items.length + " items; first item keys:", items.length ? Object.keys(items[0]) : []);
      send();
    }).catch(function (err) {
      console.warn("Trash category page: dataset getItems failed", err);
      items = [];
      itemsReady = true;
      send();
    });
  });

  // The embed says "ready" once its iframe has loaded. Only then is it
  // safe to post the items - posting earlier would be lost.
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
          console.warn("Trash category page: could not resize section", err);
        }
      }
      return;
    }
    // The embed asks for the "Color Chart" lightbox when the visitor clicks
    // the Color Options download card. Post back whether it opened, so the
    // embed knows whether to fall back to opening the chart image in a tab.
    // The same branch serves the "Click here" buttons in the About copy
    // (Filter / Planter / Lifting Slots on the planters page) — the embed
    // posts the same openLightbox message with the popup's title as the name;
    // there is no image URL for those, so a failure just logs here and the
    // embed does nothing (its lightboxFailed handler only opens a tab when
    // data.url is set).
    if (event.data && event.data.type === "openLightbox") {
      try {
        var opened = wixWindowFrontend.openLightbox(event.data.name);
        html.postMessage({ type: "lightboxOpened", name: event.data.name });
        if (opened && opened.catch) {
          opened.catch(function (err) {
            console.error("Trash category page: could not open lightbox", event.data.name, err);
            html.postMessage({ type: "lightboxFailed", name: event.data.name, url: event.data.url });
          });
        }
      } catch (err) {
        console.error("Trash category page: could not open lightbox", event.data.name, err);
        html.postMessage({ type: "lightboxFailed", name: event.data.name, url: event.data.url });
      }
      return;
    }
  });
});
"""


def build_trash():
    catalogue = json.loads(
        (HERE / "trash-list-data.json").read_text(encoding="utf-8"))
    catalogue.sort(key=lambda c: c["sort"])
    shell = (TRASH_SHELL
             .replace("__CSS__", trash_extract_css() + CATEGORY_CSS)
             .replace("__TRASH_TOP_HTML__", TRASH_TOP_HTML)
             .replace("__TRASH_ABOUT_HTML__", TRASH_ABOUT_HTML)
             .replace("__COLOR_CHART_URL__", COLOR_CHART_URL)
             .replace("__TRASH_DOCS_JSON__", json.dumps(
                 [{"title": t, "url": u, "kind": k}
                  for t, u, k in TRASH_CATEGORY_DOCS]))
             .replace("__CATALOGUE_JSON__", json.dumps(catalogue))
             .replace("__SHARED_JS__", SHARED_JS))
    out_html = HERE / "trash-category-page.html"
    out_html.write_text(shell, encoding="utf-8")
    out_velo = HERE / "trash-category-page-velo.js"
    out_velo.write_text(TRASH_VELO, encoding="utf-8")
    print(f"wrote {out_html.name} ({out_html.stat().st_size} bytes, "
          f"catalogue: {len(catalogue)} products)")
    print(f"wrote {out_velo.name} ({out_velo.stat().st_size} bytes)")
    return shell


if __name__ == "__main__":
    build_planters()
    build_trash()
