#!/usr/bin/env python3
"""Build Wix paste-in product pages from the Products.csv CMS export.

Reads ~/workspace/user/files/Products.csv (Product Type == 'Planter' rows) and
writes one self-contained HTML file per planter into this folder, following
the 9-section product page template (product-page-template.md).

Data rules:
- Primary image = the "Image" column (Dean: media column). Gallery thumbs =
  the "Media Gallery" JSON, minus videos, .heic files, and duplicates of the
  primary image. wix:image:// URIs are converted to static.wixstatic.com URLs
  (verified 200). Thumbnails use the Wix /v1/fill/ transform (verified 200).
- Spec table rows are parsed from the "Description" bullets (the site's own
  display text). A row is left out when its value is not found - never guessed.
- "Short Description" is the pitch when present, else the template pitch for
  the 54" Rectangular, else a generic line-level pitch.
- Calculator callout appears only for ground planters (the spacing/project
  calculators cover the 11 ground models, not hanging baskets or the Sconce).
- Related products: template trio for the 54"; otherwise nearest by Sort Order
  within the same group (ground / hanging / sconce).
- Downloads come from "Multi Document" (+ "Document"), de-duplicated;
  wix:document:// URIs become docs.wixstatic.com/ugd/...pdf links (verified 200).

Re-run after any CSV change: python3 build_product_pages.py
"""
import csv
import html
import json
import re
import sys
from pathlib import Path
from urllib.parse import quote, unquote

CSV_PATH = Path.home() / "workspace/user/files/Products.csv"
OUT_DIR = Path(__file__).resolve().parent
SITE = "https://www.swrl.com"

# ---------------------------------------------------------------- helpers

def clean_text(s):
    """Strip HTML tags/entities from a CMS text blob, collapse whitespace."""
    if not s:
        return ""
    s = re.sub(r"<[^>]+>", " ", s)
    s = s.replace("&nbsp;", " ").replace("&amp;", "&")
    s = re.sub(r"\s+", " ", s).strip()
    return s


def wix_image_url(uri):
    """wix:image://v1/<mediaId>/<file>#... -> (bare_url, media_id) or (None, None)."""
    if not uri or not uri.startswith("wix:image://v1/"):
        return None, None
    m = re.match(r"wix:image://v1/([^/]+)/([^#]+)", uri)
    if not m:
        return None, None
    media_id, filename = m.group(1), m.group(2)
    if filename.lower().endswith(".heic"):
        return None, None  # browsers cannot reliably display .heic
    base = f"https://static.wixstatic.com/media/{media_id}"
    return base, media_id


def sized_url(base_url, filename, w, h, q=80):
    """Wix image-service transform (verified 200 on 2026-11-14).
    'fit' scales the image to fit INSIDE the box without cropping.
    ('fill' crops to fill the box - it cut the product shot, so never use it.)"""
    safe_name = filename.replace(" ", "%20")
    return f"{base_url}/v1/fit/w_{w},h_{h},al_c,q_{q},enc_avif,quality_auto/{safe_name}"


def wix_doc_url(uri):
    """wix:document://v1/ugd/<id>.pdf/<name> -> (url, label) or (None, None)."""
    if not uri:
        return None, None
    if uri.startswith("wix:document://v1/ugd/"):
        m = re.match(r"wix:document://v1/ugd/([^/]+\.pdf)(?:/(.*))?", uri)
        if not m:
            return None, None
        return f"https://docs.wixstatic.com/ugd/{m.group(1)}", unquote(m.group(2) or m.group(1))
    if uri.startswith("wix:image://v1/"):
        url, _ = wix_image_url(uri)
        if not url:
            return None, None
        filename = uri.split("/")[-1].split("#")[0]
        return url, unquote(filename)
    return None, None


def display_title(title):
    """'54 Inch Rectangular' -> '54\" Rectangular' (matches the site's naming)."""
    return re.sub(r"(\d+)\s+Inch\b", r'\1"', title.strip())


def parse_bullets(desc_html):
    items = re.findall(r"<li>(.*?)</li>", desc_html or "", re.S)
    return [clean_text(x) for x in items if clean_text(x)]


def cm(inches):
    return round(float(inches) * 2.54)


# ---------------------------------------------------------------- spec parsing

def parse_specs(row, bullets):
    """Return ordered (label, value) spec rows, from Description bullets first,
    falling back to the structured columns. Missing values are omitted."""
    blob = "\n".join(bullets)
    rows = []

    def add(label, value):
        if value:
            rows.append((label, value))

    # Dimensions ------------------------------------------------------------
    dims = None
    length_field = row.get("Length") or ""
    m = re.search(r"Diameter:\s*([\d.]+)\"\s*\n?\s*Height:\s*([\d.]+)\"", length_field)
    if m:
        d, h = m.group(1), m.group(2)
        dims = f'{d}" dia. × {h}" H ({cm(d)} dia. × {cm(h)} cm)'
    else:
        m = re.search(r"Length:\s*([\d.]+)\"\s*\n?\s*Width:\s*([\d.]+)\"\s*\n?\s*Height:\s*([\d.]+)\"",
                      length_field)
        if m:
            L, W, H = m.group(1), m.group(2), m.group(3)
            dims = f'{L}" × {W}" × {H}" ({cm(L)} × {cm(W)} × {cm(H)} cm)'
    if not dims and bullets:
        b0 = bullets[0].replace("”", '"').replace("″", '"')
        if re.search(r"\d", b0) and ("x" in b0.lower() or "dia" in b0.lower()):
            dims = b0
    add("Dimensions (L × W × H)", dims)

    # Reservoir -------------------------------------------------------------
    res = None
    m = re.search(r"Water Reservoir Capacity of\s*([\d.]+)\s*Litres?\s*or\s*([\d.]+)\s*US Gallons?",
                  blob, re.I)
    if m:
        res = f"{m.group(1)} L / {m.group(2)} US gal"
    else:
        ws = row.get("Water Storage") or ""
        m = re.search(r"([\d.]+)\s*US Gallons?\s*\n?\s*([\d.]+)\s*Litres?", ws)
        if m:
            res = f"{m.group(2)} L / {m.group(1)} US gal"
    add("Reservoir", res)

    # Soil capacity ---------------------------------------------------------
    soil = None
    m = re.search(r"([\d.]+)\s*Cubic Feet of Soil", blob, re.I)
    if m:
        soil = f"{m.group(1)} cu ft"
    else:
        sc = row.get("Soil Capacity") or ""
        m = re.search(r"([\d.]+)\s*Cubic Feet", sc)
        if m:
            soil = f"{m.group(1)} cu ft"
    add("Soil capacity", soil)

    # Soil depth ------------------------------------------------------------
    m = re.search(r"Soil depth\s*([\d.]+)\s*[”\"]", blob, re.I)
    add("Soil depth", f'{m.group(1)}"' if m else None)

    # Rock wool -------------------------------------------------------------
    m = re.search(r"Comes with\s*(\d+)\s*pieces? of rock wool", blob, re.I)
    add("Rock wool", f"{m.group(1)} pieces" if m else None)

    # Filter columns --------------------------------------------------------
    m = re.search(r"(\d+)\s*filter columns?", blob, re.I)
    add("Filter columns", m.group(1) if m else None)

    # Weights ---------------------------------------------------------------
    m = re.search(r"Planter weight unfilled:\s*([\d.]+)\s*kgs?\s*/\s*([\d.]+)\s*lbs?", blob, re.I)
    add("Weight — unfilled", f"{m.group(1)} kg / {m.group(2)} lb" if m else None)
    m = re.search(r"Planter weight filled:\s*([\d.]+)\s*kgs?\s*/\s*([\d.]+)\s*lbs?", blob, re.I)
    add("Weight — filled", f"{m.group(1)} kg / {m.group(2)} lb" if m else None)

    # Construction ----------------------------------------------------------
    if re.search(r"One-piece", blob, re.I):
        add("Construction", "One-piece roto-mould, UV-protected virgin polyethylene")

    # Product # -------------------------------------------------------------
    prod_no = (row.get("Product #") or "").strip()
    prod_no = re.sub(r"^Product #\s*", "", prod_no)
    add("Product #", prod_no or None)

    return rows


FEATURE_PATTERNS = [
    ("filler tube", "Filler tube with tethered cap"),
    ("overflow drain", "Overflow drain — the planter is never over-saturated by rainfall or over-watering"),
    ("cleanout", "Cleanout access"),
    ("forklift", "Forklift / strap slots for moving and placement"),
]


def parse_features(bullets, group):
    feats = []
    blob = "\n".join(bullets).lower()
    for phrase, label in FEATURE_PATTERNS:
        if phrase in blob:
            feats.append(label)
    if group == "ground" and "Built-in lifting slots" not in feats:
        feats.append("Built-in lifting slots")
    return feats


# ---------------------------------------------------------------- page data

# Idea 3 tape (white instead of yellow): a light planter silhouette for the
# dark tape strip — white pot, light-green leaves.
TAPE_PLANTER_SVG = (
    '<svg class="tape-planter" viewBox="0 0 64 52" aria-hidden="true" focusable="false">'
    '<path d="M32 24C26 12 20 10 18 16c4 6 10 8 14 8Z" fill="#7cc79a"/>'
    '<path d="M32 24c-2-16 2-20 8-16 0 8-4 16-8 16Z" fill="#57b878"/>'
    '<path d="M32 24c6-12 12-14 14-8-4 6-10 8-14 8Z" fill="#3a9e5f"/>'
    '<path d="M12 24h40l-4 22H16Z" fill="#f4f6f1"/>'
    '<rect x="10" y="22" width="44" height="5" rx="2" fill="#ffffff"/>'
    '</svg>')

BENEFITS = [
    "Large water reservoir that eliminates daily watering",
    "Up to 80% reduction in water usage",
    "Filter columns feed water up through the soil by capillary action, encouraging deep root growth",
    "Dry surface area means less weed growth and a cleaner presentation",
    "Built-in lifting slots for easy relocation",
]

PITCH_54 = ("A large self-watering rectangular planter for streetscapes, bike lanes, and "
            "entrances — no daily watering.")

APPLICATIONS = {
    "ground": ["Protected bike lanes", "Streetscape beautification",
               "Outdoor patios / parklets", "School and community gardens"],
    "hanging": ["Streetscape beautification", "Outdoor patios / parklets", "Entrances"],
    "sconce": ["Entrances", "Outdoor patios / parklets", "Building exteriors"],
}

BEST_LINES = {
    "48 Inch Divider": "Divide a space or a lane with a narrower profile.",
    "48 Inch Flat End": "The same family, flat ends for runs and rows.",
    "20 Inch Hanging Basket": "Self-watering baskets for the same streetscape, overhead.",
}

TEMPLATE_RELATED_54 = ['48" Divider', '48" Flat End', '20" Hanging Basket']

# ---------------------------------------------------------------- color selector
# The 17 colors from Dean's SWRL color chart, in chart order (row 1: Black,
# Grey; then three rows of five). Hex values sampled with PIL from his chart
# photo (see color-switcher/colors.json). Tinted product photos are made
# from the product photo with PIL colorize and uploaded to the product's
# "Color Options" Media Gallery field in the CMS (field ID colorOptions)
# as planter-<slug>.jpg; the generator detects them by filename. (A tint
# found in the main Media Gallery is detected the same way, as a fallback.)
# The base color needs NO tint: the original product photo IS the base
# color (Millstone for the 54" Rectangular, Sandstone for the 34" Square),
# so the base swatch maps to the primary image.
COLORS = [
    ("Black", "black", "#21252e"),
    ("Grey", "grey", "#929dbd"),
    ("Dark Green", "dark-green", "#1c3532"),
    ("Lime Green", "lime-green", "#01a14b"),
    ("Dark Blue", "dark-blue", "#0a2c5c"),
    ("Recycle Blue", "recycle-blue", "#1487d8"),
    ("Teal", "teal", "#25bfbd"),
    ("Red", "red", "#910a1e"),
    ("Orange", "orange", "#e42c0f"),
    ("Dark Brown", "dark-brown", "#2a2420"),
    ("Tan", "tan", "#ac6645"),
    ("Magenta", "magenta", "#b136a0"),
    ("Greystone", "greystone", "#b7b6b1"),
    ("Sandstone", "sandstone", "#c4b68b"),
    ("Millstone", "millstone", "#94938b"),
    ("Greenstone", "greenstone", "#3d8274"),
    ("Bluestone", "bluestone", "#3067a7"),
]
COLOR_BY_SLUG = {slug: (name, hexv) for name, slug, hexv in COLORS}

# Base color per product: the color of the product's primary photo, which
# needs no tint and maps to the primary image (the default selection).
# 54" Rectangular's photo IS Millstone; 34" Square's photo IS Sandstone
# (Dean, Nov 15 — it was previously a sandstone color). Anything not listed
# defaults to Millstone.
BASE_COLOR_BY_TITLE = {'34" Square': "sandstone"}


def base_color_slug(title):
    return BASE_COLOR_BY_TITLE.get(title, "millstone")


def base_color_name(title):
    return COLOR_BY_SLUG[base_color_slug(title)][0]

# Finish groups, from Dean's color chart: the bottom row — Greystone,
# Sandstone, Millstone, Greenstone, Bluestone — is the speckled stone
# finish; the other 12 solid colors are the standard finish. The swatch
# panel groups them under "Standard color" and "Stone finish" headings
# (Dean, Nov 15), in chart order within each group.
STONE_SLUGS = {"greystone", "sandstone", "millstone", "greenstone", "bluestone"}


def color_slug_from_filename(filename):
    """planter-<slug>.jpg (URL-decoded) -> the color slug, else None.
    Matches the tinted photos Dean uploads to the product's Media Gallery."""
    if not filename:
        return None
    name = unquote(filename).rsplit("/", 1)[-1].split("#")[0].lower()
    m = re.match(r"planter-([a-z-]+)\.(jpg|jpeg|png)$", name)
    if m and m.group(1) in COLOR_BY_SLUG:
        return m.group(1)
    return None


def product_group(title):
    if "Hanging" in title:
        return "hanging"
    if title.strip().lower() == "sconce":
        return "sconce"
    return "ground"


def build_product(row):
    title = display_title(row.get("Title") or "")
    group = product_group(row.get("Title") or "")
    bullets = parse_bullets(row.get("Description") or "")

    primary_url, primary_id = wix_image_url(row.get("Image") or "")
    primary_name = ""
    if row.get("Image"):
        primary_name = row["Image"].split("/")[-1].split("#")[0]

    gallery = []
    colors = {}
    seen_ids = {primary_id} if primary_id else set()
    try:
        gal = json.loads(row.get("Media Gallery") or "[]")
    except json.JSONDecodeError:
        gal = []
    for item in gal:
        if not isinstance(item, dict) or item.get("type") != "image":
            continue  # skips the wix:video item
        url, mid = wix_image_url(item.get("src") or "")
        if not url or mid in seen_ids:
            continue
        seen_ids.add(mid)
        filename = (item.get("src") or "").split("/")[-1].split("#")[0]
        cslug = color_slug_from_filename(filename)
        if cslug:
            # Tinted color photo: used by the color selector, never the
            # gallery. The base color is the original photo, so a tint in
            # the base color (if uploaded) is ignored entirely.
            if cslug != base_color_slug(title):
                colors[cslug] = {
                    "full": sized_url(url, filename, 1200, 900),
                    "thumb": sized_url(url, filename, 160, 120),
                }
            continue
        gallery.append({
            "thumb": sized_url(url, filename, 160, 120),
            "full": sized_url(url, filename, 1200, 900),
            "alt": (item.get("title") or title).strip() or title,
        })
    # Color tints live in their own CMS field (Color Options, field ID
    # colorOptions) — planter-<slug>.jpg files. Same filename detection as
    # the Media Gallery above; kept separate so they never enter the
    # gallery. The base color is the original photo, so a tint in the base
    # color (if uploaded) is ignored entirely.
    try:
        co = json.loads(row.get("Color Options") or "[]")
    except json.JSONDecodeError:
        co = []
    for item in co:
        if not isinstance(item, dict) or item.get("type") != "image":
            continue
        filename = (item.get("fileName") or "").strip() or (item.get("src") or "").split("/")[-1].split("#")[0]
        cslug = color_slug_from_filename(filename)
        if cslug and cslug != base_color_slug(title):
            url, mid = wix_image_url(item.get("src") or "")
            if url:
                colors[cslug] = {
                    "full": sized_url(url, filename, 1200, 900),
                    "thumb": sized_url(url, filename, 160, 120),
                }
    primary = None
    if primary_url:
        primary = {
            "thumb": sized_url(primary_url, primary_name, 160, 120),
            "full": sized_url(primary_url, primary_name, 1200, 900),
            "alt": f"{title} — Millennium Series self-watering planter",
        }

    pitch = clean_text(row.get("Short Description") or "")
    if not pitch:
        pitch = PITCH_54 if title.startswith('54"') else (
            f"A self-watering {title.lower()} planter with a large reservoir — "
            "no daily watering, up to 80% less water.")

    docs = []
    seen_docs = set()
    for col in ("Multi Document", "Document"):
        try:
            vals = json.loads(row.get(col) or "[]")
        except json.JSONDecodeError:
            vals = [row.get(col)] if row.get(col) else []
        if isinstance(vals, str):
            vals = [vals]
        for v in vals:
            url, label = wix_doc_url(v)
            if url and url not in seen_docs:
                seen_docs.add(url)
                docs.append((label, url))

    return {
        "title": title,
        "group": group,
        "sort": int(row.get("Sort Order") or 999),
        "url": SITE + (row.get("Self Watering Planters Products (Title)") or ""),
        "product_no": re.sub(r"^Product #\s*", "", (row.get("Product #") or "").strip()),
        "primary": primary,
        "gallery": gallery,
        "colors": colors,
        "pitch": pitch,
        "specs": parse_specs(row, bullets),
        "features": parse_features(bullets, group),
        "applications": APPLICATIONS[group],
        "docs": docs,
        "weights_note": "*Weights may vary depending on soil/plants used" in (row.get("Description") or ""),
    }


def related_for(product, all_products):
    if product["title"].startswith('54"'):
        by_title = {p["title"]: p for p in all_products}
        return [by_title[t] for t in TEMPLATE_RELATED_54 if t in by_title]
    same = [p for p in all_products if p["group"] == product["group"] and p is not product]
    same.sort(key=lambda p: (abs(p["sort"] - product["sort"]), p["sort"]))
    picks = same[:3]
    if len(picks) < 3:
        rest = [p for p in all_products
                if p is not product and p not in picks and p["group"] == "ground"]
        rest.sort(key=lambda p: (abs(p["sort"] - product["sort"]), p["sort"]))
        picks += rest[:3 - len(picks)]
    return picks


def best_line(p):
    raw = p["title"]
    if raw in BEST_LINES:
        return BEST_LINES[raw]
    if p["group"] == "hanging":
        return "Self-watering baskets for the same streetscape, overhead."
    if p["group"] == "sconce":
        return "Wall-mounted self-watering planter for entrances and patios."
    return "Millennium Series self-watering planter — same reservoir system."


# ---------------------------------------------------------------- rendering

PAGE_TEMPLATE = """<!doctype html>
<!-- PRODUCT PAGE — {title} — Sybertech Millennium Series
Built from Products.csv (CMS export) with build_product_pages.py — to update
a value, change it in the CMS, re-export the CSV, and re-run the script.
TO REUSE FOR ANOTHER PRODUCT: re-run the script — do not hand-edit the specs.
Paste the whole file into Wix (Add Elements > Embed Code > Embed HTML).
IMAGES: primary image is the CMS "Image" column; thumbnails are the CMS
"Media Gallery" (videos and .heic files excluded). Click a thumbnail to switch
the main photo.
CALCULATOR LINKS: the two calculator links below are "#" placeholders — replace
them with the live calculator page URLs once the calculators are published.
-->
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<meta name="color-scheme" content="light" />
<link rel="icon" href="data:," />
<title>{title} Self-Watering Planter — Sybertech</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800;900&family=IBM+Plex+Mono:wght@500;600&display=swap" rel="stylesheet">
<style>
:root{--bg:#f4f6f1;--surface:#ffffff;--surface-2:#eef3ec;--ink:#132017;--ink-2:#2c3a30;--muted:#627065;--line:#d9e1d7;--line-strong:#becabe;--green:#166534;--green-bright:#1f8a46;--green-soft:#dcf0de;--dark-band:#1d2a20;--navy:#0f2a44;--gold:#d9a441;--radius:18px;--radius-sm:12px;--shadow:0 12px 32px rgba(19,32,23,.08),0 2px 8px rgba(19,32,23,.06)}
*{box-sizing:border-box} html{-webkit-text-size-adjust:100%}
body{margin:0;background:transparent;color:var(--ink);font-family:"Archivo",system-ui,-apple-system,Segoe UI,Roboto,sans-serif;line-height:1.5}
a{color:var(--green)} button{font:inherit}
.wrap{max-width:960px;margin:0 auto;padding:20px 16px 48px}
@media(min-width:720px){.wrap{padding:28px 24px 56px}}
.eyebrow{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--green);margin-bottom:10px}
.eyebrow::before{content:"";width:28px;height:3px;background:var(--green-bright);border-radius:99px;display:inline-block}
h1{font-size:clamp(30px,5.5vw,46px);line-height:1.02;letter-spacing:-.03em;font-weight:900;margin:0;max-width:20ch}
h1 span{color:var(--green-bright);white-space:nowrap} /* keep "Self-Watering Planter" on one line - never split after "Self-" */
h2{font-size:20px;letter-spacing:-.02em;margin:0 0 10px}
.pitch{margin:14px 0 0;color:var(--muted);font-size:17px;line-height:1.55;max-width:62ch}
.pitch strong{color:var(--ink-2)}
.prodno{margin:10px 0 0;color:var(--muted);font-size:13px;font-weight:700;font-family:"IBM Plex Mono",monospace}
.card{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow)}
section.card{margin-top:18px;padding:20px}
@media(min-width:720px){section.card{padding:24px}}
/* gallery */
.gallery{margin-top:20px;padding:16px}
@media(min-width:720px){.gallery{padding:20px}}
.main-photo{background:#fff;border:1px solid var(--line);border-radius:14px;overflow:hidden;position:relative;min-height:260px;display:flex;align-items:center;justify-content:center}
.main-photo img{max-width:100%;max-height:460px;width:auto;height:auto;object-fit:contain;display:block;padding:10px}
.nav-arrow{position:absolute;top:50%;transform:translateY(-50%);width:40px;height:40px;border-radius:50%;border:1.5px solid var(--line-strong);background:var(--surface);color:var(--ink);font-size:20px;font-weight:800;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,.15)}
.nav-arrow.prev{left:10px} .nav-arrow.next{right:10px}
.thumbs-wrap{position:relative;margin-top:12px}
.thumbs{display:flex;gap:8px;overflow-x:auto;padding:4px 34px;scrollbar-width:thin;scroll-behavior:smooth}
.thumb{flex:0 0 auto;width:72px;height:54px;border-radius:10px;border:2px solid var(--line);background:#fff;padding:3px;cursor:pointer}
.thumb img{width:100%;height:100%;object-fit:contain;display:block}
.thumb[aria-pressed="true"]{border-color:var(--green-bright);box-shadow:0 0 0 1px var(--green-bright)}
.thumb-nav{position:absolute;top:50%;transform:translateY(-50%);width:28px;height:28px;border-radius:50%;border:1.5px solid var(--line-strong);background:var(--surface);color:var(--ink);font-size:16px;font-weight:800;cursor:pointer;display:flex;align-items:center;justify-content:center;z-index:1;box-shadow:0 2px 8px rgba(0,0,0,.15)}
.thumb-nav.prev{left:0} .thumb-nav.next{right:0}
/* bullets */
ul.tight{margin:0;padding-left:20px}
ul.tight li{margin:7px 0;line-height:1.55}
ul.tight li::marker{color:var(--green-bright)}
/* spec table */
.spec-table{width:100%;border-collapse:separate;border-spacing:0;border:1px solid var(--line-strong);border-radius:12px;overflow:hidden;font-size:14.5px}
.spec-table th{background:var(--navy);color:#fff;text-align:left;padding:12px 16px;font-size:12px;letter-spacing:.12em;text-transform:uppercase}
.spec-table td{padding:12px 16px;border-top:1px solid var(--line);vertical-align:top}
.spec-table td:first-child{font-weight:800;width:38%}
.spec-table tr:nth-child(even) td{background:var(--surface-2)}
.spec-note{font-size:12.5px;color:var(--muted);margin:10px 0 0}
/* applications */
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chip{background:var(--green-soft);border:1px solid var(--line);border-radius:99px;padding:8px 14px;font-size:13.5px;font-weight:700;color:var(--ink-2)}
.btn{appearance:none;border-radius:12px;padding:13px 20px;font-weight:800;font-size:15px;cursor:pointer;display:inline-flex;align-items:center;gap:8px;text-decoration:none;line-height:1.2}
.btn-primary{background:var(--green);color:#fff;border:1px solid var(--green)}
.top-quote{margin-top:16px}
/* calculator callout */
/* Idea 3 (white instead of yellow): deep-green card, white button, white tape ticks */
.calc-callout{background:var(--green);border-color:var(--green);color:#fff}
.calc-callout h2{color:#fff}
.calc-callout p{margin:6px 0 0;line-height:1.6;color:#cfe0d2}
.tape-strip{margin:18px -20px -20px;border-radius:0 0 18px 18px;background:var(--green);background-image:linear-gradient(90deg,rgba(255,255,255,.9) 2px,transparent 2px),linear-gradient(90deg,rgba(255,255,255,.55) 1px,transparent 1px);background-size:60px 22px,12px 12px;background-repeat:repeat-x;background-position:0 0,0 0}
.tape-planters{display:flex;justify-content:space-evenly;align-items:flex-end;height:64px;padding-bottom:4px}
.tape-planter{height:36px;width:auto;flex:0 0 auto;display:block}
.btn-estimator{background:#fff;color:#1d2a20;border-color:#fff;border-radius:999px;padding:14px 22px;box-shadow:0 6px 16px rgba(0,0,0,.35)}
/* related */
.related-grid{display:grid;gap:12px;margin-top:4px}
@media(min-width:640px){.related-grid{grid-template-columns:repeat(3,1fr)}}
.rel-card{border:1px solid var(--line);border-radius:12px;overflow:hidden;background:var(--surface);text-decoration:none;color:var(--ink);display:block}
.rel-card:hover{border-color:var(--green-bright)}
.rel-card .pic{background:#fff;aspect-ratio:3/2;display:flex;align-items:center;justify-content:center;border-bottom:1px solid var(--line)}
.rel-card .pic img{max-width:100%;max-height:100%;object-fit:contain;padding:8px}
.rel-card .body{padding:12px 14px}
.rel-card b{display:block;font-size:15px}
.rel-card span{display:block;font-size:13px;color:var(--muted);margin-top:4px;line-height:1.5}
/* downloads */
.dl-grid{display:grid;gap:12px;margin-top:4px}
@media(min-width:640px){.dl-grid{grid-template-columns:repeat(3,1fr)}}
.dl-card{display:flex;gap:14px;align-items:flex-start;border:1px solid var(--line);border-radius:12px;background:var(--surface);padding:16px 14px;text-decoration:none;color:var(--ink);font:inherit;text-align:left;cursor:pointer;width:100%}
.dl-card:hover{border-color:var(--green-bright)}
.dl-icon{flex:0 0 64px;width:64px;height:64px;border-radius:10px;overflow:hidden;display:flex;align-items:center;justify-content:center;background:#fff;border:1px solid var(--line)}
.dl-icon img{width:100%;height:100%;object-fit:contain;display:block}
.dl-pdf{background:#d32f2f;color:#fff;font-weight:900;font-size:15px;letter-spacing:.02em;border-color:#d32f2f}
.dl-body{display:flex;flex-direction:column;gap:10px;min-width:0}
.dl-body b{text-decoration:underline;font-size:15px;line-height:1.35}
.dl-click{font-size:13.5px;font-weight:700;text-decoration:underline;display:inline-flex;align-items:center;gap:8px}
.dl-arrow{display:inline-flex;width:22px;height:22px;border-radius:50%;background:#1d2a20;color:#fff;align-items:center;justify-content:center;text-decoration:none;font-size:14px;font-weight:800;line-height:1}
/* product selector */
/* product selector — sits beside the Request a Quote button */
.top-actions{display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin:0 0 2px}
.top-actions .prod-switch{margin-left:auto}
.prod-switch{display:flex;justify-content:flex-end;align-items:center;gap:10px}
.prod-switch label{font-weight:700;font-size:13.5px;color:var(--muted);white-space:nowrap}
.prod-switch select{font:inherit;font-size:14px;font-weight:600;color:var(--ink);background:var(--surface);border:1px solid var(--line);border-radius:9px;padding:9px 10px;max-width:280px}
@media(max-width:640px){.top-actions{flex-direction:column;align-items:stretch;gap:10px}.top-actions .prod-switch{margin-left:0}.prod-switch{justify-content:flex-start}.prod-switch select{flex:1;max-width:none}}
/* color selector — side panel beside the gallery (Dean's pick, Nov 15):
   34px square swatches in a 5-column grid, names underneath */
.gal-side{display:flex;gap:16px;align-items:stretch;margin-top:20px}
.gal-side .gallery{flex:1;min-width:0;margin-top:0}
.gal-side .color-section{flex:0 0 350px;margin-top:0}
/* Swatch geometry (Nov 15 overlap fix — Dean's screenshot): the panel is
   350px so each 5-column slot is ~65px, and names are 11px with no side
   padding on the buttons, so the longest single-word names (Greenstone,
   Sandstone, Greystone, Bluestone, Magenta) fit their own column instead
   of spilling into the next name. Two-word names wrap inside the button.
   The grid is minmax(0,1fr) so a long name can never force its column
   wider than its cell. Names wrap ONLY at spaces — never mid-word: an
   anywhere wrap was tried and it shattered names letter by letter in a
   squeezed panel (Nov 15). Instead the panel is a size container, and when
   the embed is squeezed narrower than the designed 350px the grid drops
   columns (5 -> 4 -> 3 -> 2 -> 1) so every cell stays wide enough for the
   longest name.
   NESTED-GRID BUG (found by Claude, Nov 15): the shell's #swatchRows
   container used to carry the swatch-grid class itself, so the two group
   blocks became columns 1 and 2 of the outer 5-column grid and each group
   was squeezed into ~1/5 of the panel — that was the side-by-side groups
   and the crushed names in every screenshot. The container is now a plain
   div; only the grids INSIDE the groups carry swatch-grid. The static
   pages never had this bug (their container is .swatch-groups). */
.color-section{container-type:inline-size}
@container (max-width:340px){.swatch-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}
@container (max-width:262px){.swatch-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@container (max-width:200px){.swatch-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@container (max-width:130px){.swatch-grid{grid-template-columns:repeat(1,minmax(0,1fr))}}
.color-line{margin:6px 0 12px;font-size:15px;color:var(--ink-2)}
.color-line strong{font-weight:800}
.swatch-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px 6px}
.sw-group{margin-top:14px}
.sw-group:first-child{margin-top:0}
.sw-group h3{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin:0 0 8px}
.swatch{display:flex;flex-direction:column;align-items:center;gap:6px;background:none;border:0;cursor:pointer;padding:4px 0;min-height:44px;min-width:0;max-width:100%}
.sw-chip{width:34px;height:34px;border-radius:6px;border:2px solid var(--line-strong);display:block;background:#fff;flex:0 0 34px}
.swatch[aria-pressed="true"] .sw-chip{border-color:var(--ink);box-shadow:0 0 0 2px #fff,0 0 0 4px var(--green-bright)}
.sw-name{font-size:11px;font-weight:700;color:var(--ink-2);text-align:center;line-height:1.25;min-width:0;max-width:100%}
@media(max-width:720px){.gal-side{flex-direction:column}.gal-side .color-section{flex:1 1 auto}}
:focus-visible{outline:2px solid var(--green-bright);outline-offset:2px}
</style>
</head>
<body>
<div class="wrap">
  <div class="eyebrow">Sybertech · Millennium Series</div>
  <h1>{h1}</h1>
  <p class="pitch">{pitch}</p>
  {prodno_html}
  <div class="top-actions"><a class="btn btn-primary top-quote" href="{quote_href}" target="_top">✉ Request a Quote</a><div class="prod-switch"><label for="prodSelect">Product</label><select id="prodSelect" aria-label="Choose a product">{prod_switch_options}</select></div></div>

  <div class="gal-side">
  <section class="card gallery" aria-label="Product photos">
    <div class="main-photo">
      <button class="nav-arrow prev" type="button" id="galPrev" aria-label="Previous photo">‹</button>
      <img id="galMain" src="{main_full}" alt="{main_alt}">
      <button class="nav-arrow next" type="button" id="galNext" aria-label="Next photo">›</button>
    </div>
    <div class="thumbs-wrap">
      <button class="thumb-nav prev" type="button" id="thumbPrev" aria-label="Scroll photos left">‹</button>
      <div class="thumbs" id="galThumbs" role="group" aria-label="Choose a photo">
        {thumbs_html}
      </div>
      <button class="thumb-nav next" type="button" id="thumbNext" aria-label="Scroll photos right">›</button>
    </div>
  </section>

  {color_html}
  </div>

  <section class="card" aria-label="Specifications">
    <h2>Specifications</h2>
    <table class="spec-table">
      <thead><tr><th>Spec</th><th>Value</th></tr></thead>
      <tbody>
        {spec_rows_html}
      </tbody>
    </table>
    {weights_note_html}
  </section>

  <section class="card" aria-label="Features">
    <h2>Features</h2>
    <ul class="tight">
      {features_html}
    </ul>
  </section>

  <section class="card" aria-label="Key benefits">
    <h2>Why it works</h2>
    <ul class="tight">
      {benefits_html}
    </ul>
  </section>

  <section class="card" aria-label="Applications">
    <h2>Where it works</h2>
    <div class="chips">
      {apps_html}
    </div>
  </section>

  {calc_html}

  <section class="card" aria-label="Related products">
    <h2>Related products</h2>
    <div class="related-grid">
      {related_html}
    </div>
  </section>

  {docs_html}
</div>

<script>
(function(){
  "use strict";
  var main = document.getElementById("galMain");
  var thumbs = Array.prototype.slice.call(document.querySelectorAll(".thumb"));
  var current = 0;
  function show(i){
    if(!thumbs.length) return;
    current = (i + thumbs.length) % thumbs.length;
    var t = thumbs[current];
    main.src = t.getAttribute("data-full");
    main.alt = t.getAttribute("data-alt") || main.alt;
    thumbs.forEach(function(b, j){ b.setAttribute("aria-pressed", j === current ? "true" : "false"); });
    if(colorSection){ if(current === 0){ colorUI("{base_slug}"); } else { colorUI(null); } }
  }
  /* Color selector (only rendered when the product's gallery carried tinted
     color photos). The base color is the original product photo, so it maps to
     the primary slide. Picking a color also names it in the Request a Quote
     link, so the quote form is prefilled with the color. */
  var colorSection = document.getElementById("colorSection");
  var quoteBtn = document.querySelector(".top-quote");
  var quoteBase = quoteBtn ? quoteBtn.getAttribute("href").split("?")[0] : "";
  var colorTitle = "";
  (function(){ var h = document.querySelector("h1"); if(h) colorTitle = h.textContent.replace(/\s+/g, " ").trim(); })();
  function colorUI(slug){
    if(!colorSection) return;
    var btn = slug ? colorSection.querySelector('.swatch[data-slug="' + slug + '"]') : null;
    colorSection.querySelectorAll(".swatch").forEach(function(b){ b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
    document.getElementById("colorName").textContent = btn ? btn.getAttribute("data-name") : "—";
    if(quoteBtn) quoteBtn.setAttribute("href", btn ? quoteBase + "?message=" + encodeURIComponent(colorTitle + " — Color: " + btn.getAttribute("data-name")) : quoteBase);
  }
  function setColor(slug){
    if(!colorSection) return;
    var btn = colorSection.querySelector('.swatch[data-slug="' + slug + '"]');
    if(!btn) return;
    main.src = btn.getAttribute("data-full");
    main.alt = btn.getAttribute("data-name") + " " + colorTitle;
    colorUI(slug);
    var isBase = slug === "{base_slug}";
    thumbs.forEach(function(b, j){ b.setAttribute("aria-pressed", isBase && j === 0 ? "true" : "false"); });
  }
  if(colorSection){
    colorSection.querySelectorAll(".swatch").forEach(function(b){ b.addEventListener("click", function(){ setColor(b.getAttribute("data-slug")); }); });
  }
  thumbs.forEach(function(b, i){ b.addEventListener("click", function(){ show(i); }); });
  var prev = document.getElementById("galPrev"), next = document.getElementById("galNext");
  if(prev) prev.addEventListener("click", function(){ show(current - 1); });
  if(next) next.addEventListener("click", function(){ show(current + 1); });
  var strip = document.getElementById("galThumbs");
  var tp = document.getElementById("thumbPrev"), tn = document.getElementById("thumbNext");
  if(tp) tp.addEventListener("click", function(){ strip.scrollBy({left:-240, behavior:"smooth"}); });
  if(tn) tn.addEventListener("click", function(){ strip.scrollBy({left:240, behavior:"smooth"}); });
  var ps=document.getElementById("prodSelect");
  if(ps) ps.addEventListener("change", function(){ if(this.value && window.top) window.top.location.href=this.value; });
  document.addEventListener("keydown", function(e){
    if(e.key === "ArrowLeft") show(current - 1);
    if(e.key === "ArrowRight") show(current + 1);
  });
})();
</script>
</body>
</html>
"""


# ---------------------------------------------------------------- downloads

DL_ORDER = {
    "Self-Watering Planters Installation Instructions": 0,
    "Self-Watering Planters PowerPoint Presentation": 1,
    "Self-Watering Planters Soil & Water Capacities": 2,
    "Self-Watering Planters Color Options": 3,
}


def doc_display(label, url):
    """Map a CMS document to (display title, kind). kind is 'pdf' or 'image'.
    The display titles match the download cards on swrl.com."""
    low = (label or "").lower()
    is_pdf = (url or "").lower().endswith(".pdf")
    if "installation instruction" in low:
        return "Self-Watering Planters Installation Instructions", "pdf"
    if "powerpoint" in low:
        return "Self-Watering Planters PowerPoint Presentation", "pdf"
    if "soil and water" in low:
        return "Self-Watering Planters Soil & Water Capacities", "pdf"
    if "color chart" in low or "color chart" in low or not is_pdf:
        return "Self-Watering Planters Color Options", "image"
    title = re.sub(r"\.(pdf|docx?|xlsx?|pptx?)$", "", label or "", flags=re.I).strip()
    return title or "Download", "pdf" if is_pdf else "image"


def download_cards(docs, color_as_button=False):
    """docs = [(label, url)] -> card-grid HTML. Dedupes by display title
    (the CMS carries the Installation Instructions twice under different
    file IDs), orders Installation / PowerPoint / Soil & Water / Color.
    The color-chart card is a <button> when color_as_button (dynamic page:
    it asks the page code to open the 'Color Chart' lightbox); otherwise a
    plain link to the image."""
    seen = {}
    for label, url in docs:
        title, kind = doc_display(label, url)
        if title not in seen:
            seen[title] = (title, kind, url)
    cards = sorted(seen.values(), key=lambda c: (DL_ORDER.get(c[0], 4), c[0]))
    out = []
    for title, kind, url in cards:
        if kind == "image":
            icon = (f'<span class="dl-icon"><img src="{esc(url)}" alt="Color chart" '
                    f'loading="lazy"></span>')
        else:
            icon = '<span class="dl-icon dl-pdf" aria-hidden="true">PDF</span>'
        body = (f'<span class="dl-body"><b>{esc(title)}</b>'
                f'<span class="dl-click">Click Here <span class="dl-arrow">›</span></span></span>')
        if kind == "image" and color_as_button:
            out.append(f'<button type="button" class="dl-card dl-color" data-img="{esc(url)}">'
                       f'{icon}{body}</button>')
        else:
            out.append(f'<a class="dl-card" href="{esc(url)}" target="_blank" rel="noopener">'
                       f'{icon}{body}</a>')
    return "".join(out)


def prod_switch_options(product, all_products):
    """<option> list for the top-right product selector: all 14 planters
    in CMS sort order, the current product selected, values are the live
    product-page URLs (same as the related cards)."""
    opts = []
    for p in sorted(all_products, key=lambda x: x["sort"]):
        sel = " selected" if p["title"] == product["title"] else ""
        opts.append(f'<option value="{esc(p["url"])}"{sel}>{esc(p["title"])}</option>')
    return "".join(opts)


def color_section_html(product):
    """The color selector section, rendered only when the product's gallery
    carried tinted color photos. Swatches in chart order, grouped by finish
    — "Standard color" (the 12 solid colors) then "Stone finish" (the 5
    speckled colors: Greystone, Sandstone, Millstone, Greenstone, Bluestone)
    — in a compact 5-column grid of 34px squares (Dean's side-panel pick,
    Nov 15 — the panel sits to the right of the gallery, in a .gal-side flex
    row). The product's base color (Millstone for the 54" Rectangular,
    Sandstone for the 34" Square) maps to the primary photo and is the
    default selection."""
    colors = product.get("colors") or {}
    if not colors or not product.get("primary"):
        return ""
    base = base_color_slug(product["title"])
    base_name = base_color_name(product["title"])
    present = []
    for name, slug, hexv in COLORS:
        if slug == base:
            present.append((name, slug, hexv, product["primary"]["full"]))
        elif slug in colors:
            present.append((name, slug, hexv, colors[slug]["full"]))
    if len(present) < 2:
        return ""  # a selector needs at least the default plus one color
    def group_html(items, label):
        if not items:
            return ""
        btns = "".join(
            f'<button type="button" class="swatch" data-slug="{esc(slug)}" '
            f'data-full="{esc(full)}" data-name="{esc(name)}" '
            f'aria-pressed="{"true" if slug == base else "false"}">'
            f'<span class="sw-chip" style="background:{esc(hexv)}"></span>'
            f'<span class="sw-name">{esc(name)}</span></button>'
            for name, slug, hexv, full in items)
        return (f'<div class="sw-group"><h3>{label}</h3>'
                f'<div class="swatch-grid">{btns}</div></div>')
    standard = [it for it in present if it[1] not in STONE_SLUGS]
    stone = [it for it in present if it[1] in STONE_SLUGS]
    groups_html = (group_html(standard, "Standard color")
                   + group_html(stone, "Stone finish"))
    return (
        '<section class="card color-section" id="colorSection" aria-label="Choose a color">'
        '<h2>Choose a color</h2>'
        f'<p class="color-line">Color: <strong id="colorName">{esc(base_name)}</strong></p>'
        '<div class="swatch-groups">' + groups_html + '</div>'
        '</section>')


def esc(s):
    return html.escape(s or "", quote=True)


def render(product, all_products):
    p = product
    h1 = f'{esc(p["title"])} <span>Self-Watering Planter</span>'
    prodno = (f'<p class="prodno">{esc(p["product_no"])}</p>'
              if p["product_no"] else "")

    # Gallery: primary first, then gallery images. Primary thumb included so
    # the visitor can always switch back to the product shot.
    slides = []
    if p["primary"]:
        slides.append(p["primary"])
    slides += p["gallery"]
    thumbs = []
    for i, s in enumerate(slides):
        thumbs.append(
            f'<button type="button" class="thumb" data-full="{esc(s["full"])}" '
            f'data-alt="{esc(s["alt"])}" aria-pressed="{"true" if i == 0 else "false"}">'
            f'<img src="{esc(s["thumb"])}" alt="{esc(s["alt"])}" loading="lazy"></button>')
    main_full = slides[0]["full"] if slides else ""
    main_alt = slides[0]["alt"] if slides else p["title"]

    benefits = "".join(f"<li>{esc(b)}</li>" for b in BENEFITS)
    spec_rows = "".join(
        f"<tr><td>{esc(k)}</td><td>{esc(v)}</td></tr>" for k, v in p["specs"])
    weights_note = ('<p class="spec-note">*Weights may vary depending on soil/plants used</p>'
                    if p["weights_note"] else "")
    features = "".join(f"<li>{esc(f)}</li>" for f in p["features"])
    apps = "".join(f'<span class="chip">{esc(a)}</span>' for a in p["applications"])

    tape = (
        '<div class="tape-strip" aria-hidden="true">'
        '<div class="tape-planters">'
        + TAPE_PLANTER_SVG * 6 +
        '</div></div>')
    calc_html = ""
    if p["group"] == "ground":
        calc_html = (
            '<section class="card calc-callout" aria-label="Plan your project">'
            '<h2>Plan how many you need</h2>'
            '<p>Work out the count and spacing for your project.</p>'
            '<p><a class="btn btn-primary btn-estimator" href="https://www.swrl.com/planter-estimator" target="_top">Open the Planter Spacing Estimator &rarr;</a></p>'
            + tape +
            '</section>')

    related = []
    for r in related_for(p, all_products):
        img = ""
        if r["primary"]:
            img = (f'<div class="pic"><img src="{esc(r["primary"]["thumb"])}" '
                   f'alt="{esc(r["title"])}" loading="lazy"></div>')
        else:
            img = '<div class="pic"></div>'
        related.append(
            f'<a class="rel-card" href="{esc(r["url"])}" target="_top">{img}'
            f'<div class="body"><b>{esc(r["title"])}</b>'
            f'<span>{esc(best_line(r))}</span></div></a>')
    related_html = "".join(related)

    docs_html = ""
    if p["docs"]:
        docs_html = ('<section class="card" aria-label="Downloads">'
                     '<h2>Downloads</h2><div class="dl-grid">'
                     + download_cards(p["docs"]) + '</div></section>')

    color_html = color_section_html(p)
    # When the color selector exists, the quote link is prefilled with the
    # default color (the product's base color); picking a color updates it
    # in the page JS.
    quote_href = "https://www.swrl.com/request-quote"
    if p.get("colors"):
        quote_href += "?message=" + quote(
            f'{p["title"]} Self-Watering Planter — Color: {base_color_name(p["title"])}', safe="")

    # Plain .replace() (not .format()) so the CSS braces in the template
    # don't need escaping.
    out = PAGE_TEMPLATE
    for key, val in {
        "{title}": esc(p["title"]),
        "{base_slug}": base_color_slug(p["title"]),
        "{h1}": h1,
        "{prod_switch_options}": prod_switch_options(p, all_products),
        "{pitch}": esc(p["pitch"]),
        "{prodno_html}": prodno,
        "{quote_href}": esc(quote_href),
        "{color_html}": color_html,
        "{main_full}": esc(main_full),
        "{main_alt}": esc(main_alt),
        "{thumbs_html}": "".join(thumbs),
        "{benefits_html}": benefits,
        "{spec_rows_html}": spec_rows,
        "{weights_note_html}": weights_note,
        "{features_html}": features,
        "{apps_html}": apps,
        "{calc_html}": calc_html,
        "{related_html}": related_html,
        "{docs_html}": docs_html,
    }.items():
        out = out.replace(key, val)
    return out


def slugify(title):
    s = title.lower().replace('"', "-inch-").replace(" ", "-")
    s = re.sub(r"[^a-z0-9-]+", "-", s)
    return re.sub(r"-+", "-", s).strip("-")


def main():
    with open(CSV_PATH, encoding="utf-8-sig", newline="") as f:
        rows = list(csv.DictReader(f))
    planters = [build_product(r) for r in rows if (r.get("Product Type") or "") == "Planter"]
    planters.sort(key=lambda p: p["sort"])
    print(f"{len(planters)} planter pages to build")
    for p in planters:
        out = OUT_DIR / f"{slugify(p['title'])}-product-page.html"
        out.write_text(render(p, planters), encoding="utf-8")
        missing = [k for k, v in p["specs"]]
        print(f"- {p['title']}: {out.name} | photos: "
              f"{1 if p['primary'] else 0} primary + {len(p['gallery'])} gallery | "
              f"colors: {len(p.get('colors') or {})} | "
              f"spec rows: {len(p['specs'])} ({', '.join(k for k, _ in p['specs'])}) | "
              f"features: {len(p['features'])} | docs: {len(p['docs'])}")


if __name__ == "__main__":
    sys.exit(main())
