#!/usr/bin/env python3
"""Render product text blocks (name + one-liner) as transparent PNGs with a
strong, soft drop shadow, so the text floats over the white product shots
and reads clearly. Each line gets a blurred black shadow offset down-right.
Output: text-bulb.png, text-dog.png, text-ez.png in the v4 folder."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os

V4 = "/home/hatch/workspace/your_files/swrl-website-ideas/.hero-v2/v4"
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
GOLD = (0xF4, 0xAF, 0x00)
WHITE = (255, 255, 255)
# shadow: black, blurred, offset, fairly opaque so white text reads on white
SHADOW_BLUR = 12
SHADOW_DX, SHADOW_DY = 7, 9
SHADOW_ALPHA = 215  # out of 255
LINE_GAP = 22       # between name and one-liner
WRAP_GAP = 6        # between wrapped one-liner lines

PRODUCTS = {
    "bulb": [("Bulb Eater", 68, WHITE),
             ("Crushes fluorescent bulbs", 48, GOLD),
             ("for safe recycling", 48, GOLD)],
    "dog": [("Dog House Stations", 68, WHITE),
            ("Dog waste bags, always on hand", 48, GOLD)],
    "ez": [("E-Z Reacher", 68, WHITE),
           ("Grab litter without bending down", 48, GOLD)],
}

def render_line(text, size, color):
    """Return a transparent RGBA image of one text line with soft shadow."""
    font = ImageFont.truetype(FONT, size)
    # measure
    tmp = Image.new("RGBA", (10, 10))
    d = ImageDraw.Draw(tmp)
    bbox = d.textbbox((0, 0), text, font=font)
    w, h = bbox[2] - bbox[0], bbox[3] - bbox[1]
    pad = SHADOW_BLUR * 2 + max(SHADOW_DX, SHADOW_DY) + 8
    img = Image.new("RGBA", (w + pad * 2, h + pad * 2), (0, 0, 0, 0))
    # shadow layer: black text, blurred, offset
    sh = Image.new("RGBA", img.size, (0, 0, 0, 0))
    ds = ImageDraw.Draw(sh)
    ds.text((pad - bbox[0], pad - bbox[1]), text, font=font,
            fill=(0, 0, 0, SHADOW_ALPHA))
    sh = sh.filter(ImageFilter.GaussianBlur(SHADOW_BLUR))
    img.alpha_composite(sh, (SHADOW_DX, SHADOW_DY))
    # main text on top
    d2 = ImageDraw.Draw(img)
    d2.text((pad - bbox[0], pad - bbox[1]), text, font=font,
            fill=color + (255,))
    return img

for key, lines in PRODUCTS.items():
    rendered = [render_line(t, s, c) for t, s, c in lines]
    # total height: sum of line heights + gaps (gap after name, wrap gap between one-liner lines)
    gaps = []
    for i in range(len(lines) - 1):
        gaps.append(WRAP_GAP if i > 0 else LINE_GAP)
    total_h = sum(r.size[1] for r in rendered) + sum(gaps)
    max_w = max(r.size[0] for r in rendered)
    canvas = Image.new("RGBA", (max_w, total_h), (0, 0, 0, 0))
    y = 0
    for i, r in enumerate(rendered):
        x = (max_w - r.size[0]) // 2
        canvas.alpha_composite(r, (x, y))
        y += r.size[1]
        if i < len(gaps):
            y += gaps[i]
    # trim fully-transparent borders
    bbox = canvas.getbbox()
    canvas = canvas.crop(bbox)
    out = os.path.join(V4, "text-{}.png".format(key))
    canvas.save(out)
    print("{}: {} ({} lines)".format(out, canvas.size, len(lines)))
    # report the widest text line (excluding shadow pad) for layout
    for (t, s, c), r in zip(lines, rendered):
        print("   {}pt {!r} -> line img {}".format(s, t, r.size))
