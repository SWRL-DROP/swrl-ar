#!/usr/bin/env python3
"""Build bulb-eater-page.html — the FULL Bulb Eater page as a paste-in file.

The whole page in the site's formatting (same as the planters/trash pages):
  1. Main section — intro heading + paragraphs, the YouTube video, the
     6 benefit rows with their icons, and the 3 product photos.
  2. The 2 products (Bulb Eater 3 + Bulb Eater 3L) in the same compact list
     view as the planters list (planter-list-compact.html).
  3. The Downloads section with all 9 PDF links from the live page.

SETUP: add an HtmlComponent on the /bulb-eater page (Add Elements -> Embed
Code -> Embed HTML -> Edit Code), paste this WHOLE file in, then apply the
existing v1 Custom Code (product-page-resize-custom-code.html, Settings ->
Custom Code, Body-end) to that page so the embed grows to fit, and Publish.
Judge it live, not in Preview — Custom Code only runs on the published site.
The page code is bulb-eater-page-velo.js (paste into the Page Code tab).

All copy is verbatim from the live page. Video, icons, photos and download
URLs verified against the live page Nov 22, 2026.
- Video: YouTube FODgCZ_jS88 (Dean confirmed the link).
- BE3L card image corrected Nov 22: d478b2_2a8c71c6... ("3 - be 3l hi res
  copy with chute.png") — the earlier "1902_np_25 (2).jpg" read was wrong.
Re-run to rebuild.
"""
import os

def img(media_id, filename, w=320, h=240):
    return ("https://static.wixstatic.com/media/%s"
            "/v1/fit/w_%d,h_%d,al_c,q_80,enc_avif,quality_auto/%s"
            % (media_id, w, h, filename))

# --- main section assets ---
VIDEO_ID = "FODgCZ_jS88"

BENEFITS_TOP = [
    ("d478b2_f62354ebad524e3ebec71e1503a68f76~mv2.png", "Compliant%20Bullet.png",
     "In addition to providing OSHA and ACGIH compliance, the Bulb Eater 3 frees up valuable storage space normally filled with boxes of spent intact lamps, reduces handling and related labor costs, and typically cuts recycling costs by 50% or more."),
    ("d478b2_e6915e26b66e4c48ab4d3d75ff18622a~mv2.png", "Reduce%20Space%20Bullet.png",
     "Eliminate storage hassles - Reduce your needed storage space for lamps by crushing over 1350 T8 4' lamps per 45-gallon drum (The Bulb Eater&reg; crushes all length lamps, see picture to better visualize size reduction)."),
    ("d478b2_3908382f47824a819af817385e7912b9~mv2.png", "ROI%20Bullet(1).png",
     "Reduce handling - Handle your spent bulbs once. Simply roll your Bulb Eater&reg; lamp crushing system on a 45-gallon drumdollie (sold separately) to the work area or into a storage area. Save roughly 20 hours of labor per 1000 lamps by crushing rather than boxing the lamps!"),
]

PHOTOS = [
    ("d478b2_cba7b551c61a4fcf95900e4d27ac44f1~mv2.png", "Bulb Eater 3L"),
    ("d478b2_2a8c71c6e95d43d98144deb24e909956~mv2.png", "Bulb Eater 3L with hopper"),
    ("d478b2_8febf45afda34b9f8962f961fcab191d~mv2.png", "Bulb Eater 3"),
]

BENEFITS_BOTTOM = [
    ("d478b2_b7e2ad6235e543d69d2e09ea086f967a~mv2.png", "Safe%20Work%20Bullet.png",
     "Safer work environment - EPA studies show an estimated 2-3% accidental breakage rate while boxing lamps prior to pick-up. The 0.001% emission rate from the Bulb Eater&reg; lamp crushing system provides for less mercury vapor emission. Your workers are not only safer, but your liability is reduced."),
    ("d478b2_cb34ebb318824571a6f361d2e54e83d0~mv2.png", "Cut%20Costs%20Bullet.png",
     "Cut costs - By pre-crushing the lamps, facilities are able to save money on their lamp recycling costs. Savings are typically anywhere from a dime to $1 per lamp!"),
    ("d478b2_fc04300d57e847a7ba9adf93b3ed44a8~mv2.png", "Emission%20Bullet.png",
     "Our most recent emission study showed non-detectable levels of mercury vapor emissions even after crushing 1500 lamps!"),
]

# --- product list ---
BE3_IMG = img("d478b2_8febf45afda34b9f8962f961fcab191d~mv2.png",
              "1%20-%20BE3%20with%20Chute%20high%20res.png")
BE3L_IMG = img("d478b2_2a8c71c6e95d43d98144deb24e909956~mv2.png",
               "3%20-%20be%203l%20hi%20res%20copy%20with%20chute.png")

PRODUCTS = [
    {
        "name": "Bulb Eater&reg; 3",
        "url": "https://www.swrl.com/bulb-eater-products/bulb-eater%C2%AE-3",
        "img": BE3_IMG,
        "prodno": "BE3",
        "feats": [
            "New 5-Stage Filter System",
            "Cyclone separator filters most of the particles back into the drum.",
            "Upgraded cartridge filter catches any fine particles (1st stage).",
            "Dual-action, replaceable HEPA filter removes particulates (3rd &amp; 5th stage).",
            "4th stage Activated Carbon filter captures and neutralizes mercury vapors released during the controlled crushing of lamps.",
        ],
    },
    {
        "name": "Bulb Eater&reg; 3L",
        "url": "https://www.swrl.com/bulb-eater-products/bulb-eater%C2%AE-3l",
        "img": BE3L_IMG,
        "prodno": "BE3L",
        "feats": [
            "New 4-Stage Filter System",
            "Upgraded cartridge filter catches any fine particles (1st stage).",
            "Dual-action, replaceable HEPA filter removes particulates (2nd &amp; 4th stage).",
            "3rd stage Activated Carbon filter captures and neutralizes mercury vapors released during the controlled crushing of lamps.",
        ],
    },
]

DOWNLOADS = [
    ("Bulb Eater 3L - Flyer", "d478b2_8c53979f95b64660a93633f918df64e9"),
    ("Bulb Eater Information (French)", "d478b2_ac28a56bf7414f1ab8605d6522e4d656"),
    ("Bulb Eater 3 Information", "d478b2_673434e43c21430f816c8c21fb95837c"),
    ("Bulb Eater CFL Premium Manual", "d478b2_64da65b918ad44cab24952b104839d79"),
    ("Bulb Eater CFL Premium Brochure", "d478b2_8978bd8bdfde4af38dcd54267c5ce036"),
    ("Bulb Eater VRSU Premium Product Manual", "d478b2_391cb34ce4c04fd0ac3dc96330364be0"),
    ("Bulb Eater VRSU Premium Specifications", "d478b2_9cc423573fc54693ad4119b988c4f4f4"),
    ("Air Cycle Bulb Eater 3 BV Emissions Report", "d478b2_015c62cc03e14d4499249c81494bf867"),
    ("Bulb Eater Information", "d478b2_2aa9387f376946da96a616a795fadcd4"),
]

CSS = """*{box-sizing:border-box}
body{margin:0;background:transparent;color:#1d2a20;font-family:Arial,Helvetica,sans-serif}
.wrap{max-width:1100px;margin:0 auto;padding:0}
/* main section */
.intro{text-align:center;max-width:900px;margin:0 auto}
.intro h1{font-size:26px;line-height:1.3;margin:0 0 14px;color:#1d2a20}
.intro p{font-size:15px;line-height:1.6;color:#3d4a3f;margin:0 0 12px}
.video{max-width:760px;margin:18px auto 24px}
.video .frame{position:relative;width:100%;padding-bottom:56.25%;height:0;overflow:hidden;border-radius:10px}
.video iframe{position:absolute;top:0;left:0;width:100%;height:100%;border:0}
/* benefit rows */
.benefits{display:flex;flex-direction:column;gap:18px;max-width:900px;margin:0 auto}
.benefit{display:flex;gap:18px;align-items:flex-start}
.benefit img{flex:0 0 72px;width:72px;height:72px;object-fit:contain;display:block}
.benefit p{flex:1;margin:0;font-size:15px;line-height:1.6;color:#3d4a3f}
/* photo row */
.photos{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;max-width:900px;margin:24px auto}
.photos img{width:100%;height:220px;object-fit:contain;display:block}
@media(max-width:640px){
  .photos{grid-template-columns:1fr}
  .photos img{height:auto}
  .benefit img{flex-basis:56px;width:56px;height:56px}
  .intro h1{font-size:22px}
}
/* product list — same as planter-list-compact.html */
.list{display:flex;flex-direction:column;gap:10px;margin-top:28px}
.row{display:flex;gap:16px;align-items:center;border:1px solid #dfe5dc;border-radius:10px;background:#fff;padding:12px 16px}
.row .pic{flex:0 0 120px;display:block}
.row .pic img{width:120px;height:90px;object-fit:contain;display:block}
.row .info{flex:1;min-width:0}
.row .name{font-size:17px;font-weight:700;color:#1d2a20;text-decoration:none}
.row .name:hover{text-decoration:underline}
.row .feats{margin:4px 0 0;padding-left:18px;font-size:13.5px;line-height:1.55;color:#3d4a3f}
.row .feats li{margin:0}
.row .prodno{font-size:13px;color:#5a6a5c;margin-top:4px}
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


def benefit_html(media_id, filename, text):
    url = img(media_id, filename, 120, 120)
    return ('<div class="benefit"><img src="%s" alt="" loading="lazy">'
            '<p>%s</p></div>' % (url, text))


def photo_html(media_id, alt):
    url = img(media_id, media_id, 600, 400)
    return '<img src="%s" alt="%s" loading="lazy">' % (url, alt)


def row_html(p):
    feats = "".join("<li>%s</li>" % f for f in p["feats"])
    return ('<article class="row"><a class="pic" href="%s" target="_top">'
            '<img src="%s" alt="%s" loading="lazy"></a>'
            '<div class="info"><a class="name" href="%s" target="_top">%s</a>'
            '<ul class="feats">%s</ul>'
            '<div class="prodno">Product # %s</div></div>'
            '<a class="btn" href="%s" target="_top">View More</a></article>'
            % (p["url"], p["img"], p["name"], p["url"], p["name"], feats, p["prodno"], p["url"]))


def dl_html(title, media_id):
    url = "https://www.swrl.com/_files/ugd/%s.pdf" % media_id
    return ('<a class="dl-card" href="%s" target="_blank" rel="noopener">'
            '<span class="dl-icon" aria-hidden="true">PDF</span>'
            '<span class="dl-body"><b>%s</b>'
            '<span class="dl-click">Click Here <span class="dl-arrow">\u203a</span></span></span></a>'
            % (url, title))


def build():
    benefits_top = "".join(benefit_html(m, f, t) for m, f, t in BENEFITS_TOP)
    photos = "".join(photo_html(m, a) for m, a in PHOTOS)
    benefits_bottom = "".join(benefit_html(m, f, t) for m, f, t in BENEFITS_BOTTOM)
    rows = "".join(row_html(p) for p in PRODUCTS)
    dls = "".join(dl_html(t, m) for t, m in DOWNLOADS)
    html = ('<!DOCTYPE html>\n<html lang="en">\n<head>\n'
            '<!--\nBULB EATER — the FULL page as a paste-in file, in the site\'s formatting.\n'
            'Main section (intro + video + benefits + photos), the 2 products in the\n'
            'compact list view, and the Downloads section with all 9 PDFs.\n\n'
            'SETUP: add an HtmlComponent on the /bulb-eater page (Add Elements \u2192\n'
            'Embed Code \u2192 Embed HTML \u2192 Edit Code), paste this WHOLE file in, then\n'
            'apply the existing v1 Custom Code (product-page-resize-custom-code.html,\n'
            'Settings \u2192 Custom Code, Body-end) to that page so the embed grows to\n'
            'fit, and Publish. Judge it live, not in Preview — Custom Code only runs\n'
            'on the published site. The page code is bulb-eater-page-velo.js (paste\n'
            'into the Page Code tab).\n\n'
            'All copy is verbatim from the live page. Video, icons, photos and\n'
            'download URLs verified against the live page Nov 22, 2026.\n'
            '-->\n'
            '<meta charset="utf-8">\n'
            '<meta name="viewport" content="width=device-width, initial-scale=1">\n'
            '<meta name="color-scheme" content="light">\n'
            '<title>Bulb Eater \u2014 Sybertech</title>\n'
            '<style>\n' + CSS + '\n</style>\n</head>\n<body>\n'
            '<div class="wrap">\n'
            '  <section class="intro">\n'
            '    <h1>Introducing the Bulb Eater&reg; 3 &amp; the Bulb Eater&reg; 3L with Intelli Technology</h1>\n'
            '    <p>The Bulb Eater 3 system not only crushes spent fluorescent lamps of any length, u-tubes, and CFL\'s into 100% recyclable material, but it also captures over 99.99% of the vapors released! The system, which is mounted to a 55-gallon drum, can hold up to 1350 4\' fluorescent lamps.</p>\n'
            '    <p>A five-stage filtering process removes hazardous particulates and vapors. A recent study showed non-detectable levels of emitted mercury vapor even after crushing 1700 lamps. A digital control panel gives the operator added security by monitoring various aspects of the machine to better ensure operator safety.</p>\n'
            '  </section>\n'
            '  <div class="video"><div class="frame">'
            '<iframe src="https://www.youtube.com/embed/' + VIDEO_ID + '" title="The Award-Winning Bulb Eater&reg; from TerraCycle" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>'
            '</div></div>\n'
            '  <div class="benefits">\n    ' + benefits_top + '\n  </div>\n'
            '  <div class="photos">\n    ' + photos + '\n  </div>\n'
            '  <div class="benefits">\n    ' + benefits_bottom + '\n  </div>\n\n'
            '  <div class="list">\n    ' + rows + '\n  </div>\n\n'
            '  <section class="card" aria-label="Downloads">\n    <h2>Downloads</h2>\n'
            '    <div class="dl-grid">\n      ' + dls + '\n    </div>\n  </section>\n</div>\n\n'
            '<script>\n' + JS + '\n</script>\n</body>\n</html>\n')
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "bulb-eater-page.html")
    with open(out, "w") as f:
        f.write(html)
    print("wrote bulb-eater-page.html (%d bytes on disk)" % os.path.getsize(out))


if __name__ == "__main__":
    build()
