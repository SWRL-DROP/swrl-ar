#!/usr/bin/env python3
"""Build the Mill 3000 Wix HTML component (AR version) from the 20" Square
AR viewer template, adapted to three materials (Lid / Skirt / Can).

Output: trash-can-mill3000-viewer-colours-ar.html (same folder).
Template: ../20-inch-square/planter-20in-square-viewer-colours-ar.html

- GLB: Netlify (CORS * verified Dec 3, 2026).
- ios-src: FIXED combo USDZ on Netlify (Lid Greenstone / Skirt Orange /
  Can Recycle Blue). AR always shows that one combo; pickers recolour
  only the on-page 3D view.
- Chart hexes: trash-can chart values (Orange #e42c0f, stones at chart
  hexes) - NOT the 20" viewer's darkened overrides.
- Stone texture: v3 canvas recipe copied from the template, sampler set
  to Repeat (10497) so it tiles across the box-projection UVs.
"""
import os

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "trash-can-mill3000-viewer-colours-ar.html")

GLB_URL = "https://cheerful-halva-d43426.netlify.app/trash-can-mill3000.glb"
USDZ_URL = "https://swrl-drop.github.io/swrl-ar/trash-can-mill3000-greenstone-orange-blue.usdz"

STANDARDS = [
    ("Black", "#21252e"), ("Grey", "#929dbd"), ("Dark Green", "#1c3532"),
    ("Lime Green", "#01a14b"), ("Dark Blue", "#0a2c5c"),
    ("Recycle Blue", "#1487d8"), ("Teal", "#25bfbd"), ("Red", "#910a1e"),
    ("Orange", "#e42c0f"), ("Dark Brown", "#563e37"), ("Tan", "#ac6645"),
    ("Magenta", "#b136a0"),
]
STONES = [
    ("Greystone", "#b7b6b1"), ("Sandstone", "#c4b68b"),
    ("Millstone", "#94938b"), ("Greenstone", "#3d8274"),
    ("Bluestone", "#3067a7"),
]


def swatches(part, colours, active_name):
    out = []
    for name, hexv in colours:
        active = ' active' if name == active_name else ''
        out.append(
            '<button class="swatch%s" data-part="%s" data-name="%s" '
            'data-hex="%s" style="background:%s" title="%s" '
            'aria-label="%s %s"></button>'
            % (active, part, name, hexv, hexv, name, part, name)
        )
    return "\n        ".join(out)


def part_block(part):
    return """<div class="part" data-part="__PART__">
      <div class="part-label">__PART__ &mdash; <b class="part-name">Black</b></div>
      <div class="group-label">Standard colour</div>
      <div class="swatches">
        __STD__
      </div>
      <div class="group-label">Stone finish</div>
      <div class="swatches">
        __STONE__
      </div>
      <div class="custom-row">Custom colour: <input type="color" data-part="__PART__" value="#21252e" aria-label="Custom colour for __PART__"></div>
    </div>""".replace("__PART__", part).replace(
        "__STD__", swatches(part, STANDARDS, "Black")
    ).replace(
        "__STONE__", swatches(part, STONES, None)
    )


PARTS_HTML = "\n      ".join(part_block(p) for p in ("Lid", "Skirt", "Can"))

HTML = """<!DOCTYPE html>
<!--
  Sybertech Mill 3000 In-Ground Trash Can - interactive 3D viewer with
  colour options + AR.

  3D model (GLB): hosted on Netlify at
  https://cheerful-halva-d43426.netlify.app/trash-can-mill3000.glb
  (CORS * verified Dec 3, 2026, so it loads cross-site from Wix).
  Three materials, recoloured independently: Lid (hood + collar),
  Skirt (body), Can (thin top ring + base flange).

  AR (iPhone): ONE fixed combo USDZ on Netlify at
  https://swrl-drop.github.io/swrl-ar/trash-can-mill3000-greenstone-orange-blue.usdz
  (Lid Greenstone / Skirt Orange / Can Recycle Blue). iPhone Quick Look
  needs one static file per combination, so AR always shows this combo -
  the pickers change only the 3D view on this page. The on-demand
  service that generated this file can build any combo, but it has no
  public URL yet (see on-demand-build-notes.md).

  Paste this file into a Wix HtmlComponent, Publish, open the published
  page in Safari on the iPhone, tap "View in your space".
-->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Mill 3000 In-Ground Trash Can - Interactive 3D | Sybertech</title>
<script type="module" src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js"></script>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
         background: #f4f6f4; color: #1c2b1f; }
  header { background: #1e7a38; color: #fff; padding: 22px 28px; }
  header .brand { font-size: 13px; letter-spacing: 2px; text-transform: uppercase; opacity: .85; }
  header h1 { font-size: 26px; margin-top: 6px; font-weight: 700; }
  header p { margin-top: 6px; font-size: 14px; opacity: .92; }
  .specs { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
  .specs span { background: rgba(255,255,255,.16); border: 1px solid rgba(255,255,255,.25);
                padding: 5px 12px; border-radius: 20px; font-size: 13px; }
  main { max-width: 980px; margin: 0 auto; padding: 24px 20px 40px; }
  .viewer-card { background: #fff; border-radius: 14px; overflow: hidden;
                 box-shadow: 0 6px 24px rgba(20,40,25,.10); }
  model-viewer { width: 100%; height: 560px; background: #eef1ee; --poster-color: #eef1ee; }
  .controls { display: flex; flex-wrap: wrap; gap: 8px; padding: 14px 18px;
              border-top: 1px solid #e3e8e3; align-items: center; }
  .controls button { border: 1px solid #cfd8cf; background: #fff; color: #1e7a38;
                     font-size: 14px; font-weight: 600; padding: 8px 16px;
                     border-radius: 8px; cursor: pointer; }
  .controls button:hover { background: #eef5ef; }
  .controls button.active { background: #1e7a38; color: #fff; border-color: #1e7a38; }
  .hint { padding: 0 18px 16px; font-size: 13px; color: #5c6b5e; }
  footer { text-align: center; font-size: 12px; color: #8a958b; padding-bottom: 30px; }

  .colours { padding: 4px 18px 16px; border-top: 1px solid #e3e8e3; }
  .colours .group-label { font-size: 12px; font-weight: 700; letter-spacing: 1px;
                          text-transform: uppercase; color: #5c6b5e; margin: 12px 0 8px; }
  .colours .swatches { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
  .swatch { width: 30px; height: 30px; border-radius: 50%; border: 2px solid #d5ddd5;
            cursor: pointer; padding: 0; }
  .swatch:hover { border-color: #1e7a38; }
  .swatch.active { border-color: #1e7a38; box-shadow: 0 0 0 2px #fff, 0 0 0 4px #1e7a38; }
  .part { border-top: 1px solid #e3e8e3; }
  .part:first-of-type { border-top: none; }
  .part-label { font-size: 15px; font-weight: 700; margin: 12px 0 4px; }
  .custom-row { display: flex; align-items: center; gap: 10px; margin-top: 12px; font-size: 14px; }
  .custom-row input[type="color"] { width: 44px; height: 30px; border: 1px solid #cfd8cf;
                                    border-radius: 6px; background: #fff; padding: 2px; cursor: pointer; }
  .pick-summary { font-size: 14px; margin: 12px 0 4px; }
  .colour-note { font-size: 12px; color: #8a958b; margin-top: 6px; }
  .ar-note { padding: 12px 18px; font-size: 13px; color: #1e7a38; background: #eef5ef;
             border-top: 1px solid #e3e8e3; }

  /* Custom AR button (slot="ar-button"): big green pill labelled "View in your space".
     model-viewer wires the click to launch AR and hides this button
     automatically on devices without AR. */
  .ar-button { position: absolute; bottom: 18px; left: 50%; transform: translateX(-50%);
               background: #1e7a38; color: #fff; font-size: 18px; font-weight: 700;
               padding: 15px 32px; border: none; border-radius: 999px; cursor: pointer;
               box-shadow: 0 6px 18px rgba(20,40,25,.35); letter-spacing: .3px; white-space: nowrap; }
  .ar-button:active { transform: translateX(-50%) scale(.97); }
</style>
</head>
<body>
<header>
  <div class="brand">Sybertech Waste Reduction Ltd.</div>
  <h1>Mill 3000 In-Ground Trash Can &mdash; Interactive 3D</h1>
  <p>Drag the model to spin it. Pick a colour for each section &mdash; lid, skirt and can.</p>
  <div class="specs">
    <span>300 gallon capacity</span>
    <span>8 ft tall &times; 30 in diameter</span>
    <span>Sunk 5 ft &mdash; ADA compliant</span>
    <span>Product # 3001-SCNEW / 3001-SFNEW</span>
  </div>
</header>
<main>
  <div class="viewer-card">
    <model-viewer id="mv" src="__GLB_URL__" camera-controls auto-rotate auto-rotate-delay="500"
        camera-target="0m 25m 0m" shadow-intensity="0.6" ar ar-modes="webxr scene-viewer quick-look"
        ios-src="__USDZ_URL__"
        min-camera-orbit="auto auto 30m" max-camera-orbit="auto auto 180m"
        exposure="1.05" alt="3D model of the Sybertech Mill 3000 in-ground trash can">
      <button slot="ar-button" class="ar-button">View in your space</button>
    </model-viewer>
    <div class="ar-note">AR shows one fixed combo: Lid Greenstone &middot; Skirt Orange &middot; Can Recycle Blue. Pickers change the 3D view on this page.</div>
    <div class="controls" id="views">
      <button data-orbit="38deg 68deg 85m" class="active">&#190; view</button>
      <button data-orbit="0deg 75deg 85m">Front</button>
      <button data-orbit="90deg 75deg 85m">Side</button>
      <button data-orbit="0deg 12deg 85m">Top</button>
      <button id="spin" class="active">Auto-spin: on</button>
    </div>
    <div class="colours" id="colours">
      <div class="pick-summary" id="pickSummary">Lid: Black &middot; Skirt: Black &middot; Can: Black</div>
      __PARTS_HTML__
      <div class="colour-note">Stone finishes show a fine sand-size grain. The custom colour input allows any colour.</div>
    </div>
    <div class="hint">Drag to rotate &middot; Scroll or pinch to zoom &middot; Right-drag to pan</div>
  </div>
</main>
<footer>Model built from Sybertech CAD data &middot; Mill 2000 is the same unit, installed less deep</footer>
<script>
  const mv = document.getElementById('mv');

  document.getElementById('views').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'spin') {
      mv.toggleAttribute('auto-rotate');
      const on = mv.hasAttribute('auto-rotate');
      b.textContent = 'Auto-spin: ' + (on ? 'on' : 'off');
      b.classList.toggle('active', on);
      return;
    }
    mv.cameraOrbit = b.dataset.orbit;
    document.querySelectorAll('#views button[data-orbit]').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
  });
  mv.addEventListener('pointerdown', () => {
    if (mv.hasAttribute('auto-rotate')) document.getElementById('spin').click();
  }, { once: false });

  // ---- Colour options: 3 independent sections (Lid / Skirt / Can) ----
  // Each section has 17 chart swatches + a custom colour input. Stone
  // finishes get a fine sand-size grain (canvas-generated, applied as
  // baseColorTexture); standard colours stay flat. The model has UVs.
  const PARTS = ['Lid', 'Skirt', 'Can'];
  const STONE_NAMES = new Set(['Greystone', 'Sandstone', 'Millstone', 'Greenstone', 'Bluestone']);
  const coloursEl = document.getElementById('colours');
  const summaryEl = document.getElementById('pickSummary');
  const picks = {
    Lid: { name: 'Black', hex: '#21252e' },
    Skirt: { name: 'Black', hex: '#21252e' },
    Can: { name: 'Black', hex: '#21252e' }
  };
  const pendingPicks = {};
  const originalBase = {};
  let stoneTexture = null;
  let stoneTexturePromise = null;
  function srgbToLinear(c) {
    c = c / 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  }
  function hexToLinear(hex) {
    const n = parseInt(hex.slice(1), 16);
    return [srgbToLinear((n >> 16) & 255), srgbToLinear((n >> 8) & 255), srgbToLinear(n & 255), 1];
  }
  function makeStoneCanvas() {
    // Sand-size grain, matched to Urbanscape's Millstone/Blackstone references:
    // dense 1-2mm grains over the whole face. 512px canvas, one UV tile = 24in,
    // so 1px is about 1.2mm. Per-pixel sand base, then aggregate dots on top.
    const s = 512;
    const cv = document.createElement('canvas');
    cv.width = s; cv.height = s;
    const ctx = cv.getContext('2d');
    let seed = 987654321;
    const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
    const img = ctx.createImageData(s, s);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      const g = 232 + Math.floor(rnd() * 23);
      d[i] = g; d[i + 1] = g; d[i + 2] = g; d[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    const dot = (x, y, r, g, a) => {
      ctx.globalAlpha = a;
      ctx.fillStyle = 'rgb(' + g + ',' + g + ',' + g + ')';
      ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
    };
    for (let i = 0; i < 16000; i++) {
      dot(rnd() * s, rnd() * s, 0.3 + rnd() * 0.5, 150 + Math.floor(rnd() * 85), 0.35 + rnd() * 0.35);
    }
    for (let i = 0; i < 800; i++) {
      dot(rnd() * s, rnd() * s, 0.7 + rnd() * 0.5, 120 + Math.floor(rnd() * 80), 0.35 + rnd() * 0.3);
    }
    for (let i = 0; i < 2000; i++) {
      dot(rnd() * s, rnd() * s, 0.3 + rnd() * 0.3, 95 + Math.floor(rnd() * 40), 0.4 + rnd() * 0.3);
    }
    for (let i = 0; i < 10; i++) {
      const x = rnd() * s, y = rnd() * s, r = 50 + rnd() * 40;
      const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
      grad.addColorStop(0, 'rgba(200,200,200,0.04)');
      grad.addColorStop(1, 'rgba(200,200,200,0)');
      ctx.globalAlpha = 1;
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
    }
    ctx.globalAlpha = 1;
    return cv;
  }
  function ensureStoneTexture() {
    if (stoneTexture) return Promise.resolve(stoneTexture);
    if (!stoneTexturePromise) {
      stoneTexturePromise = new Promise(resolve => {
        makeStoneCanvas().toBlob(async blob => {
          try {
            const url = URL.createObjectURL(blob);
            stoneTexture = await mv.createTexture(url);
            // Tile the grain across the box-projection UVs, which can
            // spread beyond [0,1] on the long flat faces (Repeat = 10497).
            const smp = stoneTexture && stoneTexture.sampler;
            if (smp && smp.setWrapS) { smp.setWrapS(10497); smp.setWrapT(10497); }
          } catch (err) {
            stoneTexture = null;
          }
          resolve(stoneTexture);
        }, 'image/png');
      });
    }
    return stoneTexturePromise;
  }
  function materialFor(part) {
    const mats = (mv.model && mv.model.materials) || [];
    return mats.find(m => m.name === part) || null;
  }
  async function paintPart(part, name, hex) {
    if (!mv.model) { pendingPicks[part] = { name, hex }; return; }
    const mat = materialFor(part);
    if (!mat || !mat.pbrMetallicRoughness) return;
    const pbr = mat.pbrMetallicRoughness;
    if (name === 'Black') {
      if (originalBase[part]) pbr.setBaseColorFactor(originalBase[part]);
      pbr.baseColorTexture.setTexture(null);
      return;
    }
    const rgba = hexToLinear(hex);
    if (STONE_NAMES.has(name)) {
      const tex = await ensureStoneTexture();
      pbr.setBaseColorFactor(rgba);
      if (tex) pbr.baseColorTexture.setTexture(tex);
    } else {
      pbr.setBaseColorFactor(rgba);
      pbr.baseColorTexture.setTexture(null);
    }
  }
  function setPartLabel(part, text) {
    const el = document.querySelector('.part[data-part="' + part + '"] .part-name');
    if (el) el.textContent = text;
  }
  function updateSummary() {
    summaryEl.textContent = PARTS.map(p => p + ': ' + picks[p].name).join('  \u00b7  ');
  }
  mv.addEventListener('load', () => {
    const mats = (mv.model && mv.model.materials) || [];
    mats.forEach(m => {
      if (m.pbrMetallicRoughness) originalBase[m.name] = m.pbrMetallicRoughness.baseColorFactor.slice();
    });
    PARTS.forEach(part => {
      if (pendingPicks[part]) {
        const pick = pendingPicks[part]; delete pendingPicks[part];
        paintPart(part, pick.name, pick.hex);
      }
    });
  });
  coloursEl.addEventListener('click', e => {
    const b = e.target.closest('.swatch'); if (!b) return;
    const part = b.dataset.part;
    const block = b.closest('.part');
    block.querySelectorAll('.swatch').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    const custom = block.querySelector('input[type="color"]');
    if (custom) custom.value = b.dataset.hex;
    picks[part] = { name: b.dataset.name, hex: b.dataset.hex };
    setPartLabel(part, b.dataset.name);
    paintPart(part, b.dataset.name, b.dataset.hex);
    updateSummary();
  });
  coloursEl.addEventListener('input', e => {
    const inp = e.target.closest('input[type="color"]'); if (!inp) return;
    const part = inp.dataset.part;
    const block = inp.closest('.part');
    block.querySelectorAll('.swatch').forEach(x => x.classList.remove('active'));
    const hex = inp.value;
    picks[part] = { name: 'Custom', hex: hex };
    setPartLabel(part, 'Custom ' + hex);
    paintPart(part, 'Custom', hex);
    updateSummary();
  });
</script>
</body>
</html>
"""

html = (
    HTML.replace("__GLB_URL__", GLB_URL)
    .replace("__USDZ_URL__", USDZ_URL)
    .replace("__PARTS_HTML__", PARTS_HTML)
)

with open(OUT, "w", encoding="utf-8") as f:
    f.write(html)

print("wrote %s (%d bytes)" % (OUT, os.path.getsize(OUT)))
