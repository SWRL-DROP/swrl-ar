#!/usr/bin/env python3
"""Regenerate planted 54" Rectangular colour tints from planted-main.jpg.

Same luminance-remap pipeline as retint_54inch.py / retint_divider.py.

  - source: planted-main.jpg (1792x1344 RGB, white background).
    The background-removed photo Dean sent Nov 21, 2026: a BLACK
    54" Rectangular planter with a full planting arrangement
    (red ornamental grasses, boxwood, yellow-green foliage with red
    flowers, blue pansies, trailing vines) on white.
  - MASKED tinting (like the 48" Divider): only the planter's front
    face is tinted. The plants, soil and background are untouched.
    Mask = planted_mask.npy (642,372 px), built from the visual-
    grounding front-face bbox (x 72-940, y 577-917 in 0-1000 coords)
    and a colour filter (luminance < 130 AND max-min < 40 = the
    near-black, low-saturation planter body). The trailing vines
    (green, high max-min) and the soil (above the rim, outside the
    bbox) are excluded. Verified by the green overlay in
    planted_mask_debug.jpg.
  - luminance remap anchored at LREF = masked-body median luminance
    (~22.9 - the planter is black, so this is much darker than the
    empty-planter sets, whose LREF ran 91-137):
      dark side  (L <= LREF): out = target * (L/LREF)**0.8
      bright side (L >  LREF): out = target*s + 255*(1-s),
                               s = ((255-L)/(255-LREF))**0.7
      near-white (L >= 254): forced to 255
    Applied ONLY to masked pixels (mask feathered ~1px); everything
    else stays exactly as photographed.
  - output: solid white-background JPGs, planted-<slug>.jpg, 1792x1344

Colour targets: colours.json (17 colours, chart order). Black is the
original photo - no tint (planted-black.jpg = the source as-is).
Dark Brown target is #563e37 (Nov 17, 2026, Michelle's Mill 3000 skirt
reference), NOT the chart hex #2a2420 in colours.json - same override
as every other tint set. The planter photo is already speckled, and
the remap preserves that grain; no extra speckle texture needed.

Usage:
  python3 retint_planted.py            # build all 16 tints + Black original
  python3 retint_planted.py <slug> <target-hex> [out-name]
"""
import sys
import json
import numpy as np
from PIL import Image
from pathlib import Path
from scipy import ndimage

HERE = Path(__file__).resolve().parent
SRC = HERE / "planted-main.jpg"
MASK = HERE / "planted_mask.npy"
LREF = 22.9


def base_array():
    img = Image.open(SRC).convert("RGB")
    return np.array(img).astype(np.float64)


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
    # feather the mask ~1px so the tint edge blends into the photo
    m = ndimage.grey_closing(mask.astype(np.float64), size=(3, 3))
    m = ndimage.gaussian_filter(m, sigma=1.0)
    m = np.clip(m, 0, 1)[..., None]
    return np.clip(out * m + rgb * (1.0 - m), 0, 255).astype(np.uint8)


def write(path, arr, mask):
    Image.fromarray(arr).save(path, "JPEG", quality=92)
    im = np.array(Image.open(path).convert("RGB")).astype(np.float64)
    lum = 0.2126 * im[..., 0] + 0.7152 * im[..., 1] + 0.0722 * im[..., 2]
    sel = mask & (lum < 200)
    mean_rgb = tuple(float(im[..., c][sel].mean()) for c in range(3))
    print(f"wrote {path.name} {arr.shape[1]}x{arr.shape[0]} "
          f"body mean RGB {[round(v, 1) for v in mean_rgb]}")


def main():
    base = base_array()
    mask = np.load(MASK)
    print(f"base {base.shape[1]}x{base.shape[0]} mask {int(mask.sum())} px")
    if len(sys.argv) > 2:
        slug, hexval = sys.argv[1], sys.argv[2].lstrip("#")
        target = np.array([int(hexval[i:i + 2], 16) for i in (0, 2, 4)], dtype=np.float64)
        out_path = HERE / (sys.argv[3] if len(sys.argv) > 3 else f"planted-{slug}.jpg")
        write(out_path, tint_array(base, target, mask), mask)
        return
    # Black = original, no tint
    write(HERE / "planted-black.jpg", np.clip(base, 0, 255).astype(np.uint8), mask)
    colours = json.loads((HERE.parent / "colours.json").read_text())
    overrides = {"dark-brown": "563e37"}
    for c in colours:
        if c["slug"] == "black":
            continue
        hexval = overrides.get(c["slug"], c["hex"].lstrip("#"))
        target = np.array([int(hexval[i:i + 2], 16) for i in (0, 2, 4)], dtype=np.float64)
        write(HERE / f"planted-{c['slug']}.jpg", tint_array(base, target, mask), mask)
        print(f"  {c['name']}: target #{hexval}")


if __name__ == "__main__":
    main()
