#!/usr/bin/env python3
"""Regenerate 48" Round End colour tints from round-end-main.jpg.

Same luminance-remap pipeline as retint_54inch.py / retint_34inch.py /
retint_sconce.py / retint_basket.py / retint_divider.py.

  - source: round-end-main.jpg (600x600 RGB, white background).
    A clean product shot: a single empty speckled planter, no plants,
    no concrete, no other objects. Whole-body tinting is safe; no
    mask needed (unlike the 48" Divider).
  - body = pixels with luminance < 245 (not near-white background).
    The white gaps between the feet stay white.
  - flatten onto WHITE, then tint ONLY body pixels:
      luminance remap anchored at LREF = body median luminance (~137.0)
      dark side  (L <= LREF): out = target * (L/LREF)**0.8
      bright side (L >  LREF): out = target*s + 255*(1-s),
                               s = ((255-L)/(255-LREF))**0.7
      near-white (L >= 254): forced to 255 (pure white background)
  - output: solid white-background JPGs, round-end-<slug>.jpg, 600x600

Colour targets: colours.json (17 colours, chart order). Sandstone is
the original photo - no tint (round-end-sandstone.jpg = flattened
original). The planter reads as a warm tan (body median RGB
163,132,107), the same warm-tan stone finish as the 34" Square and
the 20" Hanging Basket, both Sandstone originals.
Dark Brown target is #563e37 (Nov 17, 2026, Michelle's Mill 3000 skirt
reference), NOT the chart hex #2a2420 in colours.json - same override
as the 54", 34", Sconce, Hanging Basket, Divider and Conical rebuilds.
Stone finishes need no extra speckle texture here: the planter photo
is already speckled, and the remap preserves that grain.

The thin wire/loop sticking up from the rim takes on a dark tint of
each colour (it is near-black, so the dark-side remap darkens it to
the target hue). It is small and subtle at picker size - same class
of artifact as the hanging basket's chain and the conical's filler
cap, not a defect.

Usage:
  python3 retint_round_end.py            # build all 16 tints + Sandstone original
  python3 retint_round_end.py <slug> <target-hex> [out-name]
"""
import sys
import json
import numpy as np
from PIL import Image
from pathlib import Path

HERE = Path(__file__).resolve().parent
SRC = HERE / "round-end-main.jpg"
LREF = 137.0


def base_array():
    img = Image.open(SRC).convert("RGB")
    return np.array(img).astype(np.float64)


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
    out = np.clip(out, 0, 255)
    # body only: keep the white background untouched
    body = (lum < 245)[..., None]
    return np.clip(np.where(body, out, rgb), 0, 255).astype(np.uint8)


def body_mean(path):
    im = np.array(Image.open(path).convert("RGB")).astype(np.float64)
    lum = 0.2126 * im[..., 0] + 0.7152 * im[..., 1] + 0.0722 * im[..., 2]
    sel = lum < 245
    return tuple(float(im[..., c][sel].mean()) for c in range(3)), float(lum[sel].mean())


def write(path, arr):
    Image.fromarray(arr).save(path, "JPEG", quality=92)
    mean_rgb, mean_lum = body_mean(path)
    im = np.array(Image.open(path).convert("RGB"))
    corners = [tuple(im[y, x]) for y, x in [(0, 0), (0, -1), (-1, 0), (-1, -1)]]
    print(f"wrote {path.name} {arr.shape[1]}x{arr.shape[0]} "
          f"body mean RGB {[round(v, 1) for v in mean_rgb]} lum {mean_lum:.1f} corners {corners}")
    assert all(c == (255, 255, 255) for c in corners), f"corners not white in {path.name}"


def main():
    base = base_array()
    print(f"base {base.shape[1]}x{base.shape[0]}")
    if len(sys.argv) > 2:
        slug, hexval = sys.argv[1], sys.argv[2].lstrip("#")
        target = np.array([int(hexval[i:i + 2], 16) for i in (0, 2, 4)], dtype=np.float64)
        out_path = HERE / (sys.argv[3] if len(sys.argv) > 3 else f"round-end-{slug}.jpg")
        write(out_path, tint_array(base, target))
        return
    # Sandstone = original, no tint
    write(HERE / "round-end-sandstone.jpg", np.clip(base, 0, 255).astype(np.uint8))
    colours = json.loads((HERE.parent / "colours.json").read_text())
    overrides = {"dark-brown": "563e37"}
    for c in colours:
        if c["slug"] == "sandstone":
            continue
        hexval = overrides.get(c["slug"], c["hex"].lstrip("#"))
        target = np.array([int(hexval[i:i + 2], 16) for i in (0, 2, 4)], dtype=np.float64)
        write(HERE / f"round-end-{c['slug']}.jpg", tint_array(base, target))
        print(f"  {c['name']}: target #{hexval}")


if __name__ == "__main__":
    main()
