#!/usr/bin/env python3
"""Generate pre-tinted stone speckle PNGs for the Mill 3000 trash-can USDZ set.

Copy of the 20" Square generator (same fixed-seed grain recipe), re-tinted
to the TRASH-CAN chart hexes (task spec, Dec 3 2026) — the 20" PNGs are
tinted to that viewer's darker stone hexes and must NOT be reused here.
Output: RGB PNGs, 512x512, in trash-can/stone-textures/.
"""
import math
import os
import numpy as np
from PIL import Image, ImageDraw

OUT = os.path.expanduser(
    "~/workspace/your_files/swrl-website-ideas/colour-switcher/trash-can/stone-textures")
os.makedirs(OUT, exist_ok=True)

STONES = {
    "greystone": "#b7b6b1",
    "sandstone": "#c4b68b",
    "millstone": "#94938b",
    "greenstone": "#3d8274",
    "bluestone": "#3067a7",
}

S = 512


class LCG:
    def __init__(self, seed=987654321):
        self.s = seed

    def rnd(self):
        self.s = (self.s * 1664525 + 1013904223) & 0xFFFFFFFF
        return self.s / 4294967296.0


def make_stone_grey():
    """Return a 512x512 float array of greyscale values 0-255 (the untinted grain)."""
    rng = LCG()
    # Per-pixel sand base: grey 232 + floor(rnd*23)
    base = np.empty((S, S), dtype=np.float64)
    for y in range(S):
        for x in range(S):
            base[y, x] = 232 + math.floor(rng.rnd() * 23)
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

    for _ in range(16000):
        dot(rng.rnd() * S, rng.rnd() * S, 0.3 + rng.rnd() * 0.5,
            150 + math.floor(rng.rnd() * 85), 0.35 + rng.rnd() * 0.35)
    for _ in range(800):
        dot(rng.rnd() * S, rng.rnd() * S, 0.7 + rng.rnd() * 0.5,
            120 + math.floor(rng.rnd() * 80), 0.35 + rng.rnd() * 0.3)
    for _ in range(2000):
        dot(rng.rnd() * S, rng.rnd() * S, 0.3 + rng.rnd() * 0.3,
            95 + math.floor(rng.rnd() * 40), 0.4 + rng.rnd() * 0.3)
    # 10 faint blotches: radial gradient rgba(200,200,200,0.04) -> transparent
    arr = np.asarray(img).astype(np.float64)
    for _ in range(10):
        cx, cy, r = rng.rnd() * S, rng.rnd() * S, 50 + rng.rnd() * 40
        x0, x1 = max(0, int(cx - r) - 1), min(S, int(cx + r) + 2)
        y0, y1 = max(0, int(cy - r) - 1), min(S, int(cy + r) + 2)
        yy, xx = np.mgrid[y0:y1, x0:x1]
        d = np.sqrt((xx - cx) ** 2 + (yy - cy) ** 2) / r
        fall = np.clip(1.0 - d, 0.0, 1.0)
        a = 0.04 * fall  # alpha of the 200-grey overlay
        region = arr[y0:y1, x0:x1]
        arr[y0:y1, x0:x1] = region * (1 - a[..., None]) + 200.0 * a[..., None]
    return arr  # float64 HxWx3, 0-255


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


grey = make_stone_grey()
print("untinted grey mean:", float(grey.mean()))
for slug, hexstr in STONES.items():
    lin_hex = hex_to_linear(hexstr)
    lin = srgb_to_linear(grey / 255.0) * lin_hex  # broadcast per channel
    srgb = np.clip(np.rint(linear_to_srgb(lin) * 255.0), 0, 255).astype(np.uint8)
    path = os.path.join(OUT, f"stone-{slug}.png")
    Image.fromarray(srgb, "RGB").save(path)
    mean = srgb.reshape(-1, 3).mean(axis=0)
    print(f"{slug:10s} {hexstr} -> {path}  mean RGB=({mean[0]:.1f},{mean[1]:.1f},{mean[2]:.1f})")
print("done")
