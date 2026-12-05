#!/usr/bin/env python3
"""Create transparent logo PNGs from the Sybertech header logo JPG.
- logo-black.png : original colours (black SYBERTECH + olive subtitle),
  white background removed -> transparent, for the watermark.
- logo-white.png : all ink recoloured white, white background removed ->
  transparent white logo, for the green end card.
Alpha is derived from luminance so anti-aliased edges stay smooth.
Also trims to the content bounding box."""
from PIL import Image
import os

V4 = "/home/hatch/workspace/your_files/swrl-website-ideas/.hero-v2/v4"
SRC = os.path.join(V4, "logo-header.jpg")

im = Image.open(SRC).convert("RGB")
w, h = im.size
print("source:", im.size)

# luminance 0..255
gray = im.convert("L")
px = gray.load()
rgb = im.load()

# alpha: white (lum>=250) -> 0, dark (lum<=200) -> 255, smooth ramp between
def alpha_for(lum):
    if lum >= 250:
        return 0
    if lum <= 200:
        return 255
    return int(255 * (250 - lum) / 50.0)

black = Image.new("RGBA", (w, h), (0, 0, 0, 0))
white = Image.new("RGBA", (w, h), (0, 0, 0, 0))
bp, wp = black.load(), white.load()
minx, miny, maxx, maxy = w, h, -1, -1
for y in range(h):
    for x in range(w):
        a = alpha_for(px[x, y])
        if a > 0:
            r, g, b = rgb[x, y]
            bp[x, y] = (r, g, b, a)
            wp[x, y] = (255, 255, 255, a)
            if x < minx: minx = x
            if x > maxx: maxx = x
            if y < miny: miny = y
            if y > maxy: maxy = y

print("content bbox:", minx, miny, maxx, maxy)
pad = 12
minx, miny = max(0, minx - pad), max(0, miny - pad)
maxx, maxy = min(w - 1, maxx + pad), min(h - 1, maxy + pad)
black = black.crop((minx, miny, maxx + 1, maxy + 1))
white = white.crop((minx, miny, maxx + 1, maxy + 1))
print("trimmed:", black.size)
black.save(os.path.join(V4, "logo-black.png"))
white.save(os.path.join(V4, "logo-white.png"))
print("wrote logo-black.png and logo-white.png")
