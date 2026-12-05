#!/usr/bin/env python3
"""Extract the 14 planter list-card fields from Products.csv into JSON.

Card fields per product (all straight from the CMS):
  title  - display title, e.g. 54" Rectangular
  url    - live product-page URL
  img    - primary photo, /v1/fit/ 600x450
  img_sm - primary photo, /v1/fit/ 320x240 (row layout)
  dims   - [[label, value], ...] from the Length field (Diameter for rounds)
  gal    - water storage, US gallons line (CMS field values, as on the live list)
  litres - water storage, litres line
  soil   - soil capacity value, e.g. 8.60 Cubic Feet of Soil
  prodno - product numbers, e.g. 6054RE-SC / 6054RE-SF
  sort   - CMS sort order
"""
import csv
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import build_product_pages as bpp

CSV_PATH = Path.home() / "workspace/user/files/Products.csv"
OUT = Path(__file__).parent / "planter-list-data.json"


def parse_dims(length_field):
    dims = []
    for line in (length_field or "").split("\n"):
        line = line.strip()
        if not line:
            continue
        m = re.match(r"([^:]+):\s*(.+)", line)
        if m:
            dims.append([m.group(1).strip(), m.group(2).strip()])
    return dims


def main():
    with open(CSV_PATH, encoding="utf-8-sig", newline="") as f:
        rows = list(csv.DictReader(f))
    planters = [r for r in rows if (r.get("Product Type") or "") == "Planter"]
    planters.sort(key=lambda r: int(r.get("Sort Order") or 99))
    cards = []
    for r in planters:
        title = bpp.display_title(r["Title"])
        url = bpp.SITE + (r.get("Self Watering Planters Products (Title)") or "").strip()
        base, _mid = bpp.wix_image_url(r.get("Image") or "")
        filename = (r.get("Image") or "").split("/")[4].split("#")[0] if base else ""
        img = bpp.sized_url(base, filename, 600, 450) if base else ""
        img_sm = bpp.sized_url(base, filename, 320, 240) if base else ""
        water_lines = [ln.strip() for ln in (r.get("Water Storage") or "").split("\n") if ln.strip()]
        gal = water_lines[1] if len(water_lines) > 1 else ""
        litres = water_lines[2] if len(water_lines) > 2 else ""
        soil = re.sub(r"^Soil Capacity:\s*", "", r.get("Soil Capacity") or "").strip()
        prodno = re.sub(r"^Product #\s*", "", r.get("Product #") or "").strip()
        cards.append({
            "title": title,
            "url": url,
            "img": img,
            "img_sm": img_sm,
            "dims": parse_dims(r.get("Length")),
            "gal": gal,
            "litres": litres,
            "soil": soil,
            "prodno": prodno,
            "sort": int(r.get("Sort Order") or 99),
        })
    OUT.write_text(json.dumps(cards, indent=2), encoding="utf-8")
    print(f"wrote {OUT} ({len(cards)} planters)")
    for c in cards:
        print(f"  {c['sort']:>2} {c['title']:<22} {c['gal']} / {c['litres']} | {c['soil']} | {c['prodno']}")


if __name__ == "__main__":
    main()
