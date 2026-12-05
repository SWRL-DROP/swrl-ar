#!/usr/bin/env python3
"""Build Wix paste-in product pages for the in-ground trash cans from the
Products.csv CMS export.

Reads ~/workspace/user/files/Products.csv (Product Type == 'Trash Container'
rows) and writes one self-contained HTML file per product into this folder,
mirroring the planter pages (build_product_pages.py).

Data rules (same as planters unless noted):
- Primary image = the "Image" column. Gallery thumbs = the "Media Gallery"
  JSON, minus videos, .heic files, and duplicates of the primary image.
  wix:image:// URIs are converted to static.wixstatic.com URLs, always with
  the /v1/fit/ transform (never /v1/fill/ - it crops).
- Spec table rows are parsed from the "Description" bullets, with Short
  Description fallbacks. A row is left out when its value is not found -
  never guessed.
- Pitch = the "Short Description" <p> lines joined with " · ".
- H1 = the Title as-is (whitespace-stripped), no suffix - trash titles
  already name the product type.
- No estimator callout, no footer paragraph, no Contact Us section, no
  bottom quote band (same removals as planters). Downloads: the 3 cards
  from the live product pages (PowerPoint, Installation, Color Options) -
  same files for all 9 products; the CSV carries no docs for these, so the
  links are hardcoded from the live page (see TRASH_DOCS).
- Related products: 3 cards, nearest by Sort Order within the 7.
- Skirting pages (Plastic Molded / Steel) have an empty Description, so
  they are thin by design: gallery + pitch + Product # + related +
  downloads. Features / Why it works / Where it works are omitted there -
  the can benefits do not apply to a skirt.
- URL column is "In Ground Trash Products (Title)" (NOT the planter URL
  column). The steel-skirting value carries a long run of trailing dashes
  and IS the live URL - the value is used verbatim (whitespace stripped
  only, dashes never stripped).

Re-run after any CSV change: python3 build_trash_pages.py
"""
import csv
import html
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from build_product_pages import (  # noqa: E402
    PAGE_TEMPLATE, clean_text, esc, parse_bullets, sized_url, slugify,
    wix_image_url,
)

CSV_PATH = Path.home() / "workspace/user/files/Products.csv"
OUT_DIR = Path(__file__).resolve().parent
SITE = "https://www.swrl.com"
URL_COL = "In Ground Trash Products (Title)"


def extract_css():
    """Shared CSS, taken from the planter PAGE_TEMPLATE (one source of truth).
    The rules are shared unchanged (the calculator-callout, tape and
    download rules are unused on trash pages but harmless). Only the
    planter-specific prose comments are stripped, so the trash files carry
    no planter wording."""
    m = re.search(r"<style>(.*?)</style>", PAGE_TEMPLATE, re.S)
    css = m.group(1).strip()
    css = css.replace(
        ' /* keep "Self-Watering Planter" on one line - never split after "Self-" */', "")
    # The planter H1 span is green; the trash H1 second line stays black,
    # only the nowrap matters (it keeps "In-Ground Trash Can" on one line).
    css = css.replace("h1 span{color:var(--green-bright);white-space:nowrap}",
                      "h1 span{white-space:nowrap}")
    css = css.replace("/* calculator callout */\n", "")
    css = css.replace(
        "/* Idea 3 (white instead of yellow): deep-green card, white button, white tape ticks */\n",
        "")
    return css


TRASH_BENEFITS = [
    "Large capacity means far fewer collections",
    "Self-closing sealed lid keeps waste contained between collections",
    "Lockable against vandalism",
    "One-piece roto-moulded polyethylene — no leaks, no rust",
    "Sunk design with ADA-compliant lid height for all users",
]

TRASH_APPLICATIONS = [
    "Parks and trails",
    "Streetscapes and downtowns",
    "Campgrounds and beaches",
    "Golf courses",
    "Municipal facilities",
    "Schools and universities",
]

# Accessories (added Nov 28, 2026, Dean: Product Type "Trash Container").
# They are not cans, so the can benefits/applications and the container
# pitch do not apply — they get thin pages like the skirting (pitch +
# specs + downloads + related, no Why-it-works / Where-it-works).
TRASH_ACCESSORIES = {'Replacement Bags', 'Lifting Platform Assembly'}
ACCESSORY_PITCH = {
    'Replacement Bags':
        'Single-use thick plastic bags in a lifting harness, black for trash '
        'or clear for recycling.',
    'Lifting Platform Assembly':
        'Lifting platform and straps for crane-removing a full bag from an '
        'in-ground container.',
}

# Downloads — the 3 cards on the live product pages, same files for all 9
# products (the ugd IDs match on the 1000 and 3000 pages, checked Nov 14,
# 2026). Taken from the live page, NOT the CMS: the CSV carries no
# Document / Multi Document for these 7. Order is the live page order:
# PowerPoint, Installation, Color Options.
TRASH_DOCS = [
    ("In-Ground Trash Cans PowerPoint Presentation",
     "https://www.swrl.com/_files/ugd/24bf3b_7dd6adaefe1345ca81b68b95e43c82cf.pdf",
     "pdf"),
    ("In-Ground Trash Cans Installation Instructions",
     "https://www.swrl.com/_files/ugd/d478b2_0dd85217bc054b638da32e2509d5cff6.pdf",
     "pdf"),
    ("In-Ground Trash Cans Color Options",
     "https://static.wixstatic.com/media/59ae597a76768a3f214a93e353f74e59.jpg",
     "image"),
]
# The "Color Chart" lightbox the color card opens (site-wide, the same
# lightbox the planter pages use). The fan photo above is only the card
# icon; the chart image is what opens when the lightbox is unavailable.
COLOR_CHART_URL = ("https://static.wixstatic.com/media/"
                   "d478b2_b16f38db7ff94c06aefb51091519cc79~mv2.png")


def trash_download_cards(color_as_button=False):
    """The 3 download cards, same on every trash product page. The color
    card is a <button> when color_as_button (dynamic shell: it asks the page
    code to open the 'Color Chart' lightbox); otherwise a plain link to the
    chart image (static pages)."""
    out = []
    for title, url, kind in TRASH_DOCS:
        if kind == "image":
            icon = (f'<span class="dl-icon"><img src="{esc(url)}" alt="Color chart" '
                    f'loading="lazy"></span>')
        else:
            icon = '<span class="dl-icon dl-pdf" aria-hidden="true">PDF</span>'
        body = (f'<span class="dl-body"><b>{esc(title)}</b>'
                f'<span class="dl-click">Click Here <span class="dl-arrow">›</span></span></span>')
        if kind == "image" and color_as_button:
            out.append(f'<button type="button" class="dl-card dl-color" data-img="{esc(COLOR_CHART_URL)}">'
                       f'{icon}{body}</button>')
        elif kind == "image":
            out.append(f'<a class="dl-card" href="{esc(COLOR_CHART_URL)}" target="_blank" rel="noopener">'
                       f'{icon}{body}</a>')
        else:
            out.append(f'<a class="dl-card" href="{esc(url)}" target="_blank" rel="noopener">'
                       f'{icon}{body}</a>')
    return "".join(out)


def short_desc_lines(short_html):
    """The <p> lines of the Short Description, cleaned, empties dropped."""
    parts = re.findall(r"<p[^>]*>(.*?)</p>", short_html or "", re.S)
    lines = [clean_text(p) for p in parts]
    lines = [ln for ln in lines if ln]
    if not lines:
        t = clean_text(short_html)
        lines = [t] if t else []
    return lines


def product_no(row):
    """'Product# 1000-SC / 1000-SF' / 'Product # Mill 500 - SC / ...' -> the #."""
    return re.sub(r"^Product\s*#\s*:?\s*", "", (row.get("Product #") or "").strip())


def parse_trash_specs(row, bullets):
    """Ordered (label, value) spec rows from Description bullets. Missing
    values are omitted - never guessed."""
    blob = "\n".join(bullets)
    rows = []

    def add(label, value):
        if value:
            rows.append((label, value))

    # Capacity --------------------------------------------------------------
    m = re.search(r"([\d.]+)\s*gallon capacity", blob, re.I)
    if m:
        add("Capacity", f"{m.group(1)} gal")
    elif re.search(r"Large capacity", blob, re.I):
        add("Capacity", "Large capacity")

    # Dimensions ------------------------------------------------------------
    m = re.search(r"([\d.]+)\s*feet tall and ([\d.]+)\s*inch diameter", blob, re.I)
    if m:
        add("Dimensions", f'{m.group(1)} ft tall × {m.group(2)}" dia.')
    else:
        m = re.search(r"([\d.]+)\s*inches tall and ([\d.]+)\s*inch diameter", blob, re.I)
        if m:
            add("Dimensions", f'{m.group(1)}" tall × {m.group(2)}" dia.')

    # Buried depth ----------------------------------------------------------
    m = re.search(r"Sunk into the ground\s*([\d.]+)\s*(feet|foot|inches|inch)", blob, re.I)
    if m:
        n, unit = m.group(1), m.group(2).lower()
        add("Buried depth", f"{n} ft" if unit in ("feet", "foot") else f'{n}"')

    # Construction ----------------------------------------------------------
    for b in bullets:
        if "One-piece polyethylene container" in b:
            if "roto-molding" in b:
                add("Construction", b)  # 3000/4000: full roto-mould detail
            else:
                add("Construction", "One-piece polyethylene container — no leach in or out")
            break

    # Lid -------------------------------------------------------------------
    if re.search(r"Self-closing counterweighted lid", blob, re.I):
        add("Lid", "Self-closing counterweighted lid with seal — ADA compliant")

    # Locking system --------------------------------------------------------
    for b in bullets:
        if "locking system" in b.lower():
            add("Locking system", b)
            break

    # Waste bag / Replacement bag size --------------------------------------
    m = re.search(r"Uses\s*([\d.]+)\s*foot waste bag", blob, re.I)
    if m:
        add("Waste bag",
            f"{m.group(1)} ft waste bag — 1 use only "
            "(available in black for trash & clear for recycling)")
    else:
        for b in bullets:
            if "Can use standard bag" in b:
                add("Waste bag", b)
                break
        m2 = re.search(r"Replacement bag size:\s*(.+)", blob)
        if m2:
            add("Replacement bag size", m2.group(1).strip())

    # Product # -------------------------------------------------------------
    add("Product #", product_no(row) or None)

    return rows


def trash_card_line(bullets, pitch_lines):
    """Short line under a related-product card: the capacity bullet when
    there is one, else the second Short Description line (skirting)."""
    for b in bullets:
        if re.search(r"gallon capacity", b, re.I) or b.strip().lower() == "large capacity":
            return b
    if len(pitch_lines) > 1:
        return pitch_lines[1]
    return pitch_lines[0] if pitch_lines else ""


def build_trash_product(row):
    title = (row.get("Title") or "").strip()
    bullets = parse_bullets(row.get("Description") or "")
    pitch_lines = short_desc_lines(row.get("Short Description") or "")

    primary_url, primary_id = wix_image_url(row.get("Image") or "")
    primary_name = ""
    if row.get("Image"):
        primary_name = row["Image"].split("/")[-1].split("#")[0]

    gallery = []
    seen_ids = {primary_id} if primary_id else set()
    try:
        gal = json.loads(row.get("Media Gallery") or "[]")
    except json.JSONDecodeError:
        gal = []
    for item in gal:
        if not isinstance(item, dict) or item.get("type") != "image":
            continue  # skips any wix:video item
        url, mid = wix_image_url(item.get("src") or "")
        if not url or mid in seen_ids:
            continue
        seen_ids.add(mid)
        filename = (item.get("src") or "").split("/")[-1].split("#")[0]
        gallery.append({
            "thumb": sized_url(url, filename, 160, 120),
            "full": sized_url(url, filename, 1200, 900),
            "alt": (item.get("title") or title).strip() or title,
        })
    primary = None
    if primary_url:
        primary = {
            "thumb": sized_url(primary_url, primary_name, 160, 120),
            "full": sized_url(primary_url, primary_name, 1200, 900),
            "alt": f"{title} — Sybertech in-ground trash container",
        }

    pitch = " · ".join(pitch_lines)
    if not pitch:
        if title in TRASH_ACCESSORIES:
            pitch = ACCESSORY_PITCH[title]
        else:
            pitch = ("Skirting for the in-ground trash and recycling system."
                     if "skirting" in title.lower() else
                     "A large-capacity in-ground container that cuts collections "
                     "and reduces surface litter.")

    return {
        "title": title,
        "group": "trash",
        "sort": int(row.get("Sort Order") or 999),
        "url": SITE + (row.get(URL_COL) or "").strip(),
        "product_no": product_no(row),
        "primary": primary,
        "gallery": gallery,
        "pitch": pitch,
        "specs": parse_trash_specs(row, bullets),
        "features": bullets,
        # Accessories: the card line is the curated one-liner, not a line
        # pulled from the Short Description — the CMS Short Description
        # for Bags is now a full size/product-number block, and Platform's
        # is empty, so the generic rule would give "Bag Size: ..." for
        # Bags and a blank line for Platform. (Dec 1, 2026 CMS export.)
        "card_line": (ACCESSORY_PITCH[title] if title in TRASH_ACCESSORIES
                      else trash_card_line(bullets, pitch_lines)),
        "is_skirting": "skirting" in title.lower(),
        "is_accessory": title in TRASH_ACCESSORIES,
    }


def related_for_trash(product, all_products):
    same = [p for p in all_products if p is not product]
    same.sort(key=lambda p: (abs(p["sort"] - product["sort"]), p["sort"]))
    return same[:3]


def prod_switch_options(product, all_products):
    """<option> list for the top-right product selector: all 9 trash
    products in CMS sort order, the current product selected, values are
    the live product-page URLs (same as the related cards)."""
    opts = []
    for p in sorted(all_products, key=lambda x: x["sort"]):
        sel = " selected" if p["title"] == product["title"] else ""
        opts.append(f'<option value="{esc(p["url"])}"{sel}>{esc(p["title"])}</option>')
    return "".join(opts)


TRASH_TEMPLATE = """<!doctype html>
<!-- TRASH PRODUCT PAGE — {title} — Sybertech Trash & Recycling
Built from Products.csv (CMS export) with build_trash_pages.py — to update
a value, change it in the CMS, re-export the CSV, and re-run the script.
Paste the whole file into Wix (Add Elements > Embed Code > Embed HTML).
IMAGES: primary image is the CMS "Image" column; thumbnails are the CMS
"Media Gallery" (videos and .heic files excluded). Click a thumbnail to switch
the main photo. Image URLs use the Wix /v1/fit/ transform (never /v1/fill/).
-->
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<meta name="color-scheme" content="light" />
<link rel="icon" href="data:," />
<title>{title} — Sybertech</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800;900&family=IBM+Plex+Mono:wght@500;600&display=swap" rel="stylesheet">
<style>
__CSS__
</style>
</head>
<body>
<div class="wrap">
  <div class="eyebrow">Sybertech · Trash &amp; Recycling</div>
  <h1>{h1}</h1>
  <p class="pitch">{pitch}</p>
  {prodno_html}
  <div class="top-actions"><a class="btn btn-primary top-quote" href="https://www.swrl.com/request-quote" target="_top">✉ Request a Quote</a><div class="prod-switch"><label for="prodSelect">Product</label><select id="prodSelect" aria-label="Choose a product">{prod_switch_options}</select></div></div>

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

  {specs_section}

  {features_section}

  {benefits_section}

  {apps_section}

  <section class="card" aria-label="Related products">
    <h2>Related products</h2>
    <div class="related-grid">
      {related_html}
    </div>
  </section>

  <section class="card" aria-label="Downloads">
    <h2>Downloads</h2>
    <div class="dl-grid">
      {downloads_html}
    </div>
  </section>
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

TRASH_TEMPLATE = TRASH_TEMPLATE.replace("__CSS__", extract_css())


def format_h1(title):
    """'3000 Model - In-Ground Trash Can' -> '3000 Model<br><span>In-Ground Trash Can</span>'.
    The dash after the model goes, and the second half sits on its own line
    below the model and stays on one line (h1 span is nowrap in the CSS)."""
    title = (title or "").strip()
    if " - " in title:
        a, b = title.split(" - ", 1)
        return f"{esc(a)}<br><span>{esc(b)}</span>"
    return esc(title)


def render_trash(product, all_products):
    p = product
    h1 = format_h1(p["title"])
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

    # Specifications section is omitted entirely when the CMS has no spec
    # values beyond the Product # (which already shows at the top of the
    # page) — the two skirting products have only the Product # row, so
    # their section stays hidden instead of rendering an empty table.
    specs_section = ""
    if any(k != "Product #" for k, _ in p["specs"]):
        spec_rows = "".join(
            f"<tr><td>{esc(k)}</td><td>{esc(v)}</td></tr>" for k, v in p["specs"])
        specs_section = ('<section class="card" aria-label="Specifications">'
                         '<h2>Specifications</h2>'
                         '<table class="spec-table">'
                         '<thead><tr><th>Spec</th><th>Value</th></tr></thead>'
                         '<tbody>' + spec_rows + '</tbody></table></section>')

    features_section = ""
    if p["features"]:
        features_html = "".join(f"<li>{esc(f)}</li>" for f in p["features"])
        features_section = ('<section class="card" aria-label="Features">'
                            '<h2>Features</h2><ul class="tight">'
                            + features_html + '</ul></section>')

    benefits_section = ""
    apps_section = ""
    if not p["is_skirting"] and not p["is_accessory"]:
        benefits_html = "".join(f"<li>{esc(b)}</li>" for b in TRASH_BENEFITS)
        benefits_section = ('<section class="card" aria-label="Key benefits">'
                            '<h2>Why it works</h2><ul class="tight">'
                            + benefits_html + '</ul></section>')
        apps_html = "".join(f'<span class="chip">{esc(a)}</span>' for a in TRASH_APPLICATIONS)
        apps_section = ('<section class="card" aria-label="Applications">'
                        '<h2>Where it works</h2><div class="chips">'
                        + apps_html + '</div></section>')

    related = []
    for r in related_for_trash(p, all_products):
        img = ""
        if r["primary"]:
            img = (f'<div class="pic"><img src="{esc(r["primary"]["thumb"])}" '
                   f'alt="{esc(r["title"])}" loading="lazy"></div>')
        else:
            img = '<div class="pic"></div>'
        related.append(
            f'<a class="rel-card" href="{esc(r["url"])}" target="_top">{img}'
            f'<div class="body"><b>{esc(r["title"])}</b>'
            f'<span>{esc(r["card_line"])}</span></div></a>')
    related_html = "".join(related)

    # Plain .replace() (not .format()) so the CSS braces in the template
    # don't need escaping.
    out = TRASH_TEMPLATE
    for key, val in {
        "{title}": esc(p["title"]),
        "{h1}": h1,
        "{prod_switch_options}": prod_switch_options(p, all_products),
        "{pitch}": esc(p["pitch"]),
        "{prodno_html}": prodno,
        "{main_full}": esc(main_full),
        "{main_alt}": esc(main_alt),
        "{thumbs_html}": "".join(thumbs),
        "{specs_section}": specs_section,
        "{features_section}": features_section,
        "{benefits_section}": benefits_section,
        "{apps_section}": apps_section,
        "{related_html}": related_html,
        "{downloads_html}": trash_download_cards(),
    }.items():
        out = out.replace(key, val)
    return out


def main():
    with open(CSV_PATH, encoding="utf-8-sig", newline="") as f:
        rows = list(csv.DictReader(f))
    trash = [build_trash_product(r) for r in rows
             if (r.get("Product Type") or "") == "Trash Container"]
    trash.sort(key=lambda p: p["sort"])
    print(f"{len(trash)} trash pages to build")
    for p in trash:
        out = OUT_DIR / f"{slugify(p['title'])}-product-page.html"
        out.write_text(render_trash(p, trash), encoding="utf-8")
        print(f"- {p['title']}: {out.name} | photos: "
              f"{1 if p['primary'] else 0} primary + {len(p['gallery'])} gallery | "
              f"spec rows: {len(p['specs'])} ({', '.join(k for k, _ in p['specs'])}) | "
              f"features: {len(p['features'])} | skirting: {p['is_skirting']} | "
              f"url: {p['url']}")


if __name__ == "__main__":
    sys.exit(main())
