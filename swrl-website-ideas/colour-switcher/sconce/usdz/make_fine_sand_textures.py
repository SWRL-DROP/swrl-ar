#!/usr/bin/env python3
"""Generate pre-tinted fine-sand PNGs for the Sconce USDZ set (12 standard
colours). Replicates the live shell's makeFineSandCanvas (fixed seed
123456789, LCG) in PIL, then pre-tints each colour's texture in LINEAR
space: result_linear = srgb_to_linear(grey/255) * linear_hex_channel,
sRGB-encoded back to 0-255. Output: RGB PNGs, 512x512.

The fine-sand grain is near-white (base grey 242-252, tiny darker dots),
so the tinted texture reads as the colour with a subtle grain -- the
finish Dean asked for Dec 3, 2026 ("slightly textured, not smooth").
Because Blender's USD exporter drops the authored diffuse when the input
is texture-connected, the texture must carry the colour (white diffuse
is authored afterwards by set_white_diffuse.py, same as the stones).
"""
import math
import os
import numpy as np
from PIL import Image, ImageDraw

OUT = os.path.expanduser(
    "~/workspace/your_files/swrl-website-ideas/colour-switcher/sconce/usdz/fine-sand-textures")
os.makedirs(OUT, exist_ok=True)

# The 12 standard colours (same hexes as the 20" Square viewer).
STANDARDS = {
    "black": "#21252e",
    "grey": "#929dbd",
    "dark-green": "#1c3532",
    "lime-green": "#01a14b",
    "dark-blue": "#0a2c5c",
    "recycle-blue": "#1487d8",
    "teal": "#25bfbd",
    "red": "#910a1e",
    "orange": "#b92f15",
    "dark-brown": "#563e37",
    "tan": "#ac6645",
    "magenta": "#b136a0",
}

S = 512


class LCG:
    def __init__(self, seed=123456789):
        self.s = seed

    def rnd(self):
        self.s = (self.s * 1664525 + 1013904223) & 0xFFFFFFFF
        return self.s / 4294967296.0


def make_fine_sand_grey():
    """Return a 512x512 float array of greyscale values 0-255 (untinted)."""
    rng = LCG()
    # Per-pixel sand base: grey 242 + floor(rnd*11)
    base = np.empty((S, S), dtype=np.float64)
    for y in range(S):
        for x in range(S):
            base[y, x] = 242 + math.floor(rng.rnd() * 11)
    img = Image.new("RGB", (S, S))
    px = img.load()
    arr = base.astype(np.uint8)
    for y in range(S):
        for x in range(S):
            g = int(arr[y, x])
            px[x, y] = (g, g, g)
    draw = ImageDraw.Draw(img, "RGBA")

    def dot(x, y, r, g, a):
        draw.ellipse([x - r, y - r, x + r, y + r], fill=(g, g, g, int(round(a * 255))))

    for _ in range(22000):
        dot(rng.rnd() * S, rng.rnd() * S, 0.2 + rng.rnd() * 0.3,
            185 + math.floor(rng.rnd() * 55), 0.25 + rng.rnd() * 0.25)
    for _ in range(3000):
        dot(rng.rnd() * S, rng.rnd() * S, 0.2 + rng.rnd() * 0.2,
            150 + math.floor(rng.rnd() * 50), 0.3 + rng.rnd() * 0.2)
    return np.asarray(img).astype(np.float64)  # float64 HxWx3, 0-255


def srgb_to_linear(c):
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


def linear_to_srgb(c):
    return np.where(c <= 0.0031308, c * 12.92, 1.055 * np.power(np.maximum(c, 0.0), 1 / 2.4) - 0.055)


def hex_to_linear(hexstr):
    h = hexstr.lstrip("#")
    out = []
    for i in (0, 2, 4):
        c = int(h[i:i + 2], 16) / 255.0
        out.append(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4)
    return np.array(out, dtype=np.float64)


grey = make_fine_sand_grey()
print("untinted grey mean:", float(grey.mean()))
for slug, hexstr in STANDARDS.items():
    lin_hex = hex_to_linear(hexstr)
    lin = srgb_to_linear(grey / 255.0) * lin_hex  # broadcast per channel
    srgb = np.clip(np.rint(linear_to_srgb(lin) * 255.0), 0, 255).astype(np.uint8)
    path = os.path.join(OUT, f"fine-sand-{slug}.png")
    Image.fromarray(srgb, "RGB").save(path)
    mean = srgb.reshape(-1, 3).mean(axis=0)
    print(f"{slug:13s} {hexstr} -> {path}  mean RGB=({mean[0]:.1f},{mean[1]:.1f},{mean[2]:.1f})")
print("done")
