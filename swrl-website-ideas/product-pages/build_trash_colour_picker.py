"""Build the trash-can colour picker sections.

Two pickers, one shared builder:
  - trash-can-colour-picker.html — the two-can park photo (1200x675).
    Four independent pickers: left can, left skirt, right can, right
    skirt, so two colour combinations can be compared side by side.
  - trash-can-colour-picker-4000.html — the 4000 Bear Resistant photo
    (935x900, white background), shown twice side by side, each copy
    with its own can + skirt pickers.

Tint method: the same luminance remap as the planter colour tints.
The photo and the region masks are embedded as base64; the browser
re-tints live on a canvas with a 256-entry lookup table per region, so
a swatch click repaints instantly. Masks are half-resolution PNGs,
upscaled by the browser when read back.

Colours: the 17 chart colours from colour-switcher/colours.json, except
Dark Brown uses #563e37 (the real tint standard since Nov 17, 2026),
not the chart #2a2420.

Usage: python3 build_trash_colour_picker.py
"""
import base64
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent  # swrl-website-ideas
COLOURS = json.loads((ROOT / "colour-switcher" / "colours.json").read_text())
for c in COLOURS:
    if c["slug"] == "dark-brown":
        c["hex"] = "#563e37"  # real Dark Brown tint standard, Nov 17 2026
STONE = {"greystone", "sandstone", "millstone", "greenstone", "bluestone"}


def b64(path):
    return base64.b64encode(Path(path).read_bytes()).decode()


def load_mask_stats(name):
    return json.loads((HERE / "trash-colour-picker" / name).read_text())


STATS_CANS = load_mask_stats("mask-stats.json")
STATS_4000 = load_mask_stats("mask-stats-4000.json")
TCP = HERE / "trash-colour-picker"

CONFIGS = [
    {
        "out": "trash-can-colour-picker.html",
        "title": "Trash Can Colour Picker",
        "heading": "Pick your colours",
        "intro": "Choose a colour for the can and the skirting on each side — "
                 "compare two combinations side by side, like Recycling Blue "
                 "against another colour.",
        "note": "The recycling sticker and the Pitch In logo stay as shown — "
                "only the can and the skirting change colour.",
        "photo": b64(TCP / "base-cans.jpg"),
        "photo_w": 1200, "photo_h": 675,
        "copies": 1,
        "masks": {
            "left_can": b64(TCP / "mask-left_can.png"),
            "left_skirt": b64(TCP / "mask-left_skirt.png"),
            "right_can": b64(TCP / "mask-right_can.png"),
            "right_skirt": b64(TCP / "mask-right_skirt.png"),
        },
        # zones: one zone (the whole photo) with four regions
        "zones": [[
            {"key": "left_can", "label": "Left can",
             "lref": STATS_CANS["left_can"]["lref"]},
            {"key": "left_skirt", "label": "Left skirt",
             "lref": STATS_CANS["left_skirt"]["lref"]},
            {"key": "right_can", "label": "Right can",
             "lref": STATS_CANS["right_can"]["lref"]},
            {"key": "right_skirt", "label": "Right skirt",
             "lref": STATS_CANS["right_skirt"]["lref"]},
        ]],
        "defaults": {
            "left_can": "recycle-blue", "left_skirt": "greystone",
            "right_can": "black", "right_skirt": "greystone",
        },
    },
    {
        "out": "trash-can-colour-picker-4000.html",
        "title": "4000 Bear Resistant — Colour Picker",
        "heading": "4000 Bear Resistant — pick your colours",
        "intro": "Choose a colour for the can and the skirting on each side — "
                 "compare two combinations side by side, like Recycling Blue "
                 "against another colour.",
        "note": "The steel flap and the recycling symbol stay as shown — "
                "only the can and the skirting change colour.",
        "photo": b64(TCP / "base-4000.jpg"),
        "photo_w": 935, "photo_h": 900,
        "copies": 2,
        "masks": {
            "can": b64(TCP / "mask-4000-can.png"),
            "skirt": b64(TCP / "mask-4000-skirt.png"),
        },
        # two zones (left copy, right copy); each reuses the same masks
        "zones": [
            [
                {"key": "left_can", "mask": "can", "label": "Left can",
                 "lref": STATS_4000["can"]["lref"]},
                {"key": "left_skirt", "mask": "skirt", "label": "Left skirt",
                 "lref": STATS_4000["skirt"]["lref"]},
            ],
            [
                {"key": "right_can", "mask": "can", "label": "Right can",
                 "lref": STATS_4000["can"]["lref"]},
                {"key": "right_skirt", "mask": "skirt", "label": "Right skirt",
                 "lref": STATS_4000["skirt"]["lref"]},
            ],
        ],
        "defaults": {
            "left_can": "recycle-blue", "left_skirt": "black",
            "right_can": "black", "right_skirt": "greystone",
        },
    },
]

HTML = """<!doctype html>
<!-- __TITLE__ — Sybertech trash can colour picker (built Nov 22, 2026).
Pick a colour for the can and the skirting on each side; the photo
re-tints live on a canvas using the same luminance-remap method as the
planter colour tints (LREF per region baked into the page). The steel
flap / stickers / logos are not tinted. Paste the whole file into Wix
(Add Elements > Embed Code > Embed HTML) in an HtmlComponent, and apply
the v1 Custom Code (Body-end, Essential) to the page so the embed
auto-resizes. Photo and masks are embedded as base64 — no external
files needed.
-->
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<meta name="color-scheme" content="light" />
<link rel="icon" href="data:," />
<title>__TITLE__ — Sybertech</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800;900&display=swap" rel="stylesheet">
<style>
*,*::before,*::after{box-sizing:border-box}
html,body{margin:0;padding:0;background:transparent}
body{font-family:'Archivo',Arial,Helvetica,sans-serif;color:#222}
.wrap{max-width:1120px;margin:0 auto;padding:8px 16px 16px}
h1{font-size:24px;font-weight:800;color:#166534;margin:0 0 4px}
.intro{margin:0 0 14px;color:#4b5563;line-height:1.5;max-width:760px}
canvas.photo{display:block;width:100%;height:auto;border-radius:12px;background:#fff}
.note{font-size:13px;color:#6b7280;margin:10px 0 18px}
.pickers{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.picker{background:#fff;border:1px solid #d8e2d8;border-radius:12px;padding:14px 16px}
.picker h2{font-size:16px;font-weight:800;margin:0 0 2px}
.picker .cur{font-size:13.5px;color:#374151;margin:0 0 10px}
.picker .cur b{color:#111827}
.grp{font-size:11.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#627065;margin:10px 0 6px}
.swatches{display:flex;flex-wrap:wrap;gap:6px}
.sw{width:34px;height:34px;border-radius:50%;border:2px solid #d1d5db;padding:0;cursor:pointer}
.sw.on{border-color:#166534;box-shadow:0 0 0 2px #fff,0 0 0 4px #166534}
.reset{display:block;margin:18px auto 0;border:1px solid #166534;background:#fff;color:#166534;border-radius:999px;padding:9px 22px;font-size:14px;font-weight:700;cursor:pointer}
.reset:hover{background:#e7f0e7}
@media (max-width:720px){.pickers{grid-template-columns:1fr}h1{font-size:21px}}
</style>
</head>
<body>
<div class="wrap" id="wrap">
  <h1>__HEADING__</h1>
  <p class="intro">__INTRO__</p>
  <canvas class="photo" id="photo" width="__CANVAS_W__" height="__CANVAS_H__"></canvas>
  <p class="note">__NOTE__</p>
  <div class="pickers" id="pickers"></div>
  <button class="reset" id="reset" type="button">Reset colours</button>
</div>
<script>
var CONFIG = __CONFIG_JSON__;
var COLOURS = __COLOURS_JSON__;
var bySlug = {};
COLOURS.forEach(function(c){ bySlug[c.slug] = c; });
var STANDARD = COLOURS.filter(function(c){ return ["greystone","sandstone","millstone","greenstone","bluestone"].indexOf(c.slug) < 0; });
var STONE = COLOURS.filter(function(c){ return ["greystone","sandstone","millstone","greenstone","bluestone"].indexOf(c.slug) >= 0; });
var state = {};
Object.keys(CONFIG.defaults).forEach(function(k){ state[k] = CONFIG.defaults[k]; });

function hexRgb(hex){
  var h = hex.replace("#", "");
  return [parseInt(h.slice(0,2),16), parseInt(h.slice(2,4),16), parseInt(h.slice(4,6),16)];
}
/* Lookup table: luminance 0..255 -> tinted RGB for one target + LREF.
   Same remap as the planter tints: dark side scales the target by
   (L/LREF)^0.8, bright side blends the target toward white. */
function lutFor(hex, lref){
  var t = hexRgb(hex), lr = Math.max(lref, 1), lut = new Uint8Array(256*3);
  for (var L=0; L<256; L++){
    var r, g, b;
    if (L >= 254){ r = g = b = 255; }
    else if (L <= lr){
      var k = Math.pow(L/lr, 0.8);
      r = t[0]*k; g = t[1]*k; b = t[2]*k;
    } else {
      var s = Math.pow((255-L)/(255-lr), 0.7);
      r = t[0]*s + 255*(1-s); g = t[1]*s + 255*(1-s); b = t[2]*s + 255*(1-s);
    }
    lut[L*3] = r; lut[L*3+1] = g; lut[L*3+2] = b;
  }
  return lut;
}

var cv = document.getElementById("photo");
var ctx = cv.getContext("2d");
var PW = CONFIG.photo_w, PH = CONFIG.photo_h, COPIES = CONFIG.copies;
var CW = PW * COPIES;
var photoData = null, maskData = {}, luts = {};

function loadImage(src){
  return new Promise(function(res, rej){
    var im = new Image();
    im.onload = function(){ res(im); };
    im.onerror = rej;
    im.src = src;
  });
}

function readMask(im){
  var c = document.createElement("canvas");
  c.width = PW; c.height = PH;
  var x = c.getContext("2d");
  x.drawImage(im, 0, 0, PW, PH);
  var d = x.getImageData(0, 0, PW, PH).data;
  var out = new Float32Array(PW*PH);
  for (var i=0; i<PW*PH; i++) out[i] = d[i*4] / 255;
  return out;
}

function buildLuts(){
  luts = {};
  CONFIG.zones.forEach(function(zone){
    zone.forEach(function(reg){
      luts[reg.key] = lutFor(bySlug[state[reg.key]].hex, reg.lref);
    });
  });
}

function render(){
  buildLuts();
  var out = ctx.createImageData(CW, PH);
  var od = out.data, pd = photoData.data;
  for (var y=0; y<PH; y++){
    for (var x=0; x<CW; x++){
      var zoneIdx = x < PW ? 0 : 1;
      var lx = x < PW ? x : x - PW;
      var i = (y*CW + x)*4, j = (y*PW + lx)*4, m = y*PW + lx;
      var L = Math.round(0.2126*pd[j] + 0.7152*pd[j+1] + 0.0722*pd[j+2]);
      var r = pd[j], g = pd[j+1], b = pd[j+2];
      var zone = CONFIG.zones[zoneIdx];
      for (var zi=0; zi<zone.length; zi++){
        var reg = zone[zi];
        var maskKey = reg.mask || reg.key;
        var mv = maskData[maskKey][m];
        if (mv > 0){
          var lut = luts[reg.key];
          r = r*(1-mv) + lut[L*3]*mv;
          g = g*(1-mv) + lut[L*3+1]*mv;
          b = b*(1-mv) + lut[L*3+2]*mv;
        }
      }
      od[i] = r; od[i+1] = g; od[i+2] = b; od[i+3] = 255;
    }
  }
  ctx.putImageData(out, 0, 0);
  resize();
}

function swatchRow(list){
  return '<div class="swatches">' + list.map(function(c){
    return '<button class="sw" type="button" data-region="" data-color="' + c.slug +
      '" title="' + c.name + '" aria-label="' + c.name +
      '" style="background:' + c.hex + '"></button>';
  }).join("") + "</div>";
}

function buildPickers(){
  var box = document.getElementById("pickers");
  var html = "";
  CONFIG.zones.forEach(function(zone){
    zone.forEach(function(reg){
      html += '<div class="picker" data-picker="' + reg.key + '">' +
        "<h2>" + reg.label + "</h2>" +
        '<p class="cur">Colour: <b class="curName">' + bySlug[state[reg.key]].name + "</b></p>" +
        '<div class="grp">Standard color</div>' + swatchRow(STANDARD) +
        '<div class="grp">Stone finish</div>' + swatchRow(STONE) +
        "</div>";
    });
  });
  box.innerHTML = html;
  markActive();
}

function markActive(){
  document.querySelectorAll(".picker").forEach(function(pk){
    var key = pk.getAttribute("data-picker");
    pk.querySelectorAll(".sw").forEach(function(sw){
      var on = sw.getAttribute("data-color") === state[key];
      sw.classList.toggle("on", on);
      sw.setAttribute("data-region", key);
      sw.setAttribute("aria-pressed", on ? "true" : "false");
    });
    var nm = pk.querySelector(".curName");
    if (nm) nm.textContent = bySlug[state[key]].name;
  });
}

document.addEventListener("click", function(e){
  var sw = e.target.closest ? e.target.closest(".sw") : null;
  if (sw){
    state[sw.getAttribute("data-region")] = sw.getAttribute("data-color");
    markActive(); render();
    return;
  }
  if (e.target && e.target.id === "reset"){
    Object.keys(CONFIG.defaults).forEach(function(k){ state[k] = CONFIG.defaults[k]; });
    markActive(); render();
  }
});

function resize(){
  if (window.parent && window.parent.postMessage){
    var h = document.getElementById("wrap").offsetHeight;
    window.parent.postMessage({type:"resize", height: Math.ceil(h) + 2}, "*");
  }
}
window.addEventListener("load", function(){ resize(); });
window.addEventListener("resize", function(){ resize(); });

Promise.all([loadImage("data:image/jpeg;base64," + CONFIG.photo)]
  .concat(Object.keys(CONFIG.masks).map(function(k){
    return loadImage("data:image/png;base64," + CONFIG.masks[k]);
  }))).then(function(ims){
  var photoIm = ims[0];
  var c = document.createElement("canvas");
  c.width = PW; c.height = PH;
  var x = c.getContext("2d");
  x.drawImage(photoIm, 0, 0, PW, PH);
  photoData = x.getImageData(0, 0, PW, PH);
  Object.keys(CONFIG.masks).forEach(function(k, idx){
    maskData[k] = readMask(ims[idx+1]);
  });
  buildPickers();
  render();
}).catch(function(err){
  document.getElementById("photo").outerHTML =
    '<p style="color:#b91c1c">Colour picker failed to load its images.</p>';
});
</script>
</body>
</html>
"""

for cfg in CONFIGS:
    config_json = {
        "photo": cfg["photo"],
        "photo_w": cfg["photo_w"],
        "photo_h": cfg["photo_h"],
        "copies": cfg["copies"],
        "masks": cfg["masks"],
        "zones": cfg["zones"],
        "defaults": cfg["defaults"],
    }
    html = (HTML
            .replace("__TITLE__", cfg["title"])
            .replace("__HEADING__", cfg["heading"])
            .replace("__INTRO__", cfg["intro"])
            .replace("__NOTE__", cfg["note"])
            .replace("__CANVAS_W__", str(cfg["photo_w"] * cfg["copies"]))
            .replace("__CANVAS_H__", str(cfg["photo_h"]))
            .replace("__CONFIG_JSON__", json.dumps(config_json))
            .replace("__COLOURS_JSON__", json.dumps(COLOURS)))
    out = HERE / cfg["out"]
    out.write_text(html, encoding="utf-8")
    print(f"wrote {out} {out.stat().st_size} bytes")
    assert out.stat().st_size < 1_000_000, "over the Wix embed 1 MB cap"
