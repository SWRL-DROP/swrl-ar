#!/usr/bin/env python3
"""Build quote-builder.html — the SWRL Quote Builder page.

Paste-in HTML embed (HtmlComponent #html1), same pattern as the
product pages and the Planter Spacing Estimator.

What it does:
  - Shows every product (31 rows from Products.csv — Pocket Ashtray
    excluded Nov 22, 2026, Dean) as a card with its
    photo, name, product # and key specs, with category filters
    (All / Planters / Trash Cans / Other) and a search box.
  - "Add to quote" puts the product in Your Quote. Each line has:
      a colour picker (the 17 chart colours, swatches + name) for the
      14 self-watering planter family products, and a qty stepper
      for every product. Non-planter products (trash cans, dog house,
      Bulb Eater, E-Z Reacher, Get-a-Grip, ashtray, bags) have no
      colour — qty only.
  - Replacement Bags has 4 options (one per mill: 500 / 1000 / 2000 /
    3000 & 4000), picked on the quote line with a dropdown — same
    pattern as the colour picker. The chosen option (mill, product #,
    size/rolls) goes into the quote message.
  - The Request a Quote button at the bottom builds a plain-text
    summary of the quote and sends it to /request-quote with
    ?message=, exactly like the Planter Spacing Estimator's quote
    button (same function: href = .../request-quote?message= +
    encodeURIComponent("\\n\\n\\n----...----\\n" + summary),
    target="_top" so it breaks out of the embed). The /request-quote
    page's Velo reads ?message= and fills the "leave us a message"
    field. The export is plain text only.
  - Colour defaults: the product's known base colour (Millstone for
    the 54" / Sconce / Divider, Sandstone for the 34" Square and
    20" Hanging Basket, Greenstone for the 33" Conical), otherwise
    Millstone. The user can change it; the chosen colour name is
    always shown on the line.
  - Product photos are the CMS main photo (first Media Gallery
    item) via /v1/fit/ — never /v1/fill/. The colour swatches show
    the colour; the tinted preview photo lives on the product page.

Usage: python3 build_quote_builder.py   (reads Products.csv + colours.json)
Output: quote-builder.html in this folder.
"""
import csv
import json
import re
import sys
from pathlib import Path
from urllib.parse import quote as urlquote

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
CSV = Path("/home/hatch/workspace/user/files/Products.csv")
COLOURS = json.loads((ROOT / "colour-switcher" / "colours.json").read_text())

PLANTERS = {
    '34" Square', '30 Inch Round', '42 Inch Round', '33 Inch Conical',
    '36 Inch Round', '48 Inch Flat End', '54 Inch Rectangular',
    '48 Inch Round End', '36 Inch Bowl Planter', '48 Inch Divider',
    '20 Inch Square', '20 Inch Hanging Basket', '24 Inch Hanging Basket',
    'Sconce',
}
BASE = {
    '54 Inch Rectangular': 'millstone',
    '34" Square': 'sandstone',
    '20 Inch Hanging Basket': 'sandstone',
    'Sconce': 'millstone',
    '48 Inch Divider': 'millstone',
    '33 Inch Conical': 'greenstone',
}
TRASH = {
    '1000 Model - In-Ground Trash Can', '500 Model - Above-Ground Trash Can',
    '3000 Model - In-Ground Trash Can', '2000 Model - In-Ground Trash Can',
    '4000 Model - Bear Resistant', 'Plastic Molded Skirting', 'Steel Skirting',
    'Replacement Bags', 'Lifting Platform Assembly',
}
# Bag variants (Nov 28, 2026, Dean): the Replacement Bags row is 4 options,
# one per mill. Product numbers verbatim from the CMS Product # field;
# sizes/rolls from the CMS bag spec (same values as the Nov 23 bag note).
VARIANTS = {
    'Replacement Bags': [
        {'slug': 'mill-3000-4000', 'label': 'Mill 3000 & 4000',
         'no': '5503 B / 5502 C', 'detail': '30 per roll, 47.5" x 118"'},
        {'slug': 'mill-2000', 'label': 'Mill 2000',
         'no': '5501 B / 5501 C', 'detail': '50 per roll, 47.5" x 87"'},
        {'slug': 'mill-1000', 'label': 'Mill 1000',
         'no': '5500 B', 'detail': '75 per roll, 27.5" x 75"'},
        {'slug': 'mill-500', 'label': 'Mill 500',
         'no': '5602', 'detail': '50 per roll, 47.5" x 48"'},
    ],
}
# EXCLUDED (Nov 22, 2026, Dean): products left out of the Quote Builder
# entirely. The CSV row stays untouched — this only keeps it out of the
# builder, so a CSV re-export + rebuild does not bring it back.
EXCLUDED = {'Pocket Ashtray'}


def parse_img(s):
    m = re.match(r"wix:image://v1/([^/]+)/([^#]+)", s or "")
    return (m.group(1), m.group(2)) if m else (None, None)


def img_url(slug, fname, w=400, h=300):
    # The filename from the CSV Image field is already URL-encoded
    # (%20 for spaces). Do NOT re-encode it, or %20 becomes %2520.
    return (
        f"https://static.wixstatic.com/media/{slug}"
        f"/v1/fit/w_{w},h_{h},al_c,q_80,enc_avif,quality_auto/{fname}"
    )


def load_products():
    with open(CSV, newline="", encoding="utf-8-sig") as f:
        rows = list(csv.DictReader(f))
    out = []
    for r in rows:
        title = (r.get("Title") or "").strip()
        if not title or title in EXCLUDED:
            continue
        pn = re.sub(r"^Product\s*#\s*:?\s*", "", (r.get("Product #") or "").strip())
        mg = r.get("Media Gallery") or ""
        slug = ""
        try:
            arr = json.loads(mg) if mg.strip().startswith("[") else []
            if arr:
                slug = arr[0].get("slug", "")
        except Exception:
            pass
        mid, fname = parse_img(r.get("Image") or "")
        use_slug = slug or mid
        use_fname = fname or (use_slug.split("~")[0] if use_slug else "")
        url = img_url(use_slug, use_fname) if use_slug else ""
        # The CSV "Length" field already carries the whole dimension
        # block ("Length: 54\"\nWidth: 26\"\nHeight: 21\"" or
        # "Diameter: 30\"\nHeight: 20\""). Width/Height columns just
        # repeat it. Flatten to one short line for the compact row;
        # water/soil live on the product page, not here.
        raw_len = (r.get("Length") or "").strip()
        spec = " · ".join(s.strip() for s in raw_len.split("\n") if s.strip())
        cat = "planter" if title in PLANTERS else ("trash" if title in TRASH else "other")
        try:
            so = int(r.get("Sort Order") or 999)
        except Exception:
            so = 999
        out.append({
            "title": title, "no": pn, "cat": cat, "img": url,
            "color": title in PLANTERS,
            "base": BASE.get(title, "millstone") if title in PLANTERS else None,
            "spec": spec, "sort": so,
            "variants": VARIANTS.get(title),
            "variant_hint": (f"{len(VARIANTS[title])} options — "
                             f"{VARIANTS[title][-1]['label']} to "
                             f"{VARIANTS[title][0]['label']}")
                            if title in VARIANTS else None,
        })
    out.sort(key=lambda x: ({"planter": 0, "trash": 1, "other": 2}[x["cat"]], x["sort"], x["title"]))
    return out


PRODUCTS = load_products()
print(f"products: {len(PRODUCTS)} "
      f"({sum(1 for p in PRODUCTS if p['cat']=='planter')} planters, "
      f"{sum(1 for p in PRODUCTS if p['cat']=='trash')} trash, "
      f"{sum(1 for p in PRODUCTS if p['cat']=='other')} other)")

# ---- colour data for the picker (chart order, grouped like the product pages)
STD = [c for c in COLOURS if c["slug"] not in
       ("greystone", "sandstone", "millstone", "greenstone", "bluestone")]
STONE = [c for c in COLOURS if c["slug"] in
         ("greystone", "sandstone", "millstone", "greenstone", "bluestone")]
# keep stone in chart order: Greystone, Sandstone, Millstone, Greenstone, Bluestone
STONE_ORDER = ["greystone", "sandstone", "millstone", "greenstone", "bluestone"]
STONE = sorted(STONE, key=lambda c: STONE_ORDER.index(c["slug"]))
COLOUR_JS = json.dumps(
    [{"slug": c["slug"], "name": c["name"], "hex": c["hex"]} for c in COLOURS]
)
PRODUCTS_JS = json.dumps(PRODUCTS)

HTML = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Quote Builder — Sybertech</title>
<style>
  *{box-sizing:border-box}
  html,body{margin:0;padding:0}
  body{background:transparent;color:#1f2937;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5}
  .wrap{max-width:1080px;margin:0 auto;padding:20px 16px 40px}
  h1{font-size:24px;line-height:1.2;margin:0 0 4px;color:#166534}
  .intro{margin:0 0 12px;color:#4b5563;max-width:760px}
  .intro b{color:#1f2937}
  /* toolbar: search + category filters */
  .toolbar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:0 0 12px}
  .search{flex:1 1 220px;min-width:200px;padding:10px 12px;border:1px solid #d1d5db;border-radius:8px;font-size:15px}
  .filters{display:flex;flex-wrap:wrap;gap:8px}
  .fbtn{display:inline-flex;align-items:center;gap:6px;border:1px solid #166534;background:#fff;color:#166534;border-radius:999px;padding:6px 12px;font-size:13px;font-weight:700;cursor:pointer;line-height:1.2}
  .fbtn svg{width:16px;height:16px;flex:0 0 16px}
  .fbtn:hover{background:#f0fdf4}
  .fbtn.on{background:#166534;color:#fff}
  .fbtn.on:hover{background:#14532d}
  /* product list — compact rows, not big cards */
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:8px}
  .card{background:#fff;border:1px solid #e5e7eb;border-radius:10px;overflow:hidden;display:flex;align-items:center;gap:10px;padding:8px 10px}
  .card img{width:64px;height:48px;object-fit:contain;background:#fff;display:block;flex:0 0 64px}
  .card .body{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
  .card .name{font-weight:700;font-size:13.5px;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .card .no{font-size:11.5px;color:#6b7280;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .card .spec{font-size:11.5px;color:#4b5563;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .card .add{flex:0 0 auto}
  .addbtn{border:0;border-radius:999px;background:#166534;color:#fff;font-weight:700;font-size:12.5px;padding:7px 12px;cursor:pointer;white-space:nowrap}
  .addbtn:hover{background:#14532d}
  .addbtn.inquote{background:#e7f0e7;color:#166534;border:1px solid #166534}
  .empty{padding:28px;text-align:center;color:#6b7280;background:#fff;border:1px dashed #d1d5db;border-radius:12px}
  /* quote */
  .quote{margin-top:20px;background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:14px 16px}
  .quote h2{margin:0 0 4px;font-size:19px;color:#166534}
  .quote .sub{margin:0 0 10px;color:#6b7280;font-size:13.5px}
  .line{display:flex;gap:12px;padding:10px 0;border-top:1px solid #e5e7eb;align-items:flex-start}
  .line:first-of-type{border-top:0}
  .line img.thumb{width:72px;height:54px;object-fit:contain;flex:0 0 72px;background:#fff;border:1px solid #f3f4f6;border-radius:8px}
  .line .info{flex:1;min-width:0}
  .line .lname{font-weight:700;font-size:15px}
  .line .lno{font-size:12.5px;color:#6b7280}
  .swatches{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
  .sw{width:26px;height:26px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px #d1d5db;cursor:pointer;padding:0}
  .sw.on{box-shadow:0 0 0 2px #166534}
  .swlbl{font-size:13px;color:#374151;margin-top:6px}
  .swlbl b{color:#111827}
  .variant{margin-top:8px;width:100%;padding:8px 10px;border:1px solid #d1d5db;border-radius:8px;font-size:13.5px;background:#fff;color:#1f2937}
  .qtyrow{display:flex;align-items:center;gap:10px;margin-top:10px}
  .qty{display:inline-flex;align-items:center;border:1px solid #d1d5db;border-radius:8px;overflow:hidden}
  .qty button{width:34px;height:34px;border:0;background:#f9fafb;font-size:18px;font-weight:700;cursor:pointer;color:#166534}
  .qty input{width:52px;height:34px;border:0;text-align:center;font-size:15px;font-weight:700}
  .rm{border:0;background:none;color:#b91c1c;font-size:13px;cursor:pointer;padding:6px 2px;text-decoration:underline}
  .quote-empty{color:#6b7280;padding:10px 0 4px}
  .summary{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;border-top:1px solid #e5e7eb;margin-top:14px;padding-top:16px}
  .totals{font-size:15px}
  .totals b{font-size:17px}
  .quoteBtn{display:inline-block;background:#166534;color:#fff;font-weight:700;font-size:16px;padding:13px 22px;border-radius:10px;text-decoration:none;text-align:center}
  .quoteBtn:hover{background:#14532d}
  .quoteBtn.off{background:#9ca3af;pointer-events:none;cursor:not-allowed}
  .fine{font-size:12.5px;color:#6b7280;margin-top:10px}
  @media(max-width:640px){
    .line{flex-wrap:wrap}
    .line img.thumb{width:84px;height:64px;flex-basis:84px}
    .summary{flex-direction:column;align-items:stretch}
    .quoteBtn{width:100%}
  }
</style>
</head>
<body>
<div class="wrap" id="wrap">
  <h1>Quote Builder</h1>
  <p class="intro">Pick your products, choose a colour, bag size and quantity for each, then send it straight to our quote form. The request fills in automatically — just add your details and send.</p>

  <div class="toolbar">
    <input class="search" id="search" type="search" placeholder="Search products…" aria-label="Search products">
    <div class="filters" id="filters">
      <button class="fbtn on" data-cat="all" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>All</button>
      <button class="fbtn" data-cat="planter" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21v-8"/><path d="M12 13c0-4 3-7 8-7 0 4-3 7-8 7z"/><path d="M12 13c0-4-3-7-8-7 0 4 3 7 8 7z"/></svg>Self-Watering Planters</button>
      <button class="fbtn" data-cat="trash" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/><path d="M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>Trash Cans &amp; Skirting</button>
      <button class="fbtn" data-cat="other" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8l-9-5-9 5v8l9 5 9-5V8z"/><path d="M3 8l9 5 9-5"/><path d="M12 13v8"/></svg>Other Products</button>
    </div>
  </div>

  <div class="grid" id="grid"></div>
  <div class="empty" id="noMatch" hidden>No products match that search.</div>

  <section class="quote" id="quoteBox" aria-label="Your quote">
    <h2>Your Quote</h2>
    <p class="sub">Colour and quantity are set per line — add the same product again to quote it in another colour or bag size. Planters come in 17 colours; the replacement bags come in 4 mill sizes; everything else is quoted by quantity only.</p>
    <div id="lines"></div>
    <div class="summary">
      <div class="totals" id="totals">No products added yet.</div>
      <a class="quoteBtn off" id="quoteBtn" href="https://www.swrl.com/request-quote" target="_top">&#9993; Request a Quote</a>
    </div>
    <p class="fine">The button opens the Request a Quote form with your whole quote filled in as plain text in the message box. Prices are quoted by our team — this builder collects what you need, it does not price it.</p>
  </section>
</div>

<script>
var PRODUCTS = __PRODUCTS__;
var COLOURS = __COLOURS__;
var colourBySlug = {};
COLOURS.forEach(function(c){ colourBySlug[c.slug] = c; });
var quote = []; /* {id, title, no, img, color(bool), colorSlug, qty, variants, variantSlug} — one line per Add, so the same product can appear twice in different colours / bag sizes */
var nextId = 1;
var cat = "all", q = "";

function esc(s){ return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
function $(id){ return document.getElementById(id); }

function renderGrid(){
  var grid = $("grid");
  var list = PRODUCTS.filter(function(p){
    if(cat !== "all" && p.cat !== cat) return false;
    if(q && (p.title + " " + p.no).toLowerCase().indexOf(q) < 0) return false;
    return true;
  });
  $("noMatch").hidden = list.length > 0;
  grid.innerHTML = list.map(function(p){
    var count = quote.filter(function(l){ return l.title === p.title; }).length;
    return '<article class="card" data-title="' + esc(p.title) + '">' +
      (p.img ? '<img src="' + esc(p.img) + '" alt="' + esc(p.title) + '" loading="lazy">' : '') +
      '<div class="body">' +
        '<div class="name">' + esc(p.title) + '</div>' +
        (p.variants ? '<div class="no">' + esc(p.variant_hint) + '</div>'
                     : (p.no ? '<div class="no">' + esc(p.no) + '</div>' : '')) +
        (p.spec ? '<div class="spec">' + esc(p.spec) + '</div>' : '') +
      '</div>' +
      '<div class="add"><button class="addbtn' + (count ? ' inquote' : '') + '" type="button" data-add="' + esc(p.title) + '">' +
        (count ? '+ Add (' + count + ' in quote)' : '+ Add') + '</button></div>' +
      '</article>';
  }).join("");
  resize();
}

function swatchRow(line){
  var p = line;
  var html = '<div class="swatches" role="group" aria-label="Choose a colour">';
  COLOURS.forEach(function(c){
    var on = p.colorSlug === c.slug ? ' on' : '';
    html += '<button class="sw' + on + '" type="button" title="' + esc(c.name) + '" aria-label="' + esc(c.name) + '" data-color="' + esc(c.slug) + '" data-line="' + p.id + '" style="background:' + esc(c.hex) + '"></button>';
  });
  html += '</div><div class="swlbl">Colour: <b>' + esc(colourBySlug[p.colorSlug].name) + '</b></div>';
  return html;
}

function variantOf(l){
  if(!l.variants) return null;
  for(var i=0;i<l.variants.length;i++){ if(l.variants[i].slug === l.variantSlug) return l.variants[i]; }
  return l.variants[0];
}

function variantRow(l){
  var html = '<select class="variant" data-variant="' + l.id + '" aria-label="Choose a bag option">';
  l.variants.forEach(function(v){
    html += '<option value="' + esc(v.slug) + '"' + (l.variantSlug === v.slug ? ' selected' : '') + '>' + esc(v.label) + ' — ' + esc(v.no) + ' — ' + esc(v.detail) + '</option>';
  });
  return html + '</select>';
}

function renderQuote(){
  var box = $("lines");
  if(!quote.length){
    box.innerHTML = '<div class="quote-empty">Nothing added yet — pick a product above.</div>';
  } else {
    box.innerHTML = quote.map(function(l){
      var v = variantOf(l);
      return '<div class="line">' +
        (l.img ? '<img class="thumb" src="' + esc(l.img) + '" alt="' + esc(l.title) + '">' : '') +
        '<div class="info">' +
          '<div class="lname">' + esc(l.title) + '</div>' +
          (v ? '<div class="lno">' + esc(v.label + ' — ' + v.no + ' · ' + v.detail) + '</div>'
             : (l.no ? '<div class="lno">' + esc(l.no) + '</div>' : '')) +
          (v ? variantRow(l) : '') +
          (l.color ? swatchRow(l) : '') +
          '<div class="qtyrow"><span class="qty"><button type="button" data-dec="' + l.id + '" aria-label="Decrease quantity">−</button>' +
          '<input type="number" min="1" value="' + l.qty + '" data-qty="' + l.id + '" aria-label="Quantity">' +
          '<button type="button" data-inc="' + l.id + '" aria-label="Increase quantity">+</button></span>' +
          '<button class="rm" type="button" data-rm="' + l.id + '">Remove</button></div>' +
        '</div></div>';
    }).join("");
  }
  var n = quote.length, units = quote.reduce(function(s,l){ return s + l.qty; }, 0);
  $("totals").innerHTML = n
    ? 'Total: <b>' + n + ' product' + (n>1?'s':'') + '</b> · <b>' + units + ' unit' + (units>1?'s':'') + '</b>'
    : 'No products added yet.';
  var btn = $("quoteBtn");
  if(n){
    btn.classList.remove("off");
    btn.href = "https://www.swrl.com/request-quote?message=" + encodeURIComponent("\\n\\n\\n----------------------------------------\\n" + buildMessage());
    btn.textContent = "✉ Request a Quote — " + n + " product" + (n>1?"s":"") + ", " + units + " units";
  } else {
    btn.classList.add("off");
    btn.href = "https://www.swrl.com/request-quote";
    btn.textContent = "✉ Request a Quote";
  }
  resize();
}

function buildMessage(){
  var lines = ["Quote Builder — Request for quote", ""];
  quote.forEach(function(l, i){
    var s = (i+1) + ". " + l.title;
    var v = variantOf(l);
    if(v) s += " — " + v.label + " (" + v.no + ", " + v.detail + ")";
    else if(l.no) s += " (" + l.no + ")";
    if(l.color) s += " — Colour: " + colourBySlug[l.colorSlug].name;
    s += " — Qty: " + l.qty;
    lines.push(s);
  });
  var units = quote.reduce(function(s,l){ return s + l.qty; }, 0);
  lines.push("");
  lines.push("Total: " + quote.length + " product" + (quote.length>1?"s":"") + ", " + units + " unit" + (units>1?"s":""));
  return lines.join("\\n");
}

function addProduct(title){
  var p = null;
  PRODUCTS.forEach(function(x){ if(x.title === title) p = x; });
  if(!p) return;
  /* Always a fresh line — the same product can be quoted twice in
     two different colours. */
  quote.push({ id: nextId++, title: p.title, no: p.no, img: p.img,
    color: !!p.color, colorSlug: p.base || "millstone", qty: 1,
    variants: p.variants || null,
    variantSlug: p.variants ? p.variants[0].slug : null });
  renderGrid(); renderQuote();
  var box = $("quoteBox");
  if(box && box.scrollIntoView) box.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

document.addEventListener("click", function(e){
  var t = e.target;
  var add = t.closest ? t.closest("[data-add]") : null;
  if(add){ addProduct(add.getAttribute("data-add")); return; }
  var sw = t.closest ? t.closest("[data-color]") : null;
  if(sw){
    var lineId = parseInt(sw.getAttribute("data-line"), 10);
    quote.forEach(function(l){ if(l.id === lineId) l.colorSlug = sw.getAttribute("data-color"); });
    renderQuote(); return;
  }
  var inc = t.closest ? t.closest("[data-inc]") : null;
  if(inc){ var iId = parseInt(inc.getAttribute("data-inc"), 10); quote.forEach(function(l){ if(l.id === iId) l.qty += 1; }); renderQuote(); return; }
  var dec = t.closest ? t.closest("[data-dec]") : null;
  if(dec){ var dId = parseInt(dec.getAttribute("data-dec"), 10); quote.forEach(function(l){ if(l.id === dId) l.qty = Math.max(1, l.qty - 1); }); renderQuote(); return; }
  var rm = t.closest ? t.closest("[data-rm]") : null;
  if(rm){
    var rId = parseInt(rm.getAttribute("data-rm"), 10);
    quote = quote.filter(function(l){ return l.id !== rId; });
    renderGrid(); renderQuote(); return;
  }
  var fb = t.closest ? t.closest(".fbtn") : null;
  if(fb){
    cat = fb.getAttribute("data-cat");
    document.querySelectorAll(".fbtn").forEach(function(b){ b.classList.toggle("on", b === fb); });
    renderGrid(); return;
  }
});
document.addEventListener("change", function(e){
  var vsel = e.target.closest ? e.target.closest("[data-variant]") : null;
  if(vsel){
    var vId = parseInt(vsel.getAttribute("data-variant"), 10);
    quote.forEach(function(l){ if(l.id === vId) l.variantSlug = vsel.value; });
    renderQuote(); return;
  }
  var inp = e.target.closest ? e.target.closest("[data-qty]") : null;
  if(inp){
    var v = parseInt(inp.value, 10);
    if(isNaN(v) || v < 1) v = 1;
    var qId = parseInt(inp.getAttribute("data-qty"), 10);
    quote.forEach(function(l){ if(l.id === qId) l.qty = v; });
    renderQuote();
  }
});
document.addEventListener("input", function(e){
  if(e.target && e.target.id === "search"){ q = e.target.value.trim().toLowerCase(); renderGrid(); }
});

function resize(){
  if(window.parent && window.parent.postMessage){
    var h = document.getElementById("wrap").offsetHeight;
    window.parent.postMessage({type:"resize", height: Math.ceil(h) + 2}, "*");
  }
}
window.addEventListener("load", function(){ renderGrid(); renderQuote(); });
renderGrid(); renderQuote();
</script>
</body>
</html>
"""

html = HTML.replace("__PRODUCTS__", PRODUCTS_JS).replace("__COLOURS__", COLOUR_JS)
out = HERE / "quote-builder.html"
out.write_text(html, encoding="utf-8")
print(f"wrote {out} {out.stat().st_size} bytes")
assert out.stat().st_size < 1_000_000, "over the Wix embed 1 MB cap"
