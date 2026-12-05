#!/usr/bin/env python3
"""Recolour the 48\" Flat End planter, v2 -- shading-preserving method.

Why v2: the v1 luminance remap stretched the black source photo's narrow
brightness range, so the photo's own uneven lighting became uneven tint.
Measured Nov 30, 2026 on the source: body mean lum 60, but left third 48
vs right third 72 -- a 40% light falloff across the face. v1 greystone
kept it (left 157 vs right 185). The tint looked blotchy side to side.

v2 fixes it at the root instead of tinting shaded pixels directly:
  1. Denoise: 3x3 median filter (edge-preserving, kills JPEG specks).
  2. Flatten the lighting: estimate the large-scale shading field as a
     masked Gaussian blur of L* (sigma 60) and divide out most of it
     (K_GRAD=0.75), keeping the fine modelling (rim, feet, face detail).
     The planter keeps its exact shape and shading character, minus the
     uneven light falloff.
  3. Colourise in CIELAB: keep the flattened L* (the planter's own light
     and shadow), set a*/b* to the target colour, tapering chroma toward
     the extremes so highlights stay neutral-white and deep shadows stay
     neutral-dark -- the way real paint behaves. No kinked piecewise map,
     no white-wash of the bright side.
  4. Stone finishes get the same fine soft grain as v1 (sigma 1.2,
     std 9, clipped +/-25, body-masked, luminance-only).

Same target hexes as v1 (Dark Brown #563e37, Millstone #94938b, rest from
colours.json) -- same colours, same planter, even tinting.

Outputs go to v2/ beside this script; v1 files are left untouched until
Dean approves the new method.

Usage:
  python3 recolour_48flatend_v2.py           # rebuild all 17 tints to v2/
  python3 recolour_48flatend_v2.py greystone # one tint, to v2/
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter
from scipy.ndimage import gaussian_filter

HERE = Path(__file__).resolve().parent
SRC = HERE / "planter-original-48inch.jpg"
OUT = HERE / "v2"
COLOURS = json.loads((HERE.parent / "colours.json").read_text())

K_GRAD = 0.75      # fraction of large-scale lighting gradient removed
CONTRAST = 0.9     # how much of the fine lightness variation to keep
GRAIN_STD = 9.0
GRAIN_CLIP = 25.0

STONE = {"greystone", "sandstone", "millstone", "greenstone", "bluestone"}
OVERRIDES = {
    "dark-brown": "563e37",  # chart #2a2420 superseded Nov 17, 2026
    # Nov 30, 2026: chart hexes are cooler/greener than the real stone --
    # measured on the real photos (54" Millstone original a=+2.81, 42" Round
    # Millstone original a=+2.76; round-end Sandstone photo a=+7.91). The
    # chart targets read "silvery" (a<0). These targets are matched to the
    # real photos' hue: millstone LAB(60,+3.5,0), sandstone LAB(72,+8.5,+20).
    "millstone": "978f91",
    "sandstone": "cdaa8d",
}


# --- colour space helpers (sRGB D65) ---------------------------------------
def _srgb_to_linear(c):
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


def _linear_to_srgb(c):
    return np.where(c <= 0.0031308, 12.92 * c, 1.055 * c ** (1 / 2.4) - 0.055)


def rgb2lab(rgb):
    """rgb: float array [..., 3] in 0..255 -> LAB (L 0..100)."""
    lin = _srgb_to_linear(rgb / 255.0)
    m = np.array([[0.4124, 0.3576, 0.1805],
                  [0.2126, 0.7152, 0.0722],
                  [0.0193, 0.1192, 0.9505]])
    xyz = lin @ m.T
    xyz = xyz / np.array([0.95047, 1.0, 1.08883])
    f = np.where(xyz > 0.008856, xyz ** (1 / 3), 7.787 * xyz + 16 / 116)
    lab = np.empty_like(xyz)
    lab[..., 0] = 116 * f[..., 1] - 16
    lab[..., 1] = 500 * (f[..., 0] - f[..., 1])
    lab[..., 2] = 200 * (f[..., 1] - f[..., 2])
    return lab


def lab2rgb(lab):
    """LAB (L 0..100) -> rgb float array [..., 3] in 0..255."""
    fy = (lab[..., 0] + 16) / 116
    fx = fy + lab[..., 1] / 500
    fz = fy - lab[..., 2] / 200
    xyz = np.stack([fx, fy, fz], axis=-1)
    xyz = np.where(xyz ** 3 > 0.008856, xyz ** 3, (xyz - 16 / 116) / 7.787)
    xyz = xyz * np.array([0.95047, 1.0, 1.08883])
    m = np.array([[3.2406, -1.5372, -0.4986],
                  [-0.9689, 1.8758, 0.0415],
                  [0.0557, -0.2040, 1.0570]])
    lin = xyz @ m.T
    rgb = _linear_to_srgb(np.clip(lin, 0, 1)) * 255.0
    return rgb


def hex_to_lab(hexval):
    hexval = hexval.lstrip("#")
    rgb = np.array([int(hexval[i:i + 2], 16) for i in (0, 2, 4)], dtype=np.float64)
    return rgb2lab(rgb.reshape(1, 1, 3))[0, 0]


# --- pipeline ---------------------------------------------------------------
def masked_blur(values, mask, sigma):
    num = gaussian_filter(values * mask, sigma)
    den = gaussian_filter(mask.astype(np.float64), sigma)
    return num / np.maximum(den, 1e-6)


def chroma_taper(L):
    """1.0 in the mid-tones, fading toward neutral at the extremes."""
    c = np.ones_like(L)
    low = L < 25
    c[low] = 0.25 + 0.75 * (np.clip(L[low], 5, 25) - 5) / 20.0
    high = L > 75
    c[high] = 1.0 - 0.85 * (np.clip(L[high], 75, 95) - 75) / 20.0
    return c


def build(slug, hexval, stone, seed):
    src = Image.open(SRC).convert("RGB")
    src = src.filter(ImageFilter.MedianFilter(3))
    rgb = np.array(src).astype(np.float64)
    lum = 0.2126 * rgb[..., 0] + 0.7152 * rgb[..., 1] + 0.0722 * rgb[..., 2]
    body = lum < 250
    lab = rgb2lab(rgb)
    L = lab[..., 0]

    # 1. flatten the large-scale lighting gradient, keep fine modelling
    shading = masked_blur(L, body, sigma=60)
    mean_s = shading[body].mean()
    L_flat = L / (shading / mean_s) ** K_GRAD

    # 2. colourise: target lightness +/- the planter's own variation
    Lt, at, bt = hex_to_lab(hexval)
    L_new = Lt + (L_flat - L_flat[body].mean()) * CONTRAST
    L_new = np.clip(L_new, 4, 96)
    taper = chroma_taper(L_new)
    out_lab = np.stack([L_new, at * taper, bt * taper], axis=-1)
    out = lab2rgb(out_lab)

    # 3. fine stone grain, luminance-only, body-masked
    if stone:
        rng = np.random.default_rng(seed)
        grain = gaussian_filter(rng.standard_normal(L.shape), sigma=1.2)
        grain = grain / grain.std() * GRAIN_STD
        grain = np.clip(grain, -GRAIN_CLIP, GRAIN_CLIP)
        from scipy.ndimage import binary_erosion
        m = binary_erosion(body, iterations=1)
        out = out.copy()
        out[m] += grain[m][..., None]

    out = np.clip(out, 0, 255)
    out[~body] = 255.0  # pure white background
    OUT.mkdir(exist_ok=True)
    path = OUT / f"planter-{slug}.jpg"
    Image.fromarray(out.astype(np.uint8)).save(path, "JPEG", quality=92)

    # verification: left/right spread on the new file
    arr = np.array(Image.open(path).convert("RGB")).astype(np.float64)
    l2 = 0.2126 * arr[..., 0] + 0.7152 * arr[..., 1] + 0.0722 * arr[..., 2]
    ys, xs = np.where(l2 < 250)
    y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max()
    w = x1 - x0
    Lb = l2[y0:y1, x0:x1]
    mb = Lb < 250
    left = Lb[:, :w // 3][mb[:, :w // 3]].mean()
    right = Lb[:, 2 * w // 3:][mb[:, 2 * w // 3:]].mean()
    print(f"{slug:12s} #{hexval} stone={int(stone)} mean {Lb[mb].mean():5.0f} "
          f"left {left:5.0f} right {right:5.0f} spread {abs(left - right):4.0f}")
    return path


def main():
    targets = {}
    for c in COLOURS:
        targets[c["slug"]] = OVERRIDES.get(c["slug"], c["hex"])
    if len(sys.argv) >= 2:
        wanted = sys.argv[1:]
        targets = {k: v for k, v in targets.items() if k in wanted}
    for i, (slug, hexval) in enumerate(sorted(targets.items())):
        build(slug, hexval, slug in STONE, seed=2000 + i)


if __name__ == "__main__":
    main()
