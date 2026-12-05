#!/usr/bin/env python3
"""Regenerate 20" Hanging Basket colour tints from basket-main.png.

Same luminance-remap pipeline as retint_54inch.py / retint_34inch.py /
retint_sconce.py:
  - source: basket-main.png (346x450 RGBA, transparent background,
    empty speckled tan bowl + stainless chain, no plants - tinting the
    whole body is safe; the thin chain takes on a slight tint, the
    white filler cap stays white because near-white is forced to 255)
  - crop from the alpha bbox + 6px margin, flatten onto WHITE,
    resize to max 1200px wide (Lanczos) for CMS-sized files
    (source is 346px wide, so no resize happens)
  - luminance remap anchored at LREF = body median luminance (~114.5)
      dark side  (L <= LREF): out = target * (L/LREF)**0.8
      bright side (L >  LREF): out = target*s + 255*(1-s),
                               s = ((255-L)/(255-LREF))**0.7
      near-white (L >= 254): forced to 255 (pure white background)
  - output: solid white-background JPGs, basket-<slug>.jpg

Colour targets: colours.json (17 colours, chart order). Sandstone is the
original photo - no tint (basket-sandstone.jpg = flattened original).
The bowl is a warm tan, speckled - same Sandstone base as the 34" Square.
Dark Brown target is #563e37 (Nov 17, 2026, Michelle's Mill 3000 skirt
reference), NOT the chart hex #2a2420 in colours.json - same override
as the 54", 34" and Sconce rebuilds. Stone finishes need no extra
speckle texture here: the basket photo is already speckled, and the
remap preserves that grain.

Usage:
  python3 retint_basket.py            # build all 16 tints + Sandstone original
  python3 retint_basket.py <slug> <target-hex> [out-name]
"""
import sys
import json
import numpy as np
from PIL import Image
from pathlib import Path

HERE = Path(__file__).resolve().parent
SRC = HERE / "basket-main.png"
LREF = 114.5
MAX_W = 1200

def base_array():
    img = Image.open(SRC).convert("RGBA")
    arr = np.array(img).astype(np.float64)
    alpha = arr[..., 3]
    ys, xs = np.where(alpha > 0)
    x0, x1 = max(0, int(xs.min()) - 6), min(arr.shape[1], int(xs.max()) + 7)
    y0, y1 = max(0, int(ys.min()) - 6), min(arr.shape[0], int(ys.max()) + 7)
    crop = arr[y0:y1, x0:x1]
    a = crop[..., 3:4] / 255.0
    rgb = crop[..., :3] * a + 255.0 * (1.0 - a)
    im = Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8))
    if im.width > MAX_W:
        im = im.resize((MAX_W, round(im.height * MAX_W / im.width)), Image.LANCZOS)
    return np.array(im).astype(np.float64)

def tint_array(rgb, target):
    lum = 0.2126 * rgb[..., 0] + 0.7152 * rgb[..., 1] + 0.0722 * rgb[..., 2]
    out = np.zeros_like(rgb)
    dark = lum <= LREF
    f = np.zeros_like(lum)
    f[dark] = (np.clip(lum[dark], 0, None) / LREF) ** 0.8
    out[dark] = target * f[dark][..., None]
    bright = ~dark
    s = ((255.0 - lum) / (255.0 - LREF)) ** 0.7
    out[bright] = target * s[bright][..., None] + 255.0 * (1.0 - s[bright][..., None])
    out[lum >= 254] = 255.0
    return np.clip(out, 0, 255).astype(np.uint8)

def planter_mean(path):
    im = np.array(Image.open(path).convert("RGB")).astype(np.float64)
    lum = 0.2126 * im[..., 0] + 0.7152 * im[..., 1] + 0.0722 * im[..., 2]
    mask = lum < 250
    return tuple(float(im[..., c][mask].mean()) for c in range(3)), float(lum[mask].mean())

def write(path, arr):
    Image.fromarray(arr).save(path, "JPEG", quality=92)
    mean_rgb, mean_lum = planter_mean(path)
    im = np.array(Image.open(path).convert("RGB"))
    corners = [tuple(im[y, x]) for y, x in [(0, 0), (0, -1), (-1, 0), (-1, -1)]]
    print(f"wrote {path.name} {arr.shape[1]}x{arr.shape[0]} "
          f"mean RGB {[round(v, 1) for v in mean_rgb]} lum {mean_lum:.1f} corners {corners}")
    assert all(c == (255, 255, 255) for c in corners), f"corners not white in {path.name}"

def main():
    base = base_array()
    print(f"base {base.shape[1]}x{base.shape[0]}")
    if len(sys.argv) > 2:
        slug, hexval = sys.argv[1], sys.argv[2].lstrip("#")
        target = np.array([int(hexval[i:i + 2], 16) for i in (0, 2, 4)], dtype=np.float64)
        out_path = HERE / (sys.argv[3] if len(sys.argv) > 3 else f"basket-{slug}.jpg")
        write(out_path, tint_array(base, target))
        return
    # Sandstone = original, no tint
    write(HERE / "basket-sandstone.jpg", np.clip(base, 0, 255).astype(np.uint8))
    colours = json.loads((HERE.parent / "colours.json").read_text())
    overrides = {"dark-brown": "563e37"}
    for c in colours:
        if c["slug"] == "sandstone":
            continue
        hexval = overrides.get(c["slug"], c["hex"].lstrip("#"))
        target = np.array([int(hexval[i:i + 2], 16) for i in (0, 2, 4)], dtype=np.float64)
        write(HERE / f"basket-{c['slug']}.jpg", tint_array(base, target))
        print(f"  {c['name']}: target #{hexval}")

if __name__ == "__main__":
    main()
