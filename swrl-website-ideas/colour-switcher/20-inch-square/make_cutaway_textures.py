#!/usr/bin/env python3
"""Generate image textures for the 20" Square cutaway (Dec 2, 2026 fixes).

- soil-texture.jpg: dark brown granular potting soil, matched to Dean's
  reference photo (soil sampled #281811 / #2c1a13): very dark brown base
  with dense lighter-brown granules and a few pale flecks.
- wick-texture.jpg: tan rockwool -- Dean: "more of a tan color ... small
  fibres compacted really tight". Base #C2A878 (checked against the
  reference's lit rockwool column, sampled #c48f5e, same tan family),
  with ~22,000 tiny short fibre strokes in varying tan shades, tightly
  packed, plus fine dark/light speckle for density.
- stone-speckle.png: the same greyscale sand grain as the page's canvas
  v3 texture (per-pixel sand base 232-254 + 16,000 dots + 800 grains +
  2,000 pinpoints + blotches), for the Blender Millstone verification
  still -- in Blender it multiplies the Millstone base colour, exactly
  like model-viewer's baseColorFactor x baseColorTexture.

All 512px. Soil/wick are JPEG (the glTF exporter embeds JPEG sources
as JPEG, keeping the GLB small); the speckle is PNG (greyscale, small).
UV scale is 1/24" (one tile = 24"), so 1px ~= 1.2mm -- soil grains
~0.5-1.3mm, rockwool fibres ~3-8px long, matching the reference scale.
"""
import random
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

HERE = Path(__file__).resolve().parent
OUT = HERE / "cutaway-textures"
OUT.mkdir(exist_ok=True)

S = 512


def make_soil():
    rnd = random.Random(20261202)
    img = Image.new("RGB", (S, S))
    px = img.load()
    for y in range(S):
        for x in range(S):
            # dark brown base #281811 with per-pixel variation
            v = rnd.randint(-9, 9)
            px[x, y] = (40 + v, 24 + v // 2, 17 + v // 3)
    d = ImageDraw.Draw(img, "RGBA")

    def dot(x, y, r, rgb, a):
        d.ellipse([x - r, y - r, x + r, y + r], fill=rgb + (a,))

    # dense lighter-brown granules (the visible grain in the photo)
    granule_cols = [(74, 53, 32), (90, 64, 40), (58, 42, 26),
                    (107, 78, 46), (46, 34, 20)]
    for _ in range(14000):
        c = rnd.choice(granule_cols)
        dot(rnd.random() * S, rnd.random() * S,
            0.4 + rnd.random() * 0.7, c, 130 + rnd.randint(0, 100))
    # dark clumps / voids
    for _ in range(2500):
        dot(rnd.random() * S, rnd.random() * S,
            0.5 + rnd.random() * 0.8, (18, 11, 6), 140 + rnd.randint(0, 90))
    # pale flecks (perlite-like specks in the reference soil)
    for _ in range(1200):
        c = rnd.choice([(138, 106, 68), (160, 128, 80), (110, 88, 58)])
        dot(rnd.random() * S, rnd.random() * S,
            0.3 + rnd.random() * 0.4, c, 130 + rnd.randint(0, 90))
    # a few larger soft clods
    for _ in range(60):
        x, y = rnd.random() * S, rnd.random() * S
        r = 3 + rnd.random() * 3
        d.ellipse([x - r, y - r, x + r, y + r],
                  fill=(30, 19, 11, 70))
    img = img.filter(ImageFilter.GaussianBlur(0.4))
    p = OUT / "soil-texture.jpg"
    img.convert("RGB").save(p, "JPEG", quality=88)
    print("wrote", p, p.stat().st_size, "bytes")


def make_wick():
    rnd = random.Random(20261203)
    img = Image.new("RGB", (S, S))
    px = img.load()
    base = (194, 168, 120)  # #C2A878
    for y in range(S):
        for x in range(S):
            v = rnd.randint(-8, 8)
            px[x, y] = (base[0] + v, base[1] + v, base[2] + v)
    d = ImageDraw.Draw(img, "RGBA")
    shades = [(166, 142, 94), (179, 154, 106), (208, 185, 138),
              (203, 179, 127), (143, 122, 82), (222, 200, 155),
              (154, 132, 88)]
    # tightly packed short fibre strokes, random orientation
    for _ in range(22000):
        x, y = rnd.random() * S, rnd.random() * S
        ang = rnd.random() * 3.14159
        ln = 3 + rnd.random() * 5
        dx, dy = ln * 0.5 * __import__("math").cos(ang), ln * 0.5 * __import__("math").sin(ang)
        c = rnd.choice(shades)
        d.line([x - dx, y - dy, x + dx, y + dy],
               fill=c + (90 + rnd.randint(0, 90),), width=1)
    # fine dark/light speckle for density between fibres
    for _ in range(6000):
        c = rnd.choice(shades)
        x, y = rnd.random() * S, rnd.random() * S
        d.ellipse([x - 0.5, y - 0.5, x + 0.5, y + 0.5],
                  fill=c + (120 + rnd.randint(0, 100),))
    img = img.filter(ImageFilter.GaussianBlur(0.3))
    p = OUT / "wick-texture.jpg"
    img.convert("RGB").save(p, "JPEG", quality=88)
    print("wrote", p, p.stat().st_size, "bytes")


def make_stone_speckle():
    # Same generation as the page's canvas v3 stone texture (see
    # planter-20in-square-viewer-colours.html makeStoneCanvas).
    rnd = random.Random(987654321)
    img = Image.new("RGB", (S, S))
    px = img.load()
    for y in range(S):
        for x in range(S):
            g = 232 + rnd.randint(0, 22)
            px[x, y] = (g, g, g)
    d = ImageDraw.Draw(img, "RGBA")

    def dot(x, y, r, g, a):
        d.ellipse([x - r, y - r, x + r, y + r], fill=(g, g, g, a))

    for _ in range(16000):
        dot(rnd.random() * S, rnd.random() * S, 0.3 + rnd.random() * 0.5,
            150 + rnd.randint(0, 84), int((0.35 + rnd.random() * 0.35) * 255))
    for _ in range(800):
        dot(rnd.random() * S, rnd.random() * S, 0.7 + rnd.random() * 0.5,
            120 + rnd.randint(0, 79), int((0.35 + rnd.random() * 0.3) * 255))
    for _ in range(2000):
        dot(rnd.random() * S, rnd.random() * S, 0.3 + rnd.random() * 0.3,
            95 + rnd.randint(0, 39), int((0.4 + rnd.random() * 0.3) * 255))
    p = OUT / "stone-speckle.png"
    img.save(p, "PNG")
    print("wrote", p, p.stat().st_size, "bytes")


if __name__ == "__main__":
    make_soil()
    make_wick()
    make_stone_speckle()
    print("DONE")
