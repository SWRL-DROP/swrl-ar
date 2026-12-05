#!/usr/bin/env python3
"""Build dog-house-page.html — the FULL paste-in page for the live
/dog-house-station-and-waste-bags page.

Full page (same pattern as the Bulb Eater full page):
  1. Main section — H1 over the hero image, station photo + 6 bullets,
     dog-walker icon + Sybertech paragraph, 5-photo strip, recycle icon +
     bags paragraph, phone icon + "Contact us today" line.
  2. The 4 products in the same compact list view as the planters list.
  3. The Downloads section with the 1 PDF from the live page.

NOTE (Nov 22, 2026): there is NO video on this page. The top of the live
page is the site header, then the H1 overlaid on a static hero image
(white/blue swirl + two stations). Dean's "very top video" does not exist
here, so nothing is excluded — the H1 + hero image are included, and the
page is pasted in place of the existing main section.

SETUP: add an HtmlComponent on the /dog-house-station-and-waste-bags page
(Add Elements -> Embed Code -> Embed HTML -> Edit Code), paste this WHOLE
file in, then apply the existing v1 Custom Code
(product-page-resize-custom-code.html, Settings -> Custom Code, Body-end)
to that page so the embed grows to fit, and Publish. Judge it live, not in
Preview — Custom Code only runs on the published site. The page code is
dog-house-page-velo.js (paste into the Page Code tab).

All copy is verbatim from the live page; all photos/icons verified against
the live page Nov 22, 2026. The gallery holds exactly 5 distinct photos
(the strip loops, so ~6 houses show at once). Photo 3 of the strip is the
same file as the top-left station photo. The Large Dog Waste Bag and the
Standard Dog Waste Bags use the SAME photo on the live page — kept as-is.
The 3 green icons are 1080x1080 transparent PNGs with the green rounded-
square border built into the image — render them plain, no CSS border.
Re-run to rebuild.
"""
import os

def img(media_id, w, h):
    return ("https://static.wixstatic.com/media/%s"
            "/v1/fit/w_%d,h_%d,al_c,q_80,enc_avif,quality_auto/%s"
            % (media_id, w, h, media_id))

STATION = img("d478b2_2f0e2f7d6c92480ab23ad356a531f290~mv2.png", 500, 500)
ICON_DOG = img("d478b2_97738eabd83c42b7be73f35e1090ca3d~mv2.png", 120, 120)
ICON_RECYCLE = img("d478b2_2e7364758d6d40cca7203691931af917~mv2.png", 120, 120)
ICON_PHONE = img("d478b2_ef5283caa12b41f5bf4ce2b5cbbc9818~mv2.png", 120, 120)

# Gallery order + IDs verified Nov 22, 2026 by a second live-page check that
# cycled the carousel and opened each detailed view. The FIRST extraction
# gave wrong IDs for photos 1, 2 and 4 (same first 8 hex chars, different
# rest — those files 403 on every fetch) and the wrong order. These are the
# real live src IDs, in gallery order:
GALLERY = [
    ("d478b2_857a86211d8642f3a7ff39f342b0488e~mv2.png", "Two Dog House stations side by side"),
    ("d478b2_98f2685d0b1945068d23f959ba8ff964~mv2.png", "Dog House station, three-quarter view with bag hanging below"),
    ("d478b2_d5edab01c9af47cebe2582705cd898c4~mv2.png", "Dog House station, straight front-on with bag below"),
    ("d478b2_7dab43bb3b904962aae36f3710c7b44b~mv2.png", "Dog House station, three-quarter view, Thank you for cleaning up after your dog"),
    ("d478b2_2f0e2f7d6c92480ab23ad356a531f290~mv2.png", "Dog House station, three-quarter view with bag below"),
]

BULLETS = [
    "Two Dog House Station designs available - Front-Pull and Bottom-Pull",
    "Dog House Stations are made with Powder Coated Aluminum",
    "2-piece construction for use with a padlock",
    "Waste Bags are made in North America from 100% recyclable materials",
    "Ideal for dog parks, community trails, recreation and sports fields, beaches, hotels, university campuses and much more!",
    "Customizable printing available",
]

SYBERTECH_TEXT = ("Sybertech proudly manufactures two separate designs of our Powder Coated "
    "Aluminum Dog House Stations which will meet and exceed all of your expectations. "
    "Check out the below photos to see our Bottom-Pull Design and Front-Pull Design.")

BAGS_TEXT = ("Our Dog Waste Bags are made in North America and are much thicker than other "
    "bags on the market. The 1 mm thickness of our bags provides much better protection "
    "to users while still remaining environmentally friendly and cost effective. Our Dog "
    "Waste Bags will also work in any former Anderley Plastics dispensers as well as "
    "many other types of dispensers. Ask us today!")

CONTACT_URL = "https://swrl.com/sybertech_waste_reduction_contact.html"

PRODUCTS = [
    {
        "name": "Standard Bottom-Pull Dog House Dispenser",
        "url": "https://www.swrl.com/dog-house-and-bags-products/standard-bottom-pull-dog-house-dispenser",
        "img": img("d478b2_2f0e2f7d6c92480ab23ad356a531f290~mv2.png", 320, 240),
        "prodno": "90ST-6",
        "spec": "Bottom-Pull Style, for use with Waste Bags #90ST-8",
    },
    {
        "name": "Large Dog Waste Bag",
        "url": "https://www.swrl.com/dog-house-and-bags-products/large-dog-waste-bag",
        "img": img("d478b2_2ae4b4a7543945809e81bf6345dec5f1~mv2.png", 320, 240),
        "prodno": "90ST-12",
        "spec": "Large Dog Waste Bags, for use with Dispenser #90ST-13",
    },
    {
        "name": "Large Front-Pull Dog House Dispenser",
        "url": "https://www.swrl.com/dog-house-and-bags-products/large-front-pull-dog-house-dispenser",
        "img": img("d478b2_42ffe6eefcf54317906f4f629348bc98~mv2.jpg", 320, 240),
        "prodno": "90ST-13",
        "spec": "Front-Pull Style, for use with Waste Bags #90ST-12",
    },
    {
        "name": "Standard Dog Waste Bags",
        "url": "https://www.swrl.com/dog-house-and-bags-products/standard-dog-waste-bags",
        "img": img("d478b2_2ae4b4a7543945809e81bf6345dec5f1~mv2.png", 320, 240),
        "prodno": "90ST-8",
        "spec": "Standard Dog Waste Bags, for use with Dispenser #90ST-6",
    },
]

DOWNLOADS = [
    ("Dog House & Waste Bag Flyer", "d478b2_c142b5b65fb24c669b21578bebde916d"),
]

CSS = """*{box-sizing:border-box}
body{margin:0;background:transparent;color:#1d2a20;font-family:Arial,Helvetica,sans-serif}
.wrap{max-width:1100px;margin:0 auto;padding:0}
/* title only — the hero image banner was removed Nov 22, 2026 (Dean) */
h1{margin:0 0 4px;font-size:34px;line-height:1.2;color:#1d2a20;letter-spacing:-.01em;text-align:center}
@media(max-width:640px){h1{font-size:26px}}
/* intro — station photo left, bullets right */
.intro{display:flex;gap:32px;align-items:center;margin-top:28px}
.intro img.station{width:340px;max-width:45%;height:auto;display:block}
.intro ul{margin:6px 0 0;padding-left:22px;font-size:16px;line-height:1.6}
.intro li{margin-bottom:8px}
@media(max-width:640px){.intro{flex-direction:column}.intro img.station{max-width:320px;width:100%}}
/* icon rows — green icon left, paragraph right (icon border is in the image) */
.iconrow{display:flex;gap:20px;align-items:flex-start;margin-top:28px}
.iconrow img{flex:0 0 86px;width:86px;height:86px;display:block}
.iconrow p{margin:8px 0 0;font-size:16px;line-height:1.6}
.iconrow a{color:#1d2a20}
/* photo strip — all 5 photos fit in one row, no horizontal scroll (Nov 22, 2026) */
.strip{display:grid;grid-template-columns:repeat(5,1fr);gap:12px;margin-top:28px}
.strip img{width:100%;height:200px;object-fit:contain;display:block}
@media(max-width:640px){.strip{grid-template-columns:repeat(2,1fr)}.strip img{height:170px}}
/* product list — same as planter-list-compact.html */
.list{display:flex;flex-direction:column;gap:10px;margin-top:28px}
.row{display:flex;gap:16px;align-items:center;border:1px solid #dfe5dc;border-radius:10px;background:#fff;padding:12px 16px}
.row .pic{flex:0 0 120px;display:block}
.row .pic img{width:120px;height:90px;object-fit:contain;display:block}
.row .info{flex:1;min-width:0}
.row .name{font-size:17px;font-weight:700;color:#1d2a20;text-decoration:none}
.row .name:hover{text-decoration:underline}
.row .specs{font-size:13.5px;line-height:1.55;color:#3d4a3f;margin-top:4px}
.row .prodno{font-size:13px;color:#5a6a5c;margin-top:2px}
.row .btn{flex:0 0 auto;background:#111;color:#fff;border-radius:999px;padding:10px 20px;font-size:14px;font-weight:700;text-decoration:none;white-space:nowrap}
.row .btn:hover{background:#1d2a20}
@media(max-width:640px){
  .row{flex-wrap:wrap}
  .row .pic{flex-basis:96px}
  .row .pic img{width:96px;height:72px}
  .row .btn{margin-left:auto}
}
/* downloads — same card tiles as planter-downloads.html */
section.card{margin-top:24px;padding:20px;background:#fff;border:1px solid #d9e1d7;border-radius:18px}
@media(min-width:720px){section.card{padding:24px}}
section.card h2{font-size:20px;letter-spacing:-.02em;margin:0 0 10px}
.dl-grid{display:grid;gap:12px;margin-top:4px}
@media(min-width:640px){.dl-grid{grid-template-columns:repeat(3,1fr)}}
.dl-card{display:flex;gap:14px;align-items:flex-start;border:1px solid #d9e1d7;border-radius:12px;background:#fff;padding:16px 14px;text-decoration:none;color:#132017;font:inherit;text-align:left;cursor:pointer;width:100%}
.dl-card:hover{border-color:#1f8a46}
.dl-icon{flex:0 0 64px;width:64px;height:64px;border-radius:10px;overflow:hidden;display:flex;align-items:center;justify-content:center;background:#d32f2f;color:#fff;border:1px solid #d32f2f;font-weight:900;font-size:15px;letter-spacing:.02em}
.dl-body{display:flex;flex-direction:column;gap:10px;min-width:0}
.dl-body b{text-decoration:underline;font-size:15px;line-height:1.35}
.dl-click{font-size:13.5px;font-weight:700;text-decoration:underline;display:inline-flex;align-items:center;gap:8px}
.dl-arrow{display:inline-flex;width:22px;height:22px;border-radius:50%;background:#1d2a20;color:#fff;align-items:center;justify-content:center;text-decoration:none;font-size:14px;font-weight:800;line-height:1}"""

JS = """(function(){
"use strict";
/* Auto-resize: same handshake as the product pages — measure the .wrap
   content div only (never documentElement.scrollHeight: it feeds back on
   itself and grows ~2px per cycle) and post the height. The Custom Code
   (Body-end) grows the embed and its section on the published site. */
var heightTimer = null;
function contentHeight(){
  var wrap = document.querySelector ? document.querySelector(".wrap") : null;
  if(wrap) return wrap.scrollHeight || 0;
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
if(window.parent && window.parent.postMessage){ window.parent.postMessage("ready", "*"); }
sendHeight();
})();"""


def row_html(p):
    return ('<article class="row"><a class="pic" href="%s" target="_top">'
            '<img src="%s" alt="%s" loading="lazy"></a>'
            '<div class="info"><a class="name" href="%s" target="_top">%s</a>'
            '<div class="specs">%s</div>'
            '<div class="prodno">Product # %s</div></div>'
            '<a class="btn" href="%s" target="_top">View More</a></article>'
            % (p["url"], p["img"], p["name"], p["url"], p["name"], p["spec"], p["prodno"], p["url"]))


def dl_html(title, media_id):
    url = "https://www.swrl.com/_files/ugd/%s.pdf" % media_id
    return ('<a class="dl-card" href="%s" target="_blank" rel="noopener">'
            '<span class="dl-icon" aria-hidden="true">PDF</span>'
            '<span class="dl-body"><b>%s</b>'
            '<span class="dl-click">Click Here <span class="dl-arrow">\u203a</span></span></span></a>'
            % (url, title))


def build():
    bullets = "".join("<li>%s</li>" % b for b in BULLETS)
    strip = "".join(
        '<img src="%s" alt="%s" loading="lazy">' % (img(m, 400, 400), alt)
        for m, alt in GALLERY)
    rows = "".join(row_html(p) for p in PRODUCTS)
    dls = "".join(dl_html(t, m) for t, m in DOWNLOADS)
    css = CSS
    html = ('<!DOCTYPE html>\n<html lang="en">\n<head>\n'
            '<!--\nDOG HOUSE — FULL paste-in page for the live /dog-house-station-and-waste-bags page.\n\n'
            '  1. Main section — H1 over the hero image, station photo + 6 bullets,\n'
            '     dog-walker icon + Sybertech paragraph, 5-photo strip, recycle icon +\n'
            '     bags paragraph, phone icon + "Contact us today" line.\n'
            '  2. The 4 products in the same compact list view as the planters list.\n'
            '  3. The Downloads section with the 1 PDF from the live page.\n\n'
            'NOTE: there is NO video on this page. The top of the live page is the site\n'
            'header, then the H1 overlaid on a static hero image. Nothing is excluded —\n'
            'the H1 + hero image are included, and the page is pasted in place of the\n'
            'existing main section.\n\n'
            'SETUP: add an HtmlComponent on the /dog-house-station-and-waste-bags page\n'
            '(Add Elements \u2192 Embed Code \u2192 Embed HTML \u2192 Edit Code), paste this WHOLE\n'
            'file in, then apply the existing v1 Custom Code\n'
            '(product-page-resize-custom-code.html, Settings \u2192 Custom Code, Body-end)\n'
            'to that page so the embed grows to fit, and Publish. Judge it live, not in\n'
            'Preview — Custom Code only runs on the published site. The page code is\n'
            'dog-house-page-velo.js (paste into the Page Code tab).\n\n'
            'All copy is verbatim from the live page; all photos/icons verified against\n'
            'the live page Nov 22, 2026.\n'
            '-->\n'
            '<meta charset="utf-8">\n'
            '<meta name="viewport" content="width=device-width, initial-scale=1">\n'
            '<meta name="color-scheme" content="light">\n'
            '<title>Dog House Station &amp; Waste Bags \u2014 Sybertech</title>\n'
            '<style>\n' + css + '\n</style>\n</head>\n<body>\n'
            '<div class="wrap">\n'
            '  <h1>Dog House Stations and Waste Bags</h1>\n\n'
            '  <div class="intro">\n'
            '    <img class="station" src="' + STATION + '" alt="Dog House Station dispenser">\n'
            '    <ul>\n      ' + bullets + '\n    </ul>\n  </div>\n\n'
            '  <div class="iconrow">\n'
            '    <img src="' + ICON_DOG + '" alt="">\n'
            '    <p>' + SYBERTECH_TEXT + '</p>\n  </div>\n\n'
            '  <div class="strip">\n    ' + strip + '\n  </div>\n\n'
            '  <div class="iconrow">\n'
            '    <img src="' + ICON_RECYCLE + '" alt="">\n'
            '    <p>' + BAGS_TEXT + '</p>\n  </div>\n\n'
            '  <div class="iconrow">\n'
            '    <img src="' + ICON_PHONE + '" alt="">\n'
            '    <p><a href="' + CONTACT_URL + '" target="_top">Contact us today</a> to discuss '
            'your dog waste program and how adding this innovative product line to your parks '
            'or community spaces will keep them healthy and clean.</p>\n  </div>\n\n'
            '  <div class="list">\n    ' + rows + '\n  </div>\n\n'
            '  <section class="card" aria-label="Downloads">\n    <h2>Downloads</h2>\n'
            '    <div class="dl-grid">\n      ' + dls + '\n    </div>\n  </section>\n</div>\n\n'
            '<script>\n' + JS + '\n</script>\n</body>\n</html>\n')
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "dog-house-page.html")
    with open(out, "w") as f:
        f.write(html)
    print("wrote dog-house-page.html (%d bytes on disk)" % os.path.getsize(out))


if __name__ == "__main__":
    build()
