#!/usr/bin/env python3
"""Regenerate 48" Divider colour tints from divider-main.png.

Same luminance-remap pipeline as retint_54inch.py / retint_34inch.py /
retint_sconce.py / retint_basket.py, BUT masked: only the planter body
is tinted. The photo also shows a concrete Jersey barrier and green
plants with pink/red flowers - those stay exactly as photographed.

  - source: divider-main.png (525x450 RGBA, transparent background)
  - mask: divider_mask.npy - planter body only (polygon for the front
    face + top rim, refined by low-saturation + luminance filter,
    holes filled, largest connected component kept). Plants and the
    concrete barrier are outside the mask.
  - flatten onto WHITE, then tint ONLY masked pixels:
      luminance remap anchored at LREF = masked-body median luminance
      (~104.1)
      dark side  (L <= LREF): out = target * (L/LREF)**0.8
      bright side (L >  LREF): out = target*s + 255*(1-s),
                               s = ((255-L)/(255-LREF))**0.7
      near-white (L >= 254): forced to 255 (pure white background)
    Unmasked pixels are left as the flattened original.
  - output: solid white-background JPGs, divider-<slug>.jpg, 525x450

Colour targets: colours.json (17 colours, chart order). Millstone is
the original photo - no tint (divider-millstone.jpg = flattened
original). The planter reads as a dark speckled grey (Millstone).
Dark Brown target is #563e37 (Nov 17, 2026, Michelle's Mill 3000 skirt
reference), NOT the chart hex #2a2420 in colours.json - same override
as the 54", 34", Sconce and Hanging Basket rebuilds. Stone finishes
need no extra speckle texture here: the planter photo is already
speckled, and the remap preserves that grain.

Usage:
  python3 retint_divider.py            # build all 16 tints + Millstone original
  python3 retint_divider.py <slug> <target-hex> [out-name]
"""
import sys
import json
import numpy as np
from PIL import Image, ImageFilter
from pathlib import Path

HERE = Path(__file__).resolve().parent
SRC = HERE / "divider-main.png"
MASK = HERE / "divider_mask.npy"
LREF = 104.1

def base_array():
    img = Image.open(SRC).convert("RGBA")
    arr = np.array(img).astype(np.float64)
    a = arr[..., 3:4] / 255.0
    rgb = arr[..., :3] * a + 255.0 * (1.0 - a)
    return np.clip(rgb, 0, 255).astype(np.float64)

def load_mask():
    m = np.load(MASK).astype(np.float64)
    # feather the edge ~1px so the tint boundary does not cut hard
    pim = Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.0))
    return np.array(pim).astype(np.float64) / 255.0

def tint_array(rgb, target, mask):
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
    out = np.clip(out, 0, 255)
    # blend: tinted inside mask, original outside
    m = mask[..., None]
    return np.clip(out * m + rgb * (1.0 - m), 0, 255).astype(np.uint8)

def planter_mean(path, mask):
    im = np.array(Image.open(path).convert("RGB")).astype(np.float64)
    lum = 0.2126 * im[..., 0] + 0.7152 * im[..., 1] + 0.0722 * im[..., 2]
    sel = mask > 0.5
    return tuple(float(im[..., c][sel].mean()) for c in range(3)), float(lum[sel].mean())

def write(path, arr, mask):
    Image.fromarray(arr).save(path, "JPEG", quality=92)
    mean_rgb, mean_lum = planter_mean(path, mask)
    im = np.array(Image.open(path).convert("RGB"))
    corners = [tuple(im[y, x]) for y, x in [(0, 0), (0, -1), (-1, 0), (-1, -1)]]
    print(f"wrote {path.name} {arr.shape[1]}x{arr.shape[0]} "
          f"planter mean RGB {[round(v, 1) for v in mean_rgb]} lum {mean_lum:.1f} corners {corners}")
    assert all(c == (255, 255, 255) for c in corners), f"corners not white in {path.name}"

def main():
    base = base_array()
    mask = load_mask()
    print(f"base {base.shape[1]}x{base.shape[0]} mask px {int((mask > 0.5).sum())}")
    if len(sys.argv) > 2:
        slug, hexval = sys.argv[1], sys.argv[2].lstrip("#")
        target = np.array([int(hexval[i:i + 2], 16) for i in (0, 2, 4)], dtype=np.float64)
        out_path = HERE / (sys.argv[3] if len(sys.argv) > 3 else f"divider-{slug}.jpg")
        write(out_path, tint_array(base, target, mask), mask)
        return
    # Millstone = original, no tint
    write(HERE / "divider-millstone.jpg", np.clip(base, 0, 255).astype(np.uint8), mask)
    colours = json.loads((HERE.parent / "colours.json").read_text())
    overrides = {"dark-brown": "563e37"}
    for c in colours:
        if c["slug"] == "millstone":
            continue
        hexval = overrides.get(c["slug"], c["hex"].lstrip("#"))
        target = np.array([int(hexval[i:i + 2], 16) for i in (0, 2, 4)], dtype=np.float64)
        write(HERE / f"divider-{c['slug']}.jpg", tint_array(base, target, mask), mask)
        print(f"  {c['name']}: target #{hexval}")

if __name__ == "__main__":
    main()
