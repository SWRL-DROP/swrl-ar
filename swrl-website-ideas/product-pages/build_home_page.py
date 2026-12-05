#!/usr/bin/env python3
"""Build the new Wix HOME page: home-page.html + home-page-velo.js.

Sections top to bottom (all copy verbatim from the live home page):
  1. Video hero (the live home page's background video).
  2. Logo + tagline.
  3. Six family overview blocks (fixed site copy, NOT CMS products).
  4. Six product showcase sections (photo + heading + paragraph + Read
     More; trash and planters sections also carry the two smaller videos).
  5. Showcase gallery (intro text + 16 photos).
  6. Estimator bar (the exact Idea 3 callout, as on the product pages).
  7. Contact Us (details + two images; NO form in the embed — the form
     stays as Dean's native Wix form element on the page).

NO downloads section (none exists on the live home page) and NO CMS pull —
the family blocks are fixed copy, so the Velo is resize-only. The old
closing address line is gone (it is the site footer, not page content).

Re-run: python3 build_home_page.py
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

from build_category_pages import ESTIMATOR_BAR  # noqa: E402
from build_dynamic_page import extract_css  # noqa: E402

VIDEO_URL = ("https://video.wixstatic.com/video/"
             "d478b2_00d4d96960bc484d90b5cdfcee0c9d51/720p/mp4/file.mp4")
LOGO_URL = ("https://static.wixstatic.com/media/"
            "d478b2_4f2a4634e37242e8b1198ea801372599~mv2.png")

# The two smaller videos live in the showcase sections below (trash and
# planters), beside their photos.
VIDEO_TRASH_SMALL = ("https://video.wixstatic.com/video/"
    "d478b2_f4bb6aadb18542189203ece0cde0d9d1/480p/mp4/file.mp4")
VIDEO_PLANTER_SMALL = ("https://video.wixstatic.com/video/"
    "d478b2_b55f27ff326643a983511b880024932c/480p/mp4/file.mp4")


def fit(url, w, h):
    """Bare static.wixstatic.com media URL -> /v1/fit/ sized URL."""
    media_id = url.rsplit("/", 1)[-1]
    return (f"{url}/v1/fit/w_{w},h_{h},al_c,q_80,enc_avif,quality_auto/"
            f"{media_id}")


# (title, product-photo fit URL or None, icon media id, verbatim text,
#  link label, link url). The four product families show a real product
# photo (from the CMS primary image); the two service blocks keep their
# 86x86 bullet icon because there is no product picture for them.
PHOTO_TRASH_3000 = ("https://static.wixstatic.com/media/"
    "24bf3b_e7f95c8ae45b4bf0b74e1639112e9859~mv2.jpg/v1/fit/w_600,h_450,al_c,"
    "q_80,enc_avif,quality_auto/allentown%20pic%20edit%202017.png.jpg")
PHOTO_PLANTER_54 = ("https://static.wixstatic.com/media/"
    "d478b2_4bd55cbfd69a4bb58e32aa17c16a8753~mv2.png/v1/fit/w_600,h_450,al_c,"
    "q_80,enc_avif,quality_auto/rectangular_lg_edited.png")
PHOTO_BULB_EATER_3 = ("https://static.wixstatic.com/media/"
    "d478b2_8febf45afda34b9f8962f961fcab191d~mv2.png/v1/fit/w_600,h_450,al_c,"
    "q_80,enc_avif,quality_auto/1%20-%20BE3%20with%20Chute%20high%20res.png")
PHOTO_DOG_DISPENSER = ("https://static.wixstatic.com/media/"
    "d478b2_2f0e2f7d6c92480ab23ad356a531f290~mv2.png/v1/fit/w_600,h_450,al_c,"
    "q_80,enc_avif,quality_auto/1902_np_61%20(2).png")
FAMILIES = [
    ("Hazardous waste removal",
     None,
     "d478b2_2692a3b1b0d54e26977cc991519f13b4~mv2.png",
     "For over 30 years, Sybertech has established itself as a trusted "
     "industry leader with roots in Vancouver, BC, initially specializing "
     "in hazardous waste removal.",
     "Learn More", "https://www.swrl.com/hazardous-waste"),
    ("In-Ground Trash Cans & Recycling Containers",
     PHOTO_TRASH_3000,
     "d478b2_86a41aa1bfb94cc68de582e37a97a627~mv2.png",
     "Evolving over time, we now also manufacture many of our flagship "
     "products, including the Millennium Series In-Ground Trash Cans & "
     "Recycling Containers. The large, underground capacity of our "
     "in-ground system reduces operational costs by up to 72%.",
     "Learn More",
     "https://www.swrl.com/in-ground-trash-and-recycling-containers"),
    ("Self-Watering Reservoir Planters",
     PHOTO_PLANTER_54,
     "d478b2_6dadbfbc7dea475f8a8c92eed5794f58~mv2.png",
     "Our Self-Watering Reservoir Planters are commercial grade planters "
     "that will add lush plant growth to any space while significantly "
     "reducing the amount of watering frequencies required.",
     "Learn More",
     "https://www.swrl.com/self-watering-planters-and-baskets"),
    ("Bulb Eater 3 / 3L",
     PHOTO_BULB_EATER_3,
     "d478b2_7fb8142207fa4912a365f1638e8e7e55~mv2.png",
     "As the Canadian representative for Aircycle / Terracycle, we proudly "
     "offer cutting-edge technologies like the Bulb Eater® 3 and Bulb "
     "Eater® 3L with Intelli Technology, promoting responsible waste "
     "management.",
     "Learn More", "https://www.swrl.com/bulb-eater"),
    ("Dog House Stations and Waste Bags",
     PHOTO_DOG_DISPENSER,
     "d478b2_97738eabd83c42b7be73f35e1090ca3d~mv2.png",
     "Our innovative solutions extend to Dog House Stations and Waste Bags "
     "which contribute to clean, healthy parks and community spaces.",
     "Learn More",
     "https://www.swrl.com/dog-house-station-and-waste-bags"),
    ("Request Quote",
     None,
     "d478b2_3908382f47824a819af817385e7912b9~mv2.png",
     "Sybertech is committed to bringing new and innovative products and "
     "services to the public and government to reduce expensive operational "
     "costs and provide a cleaner, safer environment.",
     "Request Quote", "https://www.swrl.com/request-quote"),
]

# Showcase sections: (heading, photo fit URL, small video URL or None,
# paragraph or None, Read More label or None, Read More url). For
# Get-a-Grip and E-Z Reacher there is no paragraph and no Read More — the
# heading itself is the link. All copy verbatim from the live home page.
SHOWCASE_PHOTO_TRASH = ("https://static.wixstatic.com/media/"
    "d478b2_162e864cf2764dcfadb85dab694bc691~mv2.jpg/v1/fit/w_600,h_450,al_c,"
    "q_80,enc_avif,quality_auto/cans%20by%20playground%202017.jpg")
SHOWCASE_PHOTO_PLANTERS = ("https://static.wixstatic.com/media/"
    "d478b2_26e4b1b925234e1991b40a2c2d0533a8~mv2.jpg/v1/fit/w_600,h_450,al_c,"
    "q_80,enc_avif,quality_auto/conical%20and%20rectangular%20planters.jpg")
SHOWCASE_PHOTO_GRIP = ("https://static.wixstatic.com/media/"
    "d478b2_cb6662262e4244e6b86d1648f0eb20cf~mv2.png/v1/fit/w_600,h_450,al_c,"
    "q_80,enc_avif,quality_auto/"
    "d478b2_cb6662262e4244e6b86d1648f0eb20cf~mv2.png")
SHOWCASE_PHOTO_EZ = ("https://static.wixstatic.com/media/"
    "d478b2_21adb78666d846b0a984093ce9fffec0~mv2.png/v1/fit/w_600,h_450,al_c,"
    "q_80,enc_avif,quality_auto/EZ%20Reacher_edited.png")
SHOWCASES = [
    ("In-Ground Trash, Recycling & Bear Resistant Containers",
     SHOWCASE_PHOTO_TRASH, VIDEO_TRASH_SMALL,
     "The Millennium Series In-Ground Trash Can & Recycling Container "
     "system consists of impermeable cylinders of plastic planted into the "
     "ground. Above ground, these look like regular trash cans. Inside the "
     "cylinder is a single, large, thick plastic bag supported in a "
     "lifting harness. Each unit has a capacity far greater then a regular "
     "trash can—3-4 cubic yards of self-compacting trash. Due to this "
     "capacity, less frequent emptying is required, as well as solving a "
     "number of other trash related issues.",
     "Read More",
     "https://www.swrl.com/in-ground-trash-and-recycling-containers"),
    ("Self-Watering Reservoir Planters & Hanging Baskets",
     SHOWCASE_PHOTO_PLANTERS, VIDEO_PLANTER_SMALL,
     "The Millennium Series Self-Watering Reservoir planters have a "
     "built-in water reservoir. The soil is separated by perforated filter "
     "columns which are made to accommodate the included rockwool cubes. "
     "The rockwool acts as a filter and a wicking system to deliver the "
     "right amount of water to the root zone. Sybertech Planters are "
     "designed to hold a significant amount of water to reduce the "
     "frequency of watering times required. Some of our Planters can go up "
     "to a month (or more!) without watering, depending on the weather and "
     "season. The overflow drain in the reservoir ensures perfect "
     "saturation every time, even during heavy rain showers.",
     "Read More",
     "https://www.swrl.com/self-watering-planters-and-baskets"),
    ("Bulb Eater",
     PHOTO_BULB_EATER_3, None,
     "The Bulb Eater 3 system not only crushes spent fluorescent lamps of "
     "any length, u-tubes, and CFL's into 100% recyclable material, but it "
     "also captures over 99.99% of the vapors released! The system, which "
     "is mounted to a 55-gallon drum, can hold up to 1350 4' fluorescent "
     "lamps. A five-stage filtering process removes hazardous particulates "
     "and vapors. A recent study showed non-detectable levels of emitted "
     "mercury vapor even after crushing 1700 lamps. A digital control "
     "panel gives the operator added security by monitoring various "
     "aspects of the machine to better ensure operator safety.",
     "Read More", "https://www.swrl.com/bulb-eater"),
    ("Dog House Stations & Waste Bags",
     PHOTO_DOG_DISPENSER, None,
     "The Dog House Stations are made with powder-coated aluminum and are "
     "a 2-piece construction unit made for use with a padlock. There are "
     "two Dog House Station designs available: Front-Pull and Bottom Pull. "
     "Our Waste Bags are made in North America from 100% recyclable "
     "material and customizable printing is available. Ideal for dog "
     "parks, community trails, recreation and sports fields, beaches, "
     "hotels, university campuses and much more!",
     "Read More",
     "https://www.swrl.com/dog-house-station-and-waste-bags"),
    ("Get-a-Grip Stainless Steel Stair Treads",
     SHOWCASE_PHOTO_GRIP, None, None, None,
     "https://www.swrl.com/geta-grip-stair-treads"),
    ("E-Z Reacher",
     SHOWCASE_PHOTO_EZ, None, None, None,
     "https://www.swrl.com/e-z-reacher"),
]

# Showcase gallery: 16 photos. Filename == media id for these.
GALLERY_IDS = [
    "24bf3b_d57b0adabe384cac9b4ca2e6eab007d5~mv2.jpg",
    "d478b2_abdb21c420d24e1fb2f65389aa275e69~mv2.jpg",
    "24bf3b_53d0cda29ae84f38b91ca508628b4cb8~mv2.jpg",
    "d478b2_a25d0bfa5b9f49179d0c3f0fe2288532~mv2.png",
    "d478b2_daa24f0ac4dd44168d33c50d15e993f0~mv2.jpg",
    "24bf3b_f39c82787edc4c398d7b30069d11a187~mv2.jpg",
    "24bf3b_ab3de69f690a4dfa8a2caf3053d12061~mv2.jpg",
    "24bf3b_b16072d336834e4c9632789869563124~mv2.jpg",
    "24bf3b_4286009ab0ab4445ad1b64775f044972~mv2.jpg",
    "d478b2_a76158d7857e4bb2886c2b129f3a46cd~mv2.jpg",
    "24bf3b_3823857ed6e346d8afd5be4e1eac33c0~mv2.jpg",
    "24bf3b_9e6a16f62abc424dbbfe249efc03b6bd~mv2.jpeg",
    "24bf3b_b4aff424a57443f9b899528874f0bdee~mv2.jpg",
    "d478b2_e8826dae1ab2491c9fd4c89070fdd240~mv2.jpg",
    "24bf3b_6f29becd89274ecf8a8317ff9c63451a~mv2.jpg",
    "24bf3b_acaee2b5b22b478195fe1657a4266904~mv2.jpg",
]
GALLERY_INTRO = ("The showcase below provides a glimpse into the diverse "
    "landscapes where our products seamlessly integrate, enhancing "
    "functionality and aesthetics. Whether it's contributing to the safety "
    "of bike lanes, helping to keep parks clean, or fostering growth in "
    "community gardens, our products prove adaptable and purposeful across "
    "a spectrum of environments and applications.")

# Contact Us (no form in the embed — the form stays as Dean's native Wix
# form element on the page; a working Wix form cannot live inside an
# HtmlComponent).
CONTACT_IMG_BULLET = ("https://static.wixstatic.com/media/"
    "d478b2_6d94e4b487624fdc8d998141e78dc7c4~mv2.png/v1/fit/w_86,h_86,al_c,"
    "q_80,enc_avif,quality_auto/SWRL%20Bullet(3).png")
CONTACT_IMG_PARKS = ("https://static.wixstatic.com/media/"
    "d478b2_9232547432ba4ff7bccb99bb95c320c1~mv2.png/v1/fit/w_600,h_450,al_c,"
    "q_80,enc_avif,quality_auto/"
    "Parks-Logo_Large-with-transparent-bkgrd-1024x985.png")

HOME_CSS = """
/* home page additions */
.wrap{max-width:1100px}
.video-hero{position:relative;width:100%;aspect-ratio:1920/700;border-radius:var(--radius);overflow:hidden;background:#000;margin:0 0 18px;box-shadow:var(--shadow)}
.video-hero video{width:100%;height:100%;object-fit:cover;display:block}
.brand{text-align:center;margin:6px 0 18px}
.brand img{max-width:548px;width:100%;height:auto;object-fit:contain}
.tagline{font-size:20px;font-weight:800;color:var(--ink);margin:10px 0 0}
.fam-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:18px}
@media(max-width:900px){.fam-grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:600px){.fam-grid{grid-template-columns:1fr}}
.fam-card{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:18px;box-shadow:var(--shadow);overflow:hidden}
.fam-photo{margin:-18px -18px 14px;aspect-ratio:3/2;background:#fff;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:center;overflow:hidden}
.fam-photo img{max-width:100%;max-height:100%;object-fit:contain;display:block}
.fam-card img.fam-icon{width:86px;height:86px;object-fit:contain;display:block;margin-bottom:10px}
.fam-card h3{font-size:17px;margin:0 0 8px;color:var(--ink)}
.fam-card p{font-size:14px;line-height:1.6;color:var(--ink-2);margin:0 0 12px}
.fam-card a{font-weight:800;color:var(--green);text-decoration:none}
.fam-card a:hover{text-decoration:underline}
/* showcase sections: photo + text side by side, stacked on mobile */
.showcase{display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:center;margin-top:28px}
@media(max-width:720px){.showcase{grid-template-columns:1fr}}
.show-media{display:flex;gap:12px;align-items:stretch}
.show-media .show-photo{flex:1 1 60%;min-width:0;border-radius:var(--radius-sm);overflow:hidden;background:#fff;border:1px solid var(--line)}
.show-media .show-photo img{width:100%;height:100%;object-fit:cover;display:block}
.show-media video{flex:1 1 40%;min-width:0;width:100%;border-radius:var(--radius-sm);background:#000;object-fit:cover;display:block}
.show-media.single .show-photo{flex:1 1 100%}
.show-text h2{font-size:22px;margin:0 0 10px;color:var(--ink)}
.show-text h2 a{color:var(--ink);text-decoration:none}
.show-text h2 a:hover{color:var(--green);text-decoration:underline}
.show-text p{font-size:15px;line-height:1.65;color:var(--ink-2);margin:0 0 12px}
.show-text a.more{font-weight:800;color:var(--green);text-decoration:none}
.show-text a.more:hover{text-decoration:underline}
/* showcase gallery */
.gallery{margin-top:28px}
.gallery p{font-size:15px;line-height:1.65;color:var(--ink-2);margin:0 0 14px}
.gal-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
@media(max-width:900px){.gal-grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:600px){.gal-grid{grid-template-columns:1fr}}
.gal-grid .gal-photo{aspect-ratio:3/2;border-radius:var(--radius-sm);overflow:hidden;background:#fff;border:1px solid var(--line)}
.gal-grid .gal-photo img{width:100%;height:100%;object-fit:cover;display:block}
/* stats row — count-up numbers, same as the About Us page */
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:18px}
@media(max-width:600px){.stats{grid-template-columns:1fr}}
.stat{display:flex;align-items:center;gap:14px;background:var(--surface);border:1px solid var(--line);border-radius:var(--radius-sm);box-shadow:var(--shadow);padding:16px 14px;text-align:left}
.stat b{display:block;font-size:28px;font-weight:900;letter-spacing:-.02em;color:var(--green);line-height:1.05}.stat b .upto{display:inline;font-size:15px;font-weight:400;color:var(--green)}.stat b .num{display:inline;font-size:inherit;font-weight:inherit;color:inherit;line-height:inherit}
.stat span{display:block;font-size:13px;font-weight:700;color:var(--muted);margin-top:6px;line-height:1.4}
.ic{flex:0 0 56px;width:56px;height:56px}.ic svg{display:block;width:100%;height:100%}
.stat span.nowrap{display:inline;white-space:nowrap}
.txt{flex:1;min-width:0}
@keyframes ic-rock{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
@keyframes ic-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ic-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
.anim-cal{animation:ic-rock 2.4s ease-in-out infinite}
.anim-coin{animation:ic-pulse 2.4s ease-in-out infinite}
.anim-drop{animation:ic-bob 2.4s ease-in-out infinite}
@media (prefers-reduced-motion: reduce){.anim-cal,.anim-coin,.anim-drop{animation:none}}
/* contact us */
.contact{margin-top:28px;background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:24px;box-shadow:var(--shadow)}
.contact h2{font-size:22px;margin:0 0 14px;color:var(--ink)}
.contact-grid{display:grid;grid-template-columns:1fr auto;gap:24px;align-items:start}
@media(max-width:720px){.contact-grid{grid-template-columns:1fr}}
.contact-details p{font-size:15px;line-height:1.65;color:var(--ink-2);margin:0 0 8px}
.contact-details a{color:var(--green);font-weight:700;text-decoration:none}
.contact-details a:hover{text-decoration:underline}
.contact-imgs{display:flex;flex-direction:column;gap:12px;align-items:flex-end}
.contact-imgs img.parks{max-width:260px;width:100%;height:auto;object-fit:contain;display:block}
.contact-imgs img.bullet{width:86px;height:86px;object-fit:contain;display:block}
"""

# Resize handshake only — the same .wrap-only, debounced measurement as the
# product and category pages (never documentElement.scrollHeight, which
# feeds back ~2px/cycle). No CMS, no downloads, no lightbox on this page.
HOME_JS = r"""
var heightTimer = null;
function contentHeight(){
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

// Stats count-up: each stat number animates 0 -> target over ~1.6s on load.
(function(){
  var stats = document.querySelectorAll(".stat b");
  stats.forEach(function(el){
    var target = parseInt(el.getAttribute("data-target"), 10);
    var suffix = el.getAttribute("data-suffix") || "";
    var num = el.querySelector(".num") || el;
    if (isNaN(target)) return;
    var start = null;
    var dur = 1600;
    function step(ts){
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      num.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    num.textContent = "0" + suffix;
    requestAnimationFrame(step);
  });
})();
"""

HOME_VELO = """// Home page — resize for the HTML embed (#html1).
// Paste this into the PAGE CODE tab of the home page. The family blocks
// are fixed site copy (not CMS products), so there is no dataset to read and
// no lightbox to open — this Velo only grows the embed to fit its content.
// The embed (#html1) sits in section3 — that is the section ID below.
// The OVERALL RULE for growing sections is the Custom Code
// (product-page-resize-custom-code.html, Body-end, applied to All pages):
// it grows whatever section holds a resizing embed, with no section IDs
// hardcoded, so every section auto-sizes. This Velo's section line is
// best-effort backup only — Velo does not officially expose a settable
// height on sections, so it may not take. The embed's file is home-page.html.

$w.onReady(function () {
  var html = $w("#html1");

  html.onMessage(function (event) {
    // The embed says "ready" once its iframe has loaded. Nothing to send
    // back on this page - the shell has everything it needs already.
    if (event.data === "ready") {
      return;
    }
    // The embed reports its content height so the box grows to fit it
    // instead of scrolling inside itself. Growing the embed alone does
    // NOT grow its section, so the section is grown too - otherwise the
    // page below does not move down and the extra content overlaps it.
    // NOTE: Velo does not officially expose a settable height on sections,
    // so this is best-effort and guarded - if it does not take, the embed
    // still grows and nothing else breaks (see the console warning).
    // The Custom Code (product-page-resize-custom-code.html, Body-end,
    // applied to All pages) does the real section growing on the published
    // site, for every section, with no section IDs hardcoded.
    if (event.data && event.data.type === "resize") {
      var h = Number(event.data.height);
      if (h > 100 && h < 20000) {
        html.height = h;
        try {
          var section = $w("#section3");
          var offset = html.top - section.top;
          if (!(offset >= 0) || offset > 2000) { offset = 0; }
          section.height = offset + h + 24;
        } catch (err) {
          console.warn("Home page: could not resize section", err);
        }
      }
      return;
    }
  });
});
"""


def fam_cards():
    out = []
    for title, photo, icon_id, text, label, url in FAMILIES:
        # The copy is verbatim; only the ampersand is escaped for valid HTML.
        title_esc = title.replace("&", "&amp;")
        text = text.replace("&", "&amp;")
        if photo:
            media = (f'<div class="fam-photo"><img src="{photo}" '
                     f'alt="{title_esc}" loading="lazy"></div>')
        else:
            icon = fit(
                "https://static.wixstatic.com/media/" + icon_id, 86, 86)
            media = f'<img class="fam-icon" src="{icon}" alt="" loading="lazy">'
        out.append(
            f'<article class="fam-card">'
            f'{media}'
            f"<h3>{title_esc}</h3><p>{text}</p>"
            f'<a href="{url}" target="_top">{label} &rarr;</a></article>')
    return "\n      ".join(out)


def showcase_sections():
    out = []
    for heading, photo, video, para, label, url in SHOWCASES:
        # Copy is verbatim; only the ampersand is escaped for valid HTML.
        heading_esc = heading.replace("&", "&amp;")
        media = (f'<div class="show-photo"><img src="{photo}" '
                 f'alt="{heading_esc}" loading="lazy"></div>')
        if video:
            media += (f'<video autoplay muted loop playsinline '
                      f'preload="metadata" src="{video}"></video>')
        media_cls = "show-media" if video else "show-media single"
        if para:
            para_esc = para.replace("&", "&amp;")
            body = (f"<h2>{heading_esc}</h2><p>{para_esc}</p>"
                    f'<a class="more" href="{url}" target="_top">{label} '
                    f"&rarr;</a>")
        else:
            # Heading-only sections: the heading itself is the link.
            body = (f'<h2><a href="{url}" target="_top">{heading_esc}</a>'
                    f"</h2>")
        out.append(
            f'<section class="showcase"><div class="{media_cls}">{media}'
            f'</div><div class="show-text">{body}</div></section>')
    return "\n      ".join(out)


def gallery_html():
    imgs = []
    for mid in GALLERY_IDS:
        url = ("https://static.wixstatic.com/media/" + mid +
               "/v1/fit/w_600,h_450,al_c,q_80,enc_avif,quality_auto/" + mid)
        imgs.append(f'<div class="gal-photo"><img src="{url}" alt="" '
                    f'loading="lazy"></div>')
    return ('<section class="gallery"><p>' + GALLERY_INTRO + "</p>"
            '<div class="gal-grid">' + "\n        ".join(imgs) +
            "</div></section>")


ICON_CAL = '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="10" y="12" width="44" height="42" rx="8" fill="#fff" stroke="#e5e7eb" stroke-width="2"/><path d="M10 22a8 8 0 0 1 8-8h28a8 8 0 0 1 8 8v4H10z" fill="#f59e0b"/><rect x="20" y="8" width="4" height="10" rx="2" fill="#374151"/><rect x="40" y="8" width="4" height="10" rx="2" fill="#374151"/><text x="32" y="45" text-anchor="middle" font-size="17" font-weight="800" fill="#166534" font-family="Archivo,Arial,sans-serif">30</text></svg>'
ICON_COIN = '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="22" fill="#16a34a"/><circle cx="32" cy="32" r="22" fill="none" stroke="#15803d" stroke-width="2"/><text x="32" y="41" text-anchor="middle" font-size="26" font-weight="800" fill="#fff" font-family="Archivo,Arial,sans-serif">$</text></svg>'
ICON_DROP = '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="dropGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#38bdf8"/><stop offset="1" stop-color="#0284c7"/></linearGradient></defs><path d="M32 8C32 8 14 28 14 40a18 18 0 0 0 36 0C50 28 32 8 32 8Z" fill="url(#dropGrad)"/><ellipse cx="25" cy="40" rx="5" ry="8" fill="#fff" opacity=".65"/></svg>'

def stats_html():
    # Same three stats as the About Us page, counting up from 0 on load.
    # Icons (Option 3 + Option 4 combined): animated, on the left.
    return ('<div class="stats">'
            '<div class="stat"><div class="ic anim-cal">' + ICON_CAL + '</div><div class="txt"><b data-target="30" data-suffix="+">0+</b>'
            "<span>Years in business</span></div></div>"
            '<div class="stat"><div class="ic anim-coin">' + ICON_COIN + '</div><div class="txt"><b data-target="72" data-suffix="%"><span class="upto">Up to </span><span class="num">0%</span></b>'
            "<span>Lower collection costs with <span class=\"nowrap\">in-ground trash</span></span></div></div>"
            '<div class="stat"><div class="ic anim-drop">' + ICON_DROP + '</div><div class="txt"><b data-target="80" data-suffix="%"><span class="upto">Up to </span><span class="num">0%</span></b>'
            "<span>Less water with self-watering planters</span></div></div>"
            "</div>")


def contact_html():
    return ('<section class="contact"><h2>Contact Us</h2>'
            '<div class="contact-grid"><div class="contact-details">'
            "<p>PO Box #3009 - 33191 First Ave., Mission, British Columbia "
            "Canada V2V 1G0</p>"
            "<p>Toll Free: 1-888-888-7975</p>"
            '<p><a href="mailto:info@swrl.com">info@swrl.com</a></p>'
            '<p><a href="http://www.swrl.com" target="_top">www.swrl.com'
            "</a></p></div>"
            '<div class="contact-imgs">'
            f'<img class="parks" src="{CONTACT_IMG_PARKS}" alt="Parks logo" '
            'loading="lazy">'
            f'<img class="bullet" src="{CONTACT_IMG_BULLET}" alt="" '
            'loading="lazy">'
            "</div></div></section>")


HOME_SHELL = r"""<!doctype html>
<!-- HOME PAGE — Sybertech Waste Reduction Ltd.
Paste this WHOLE file into the new home page's HtmlComponent (#html1) via
Edit Code. Sections top to bottom: video hero, logo + tagline, six family
overview blocks, six product showcase sections, showcase gallery, estimator
bar, Contact Us (details + images; NO form in the embed — the form stays as
Dean's native Wix form element on the page). All copy is verbatim from the
live home page; the family blocks are fixed site copy, not CMS products, so
this page needs no dataset. No downloads section.
-->
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<meta name="color-scheme" content="light" />
<link rel="icon" href="data:," />
<title>Sybertech Waste Reduction Ltd.</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800;900&family=IBM+Plex+Mono:wght@500;600&display=swap" rel="stylesheet">
<style>
__CSS__
</style>
</head>
<body>
<div class="wrap">
  <div class="video-hero"><video autoplay muted loop playsinline preload="metadata" src="__VIDEO_URL__"></video></div>

  <div class="brand">
    <img src="__LOGO_URL__" alt="Sybertech Waste Reduction Ltd.">
    <p class="tagline">Working Together for a Cleaner &amp; Safer Environment</p>
  </div>

  __STATS__

  <div class="fam-grid">
    __FAM_CARDS__
  </div>

  __SHOWCASE__

  __GALLERY__

  __ESTIMATOR_BAR__

  __CONTACT__
</div>

<script>
(function(){
"use strict";
__HOME_JS__
if(window.parent && window.parent.postMessage){ window.parent.postMessage("ready", "*"); }
sendHeight();
if(typeof window!=="undefined"){ window.__test = { sendHeight:sendHeight }; }
})();
</script>
</body>
</html>
"""


def build_home():
    shell = (HOME_SHELL
             .replace("__CSS__", extract_css() + HOME_CSS)
             .replace("__VIDEO_URL__", VIDEO_URL)
             .replace("__LOGO_URL__", fit(LOGO_URL, 548, 126))
             .replace("__STATS__", stats_html())
             .replace("__FAM_CARDS__", fam_cards())
             .replace("__SHOWCASE__", showcase_sections())
             .replace("__GALLERY__", gallery_html())
             .replace("__ESTIMATOR_BAR__", ESTIMATOR_BAR)
             .replace("__CONTACT__", contact_html())
             .replace("__HOME_JS__", HOME_JS))
    out_html = HERE / "home-page.html"
    out_html.write_text(shell, encoding="utf-8")
    out_velo = HERE / "home-page-velo.js"
    out_velo.write_text(HOME_VELO, encoding="utf-8")
    print(f"wrote {out_html.name} ({out_html.stat().st_size} bytes)")
    print(f"wrote {out_velo.name} ({out_velo.stat().st_size} bytes)")
    return shell


if __name__ == "__main__":
    build_home()
