#!/usr/bin/env python3
"""Regenerate 54" Rectangular colour tints from the durable source JPG.

Reconstructed Nov 17, 2026 from the documented pipeline (the original
one-off scripts were /tmp files and are gone):
  - source: planter-original.jpg (792x350 RGB, white background; the
    Millstone original photo, no tint)
  - luminance remap anchored at LREF=108 (photo body median luminance)
      dark side  (L <= LREF): out = target * (L/LREF)**0.8
      bright side (L >  LREF): out = target*s + 255*(1-s),
                               s = ((255-L)/(255-LREF))**0.7
      near-white (L >= 254): forced to 255 (pure white background)
  - output: solid white-background JPG

Reconstruction check Nov 17, 2026: rebuilding Dark Brown from the chart
hex #2a2420 with LREF=108 matches the existing planter-dark-brown.jpg
with mean abs diff 2.5 (median 2.0) -- within JPEG noise, so the method
is confirmed. LREF=96.4 (body median of the flattened JPG) is worse
(3.8); the original used 108, measured on the pre-flatten source.

Lighten/darken steps mirror the 34" history: each step scales the target
hex by x0.85 (darker) or /0.85 (lighter). Dark Brown re-tinted Nov 17,
2026 from the chart hex #2a2420 to #563e37, the sunlit Mill 3000 skirt
reading (Michelle's reference photos) -- same target as the 34" Square.

Usage:
  python3 retint_54inch.py <slug> <target-hex> [out-name]
  e.g. python3 retint_54inch.py dark-brown 563e37
"""
import sys
import numpy as np
from PIL import Image
from pathlib import Path

HERE = Path(__file__).resolve().parent
SRC = HERE / "planter-original.jpg"
LREF = 108.0


def tint_array(target):
    img = Image.open(SRC).convert("RGB")
    rgb = np.array(img).astype(np.float64)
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
    return np.clip(out, 0, 255).astype(np.uint8), rgb.shape


def planter_mean(path):
    im = np.array(Image.open(path).convert("RGB")).astype(np.float64)
    lum = 0.2126 * im[..., 0] + 0.7152 * im[..., 1] + 0.0722 * im[..., 2]
    mask = lum < 250  # planter body, not the white background
    return tuple(float(im[..., c][mask].mean()) for c in range(3)), float(lum[mask].mean())


def main():
    slug, hexval = sys.argv[1], sys.argv[2].lstrip("#")
    target = np.array([int(hexval[i:i + 2], 16) for i in (0, 2, 4)], dtype=np.float64)
    out_path = HERE / f"planter-{slug}.jpg"
    if len(sys.argv) > 3:
        out_path = HERE / sys.argv[3]
    arr, shape = tint_array(target)
    Image.fromarray(arr).save(out_path, "JPEG", quality=92)
    mean_rgb, mean_lum = planter_mean(out_path)
    print(f"wrote {out_path.name} {shape[1]}x{shape[0]} target #{hexval} "
          f"planter mean RGB {[round(v, 1) for v in mean_rgb]} lum {mean_lum:.1f}")
    # white-corner check
    im = np.array(Image.open(out_path).convert("RGB"))
    print("corners:", [tuple(im[y, x]) for y, x in
                       [(0, 0), (0, -1), (-1, 0), (-1, -1)]])


if __name__ == "__main__":
    main()
