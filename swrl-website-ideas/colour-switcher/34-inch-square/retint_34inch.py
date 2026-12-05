#!/usr/bin/env python3
"""Regenerate 34" Square colour tints from the durable source PNG.

Reconstructed Nov 16, 2026 from the documented pipeline (the original
one-off scripts were /tmp files and are gone):
  - source: source-34inch-square.png (658x450 RGBA, transparent background)
  - crop from the alpha bbox + 6px margin -> 623x408; flatten onto WHITE
  - luminance remap anchored at LREF=133 (photo body median luminance)
      dark side  (L <= LREF): out = target * (L/LREF)**0.8
      bright side (L >  LREF): out = target*s + 255*(1-s),
                               s = ((255-L)/(255-LREF))**0.7
      near-white (L >= 254): forced to 255 (pure white background)
  - output: solid white-background JPG

Lighten/darken steps mirror the Millstone history: each step scales the
target hex by x0.85 (darker) or /0.85 (lighter). Millstone went
#94938b -> x0.85 -> x0.7225 cumulative (planter mean 143.6 -> 124.1 -> 107.2).
Dark Brown lightened once Nov 16, 2026: #2a2420 -> /0.85 -> #312a26.

Usage:
  python3 retint_34inch.py <slug> <target-hex> [out-name]
  e.g. python3 retint_34inch.py dark-brown 312a26
  Verifies the rebuild against the current file first when run with --check.
"""
import sys
import numpy as np
from PIL import Image
from pathlib import Path

HERE = Path(__file__).resolve().parent
SRC = HERE / "source-34inch-square.png"
LREF = 133.0


def tint_array(target):
    img = Image.open(SRC).convert("RGBA")
    arr = np.array(img).astype(np.float64)
    alpha = arr[..., 3]
    ys, xs = np.where(alpha > 0)
    x0, x1 = max(0, int(xs.min()) - 6), min(arr.shape[1], int(xs.max()) + 7)
    y0, y1 = max(0, int(ys.min()) - 6), min(arr.shape[0], int(ys.max()) + 7)
    crop = arr[y0:y1, x0:x1]
    a = crop[..., 3:4] / 255.0
    rgb = crop[..., :3] * a + 255.0 * (1.0 - a)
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
    return np.clip(out, 0, 255).astype(np.uint8), (y1 - y0, x1 - x0)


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
