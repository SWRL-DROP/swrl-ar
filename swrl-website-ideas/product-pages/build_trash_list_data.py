#!/usr/bin/env python3
"""Extract the 7 trash list-card fields from Products.csv into JSON.

Mirrors build_planter_list_data.py. Card fields per product (all straight
from the CMS):
  title      - plain title WITH the dash, e.g. "3000 Model - In-Ground Trash Can"
  url        - live product-page URL (raw CSV value, dashes kept for steel skirting)
  img        - primary photo, /v1/fit/ 600x450
  img_sm     - primary photo, /v1/fit/ 320x240 (list rows)
  capacity   - e.g. "300 gal" (from Description bullets, via parse_trash_specs)
  dimensions - e.g. "8 ft tall × 30\" dia." (same source)
  buried     - e.g. "5 ft" (same source; "" when absent)
  prodno     - e.g. "3001-SCNEW / 3001-SFNEW"
  sort       - CMS sort order
  is_skirting - True for the two skirting products (thin rows: no spec line)
"""
import csv
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import build_trash_pages as btp

CSV_PATH = Path.home() / "workspace/user/files/Products.csv"
OUT = Path(__file__).parent / "trash-list-data.json"


def main():
    with open(CSV_PATH, encoding="utf-8-sig", newline="") as f:
        rows = list(csv.DictReader(f))
    trash = [btp.build_trash_product(r) for r in rows
             if (r.get("Product Type") or "") == "Trash Container"]
    trash.sort(key=lambda p: p["sort"])
    cards = []
    for p, r in zip(trash, sorted(
            [x for x in rows if (x.get("Product Type") or "") == "Trash Container"],
            key=lambda x: int(x.get("Sort Order") or 999))):
        base, _mid = btp.wix_image_url(r.get("Image") or "")
        filename = (r.get("Image") or "").split("/")[-1].split("#")[0] if base else ""
        specs = dict(p["specs"])
        cards.append({
            "title": p["title"],
            "url": p["url"],
            "img": btp.sized_url(base, filename, 600, 450) if base else "",
            "img_sm": btp.sized_url(base, filename, 320, 240) if base else "",
            "capacity": specs.get("Capacity", ""),
            "dimensions": specs.get("Dimensions", ""),
            "buried": specs.get("Buried depth", ""),
            "prodno": p["product_no"],
            "sort": p["sort"],
            "is_skirting": p["is_skirting"],
        })
    OUT.write_text(json.dumps(cards, indent=2), encoding="utf-8")
    print(f"wrote {OUT} ({len(cards)} trash products)")
    for c in cards:
        print(f"  {c['sort']:>2} {c['title']:<42} {c['capacity']} | {c['dimensions']} | {c['buried']} | {c['prodno']}")


if __name__ == "__main__":
    main()
