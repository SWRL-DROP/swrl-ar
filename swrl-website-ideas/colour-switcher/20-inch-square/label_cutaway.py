#!/usr/bin/env python3
"""Add leader-line labels to the cutaway render, in the style of Dean's
reference cutaway (bold labels, thin leader lines, white background).

Reads 3d-renders/render-cutaway.png (already composited on white) and
cutaway-anchors.json (pixel coords in the 1000x1000 render).
Writes 3d-renders/render-cutaway-labelled.png.

Layout (matching the reference): Filling Tube top-left, Soil top-right,
Water Reservoir bottom-left, Centre Pocket (Wick Column) bottom-right.
"""
import json
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).resolve().parent
IMG = HERE / "3d-renders" / "render-cutaway.png"
ANCHORS = HERE / "cutaway-anchors.json"
OUT = HERE / "3d-renders" / "render-cutaway-labelled.png"

FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
SIZE = 34
INK = (26, 26, 26)
LINE = (60, 60, 60)

# label: (lines, x, y, align, leader_start)
LABELS = {
    "filling_tube": (["Filling", "Tube"], 28, 88, "left", (172, 122)),
    "soil": (["Soil"], 972, 88, "right", (880, 108)),
    "water": (["Water", "Reservoir"], 28, 868, "left", (196, 898)),
    "pocket": (["Centre Pocket", "(Wick Column)"], 972, 868, "right", (796, 898)),
}


def main():
    im = Image.open(IMG).convert("RGB")
    anchors = json.loads(ANCHORS.read_text())
    font = ImageFont.truetype(FONT, SIZE)
    draw = ImageDraw.Draw(im)
    line_h = int(SIZE * 1.15)
    for key, (lines, x, y, align, start) in LABELS.items():
        ax, ay = anchors[key][0], anchors[key][1]
        # draw the text block
        widths = [draw.textlength(t, font=font) for t in lines]
        for i, t in enumerate(lines):
            tx = x if align == "left" else x - widths[i]
            draw.text((tx, y + i * line_h), t, font=font, fill=INK)
        # leader line + anchor dot
        draw.line([start, (ax, ay)], fill=LINE, width=2)
        r = 5
        draw.ellipse([ax - r, ay - r, ax + r, ay + r], fill=LINE)
    im.save(OUT, "PNG")
    print("wrote", OUT, im.size)


if __name__ == "__main__":
    main()
