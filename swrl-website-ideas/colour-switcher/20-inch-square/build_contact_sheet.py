#!/usr/bin/env python3
"""Build a labelled contact sheet of the 17 3D renders.

Reads colours.json (same overrides as build_3d_renders.py) and the
render-<slug>.png files in 3d-renders/, lays them out 5 across x 4 rows
with the colour name under each.

Usage: python3 build_contact_sheet.py
Output: 3d-renders/render-contact-sheet.jpg
"""
import json
from pathlib import Path

from PIL import Image, ImageDraw

HERE = Path(__file__).resolve().parent
COLOURS_JSON = Path("/home/hatch/workspace/goals/swrl-com-planter-product-pages/files/"
                    "swrl-website-ideas/colour-switcher/colours.json")
OUT = HERE / "3d-renders"

OVERRIDES = {
    "dark-brown": "563e37",
    "millstone": "736b6d",  # darkened again Dec 2, 2026 per Dean (was #7d7577)
    "sandstone": "bf9d80",  # darkened Dec 2, 2026 per Dean (was #cdaa8d)
    "greystone": "9c9b96",  # darkened Dec 2, 2026 per Dean (was #b7b6b1)
    "orange": "b92f15",  # toned down Dec 2, 2026 per Dean (was #e42c0f)
}

CELL = 400
LABEL = 36
COLS = 5


def main():
    colours = json.loads(COLOURS_JSON.read_text())
    for c in colours:
        c["hex"] = OVERRIDES.get(c["slug"], c["hex"])
    rows = (len(colours) + COLS - 1) // COLS
    sheet = Image.new("RGB", (COLS * CELL, rows * (CELL + LABEL)), (255, 255, 255))
    d = ImageDraw.Draw(sheet)
    for i, c in enumerate(colours):
        p = OUT / f"render-{c['slug']}.png"
        if not p.exists():
            print("MISSING:", p.name)
            continue
        im = Image.open(p).convert("RGB").resize((CELL, CELL), Image.LANCZOS)
        x = (i % COLS) * CELL
        y = (i // COLS) * (CELL + LABEL)
        sheet.paste(im, (x, y))
        d.text((x + 8, y + CELL + 10), f"{c['name']}  #{c['hex']}", fill=(0, 0, 0))
    out = OUT / "render-contact-sheet.jpg"
    sheet.save(out, "JPEG", quality=90)
    print("saved", out, sheet.size)


if __name__ == "__main__":
    main()
