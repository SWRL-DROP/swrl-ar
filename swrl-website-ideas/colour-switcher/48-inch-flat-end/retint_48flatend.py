#!/usr/bin/env python3
"""Regenerate 48" Flat End colour tints from the durable source JPG.

Rebuilt Nov 30, 2026 after Michelle's review of the Nov 15 set
(missing Millstone, stone finishes too pixelated, Dark Brown stale).
Pipeline (same luminance remap as the 54" rebuild, verified Nov 30):
  - source: planter-original-48inch.jpg (792x415 RGB, white background;
    the BLACK product photo -- body mean lum 59.5, NOT Millstone, despite
    the Nov 15 note claiming otherwise)
  - luminance remap anchored at LREF=55 (photo body median luminance)
      dark side  (L <= LREF): out = target * (L/LREF)**0.8
      bright side (L >  LREF): out = target*s + 255*(1-s),
                               s = ((255-L)/(255-LREF))**0.7
      near-white (L >= 254): forced to 255 (pure white background)
  - verification Nov 30: rebuilding Grey #929dbd with LREF=55 matches the
    Nov 15 planter-grey.jpg with mean abs diff 1.34 -- pipeline confirmed.
  - output: solid white-background JPG, quality 92.

Stone finishes (Greystone, Sandstone, Millstone, Greenstone, Bluestone):
  the Nov 15 set carried a hard 1px random speckle (residual std ~17.5,
  heavy black/white outliers) that read as pixelated. Regenerated here
  with a FINE soft grain instead: Gaussian-blurred noise (sigma 1.2,
  ~2-3px soft clusters), std ~9, clipped to +/-25, masked to the planter
  body only. Millstone target is the chart hex #94938b -- the same target
  the live 54" millstone file was fit to (Nov 30 fit: scale 1.0 on the
  chart hex beats 0.9 by MAD 5.6 vs 15.1).

Dark Brown: re-tinted to #563e37 (Nov 17 standard, Michelle's Mill 3000
skirt reference) -- the Nov 15 file used the superseded chart #2a2420.

Usage:
  python3 retint_48flatend.py            # rebuild the 6 fixed files
  python3 retint_48flatend.py dark-brown 563e37   # single tint, no grain
"""
import sys
import numpy as np
from PIL import Image
from pathlib import Path
from scipy.ndimage import gaussian_filter, binary_erosion

HERE = Path(__file__).resolve().parent
SRC = HERE / "planter-original-48inch.jpg"
LREF = 55.0

# slug -> (target hex, stone finish?)
FIXES = {
    "dark-brown": ("563e37", False),
    "millstone": ("94938b", True),
    "greystone": ("b7b6b1", True),
    "sandstone": ("c4b68b", True),
    "greenstone": ("3d8274", True),
    "bluestone": ("3067a7", True),
}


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
    return np.clip(out, 0, 255), lum


def add_fine_grain(arr, lum, seed):
    """Soft granite grain: blurred noise, luminance-only, body-masked."""
    rng = np.random.default_rng(seed)
    noise = rng.standard_normal(lum.shape)
    grain = gaussian_filter(noise, sigma=1.2)
    grain = grain / grain.std() * 9.0
    grain = np.clip(grain, -25.0, 25.0)
    body = binary_erosion(lum < 250, iterations=1)
    arr = arr.copy()
    arr[body] += grain[body][..., None]
    return np.clip(arr, 0, 255)


def planter_mean(path):
    im = np.array(Image.open(path).convert("RGB")).astype(np.float64)
    lum = 0.2126 * im[..., 0] + 0.7152 * im[..., 1] + 0.0722 * im[..., 2]
    mask = lum < 250
    return tuple(float(im[..., c][mask].mean()) for c in range(3)), float(lum[mask].mean())


def build(slug, hexval, stone, seed=0):
    target = np.array([int(hexval[i:i + 2], 16) for i in (0, 2, 4)], dtype=np.float64)
    arr, lum = tint_array(target)
    if stone:
        arr = add_fine_grain(arr, lum, seed)
    out_path = HERE / f"planter-{slug}.jpg"
    Image.fromarray(arr.astype(np.uint8)).save(out_path, "JPEG", quality=92)
    mean_rgb, mean_lum = planter_mean(out_path)
    print(f"wrote {out_path.name} target #{hexval} stone={stone} "
          f"planter mean RGB {[round(v, 1) for v in mean_rgb]} lum {mean_lum:.1f}")
    im = np.array(Image.open(out_path).convert("RGB"))
    print("  corners:", [tuple(im[y, x]) for y, x in
                         [(0, 0), (0, -1), (-1, 0), (-1, -1)]])


def main():
    if len(sys.argv) >= 3:
        slug, hexval = sys.argv[1], sys.argv[2].lstrip("#")
        stone = slug in ("millstone", "greystone", "sandstone", "greenstone", "bluestone")
        build(slug, hexval, stone, seed=hash(slug) % 10000)
        return
    for i, (slug, (hexval, stone)) in enumerate(FIXES.items()):
        build(slug, hexval, stone, seed=1000 + i)


if __name__ == "__main__":
    main()
