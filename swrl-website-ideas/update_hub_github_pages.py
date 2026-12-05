"""Surgical Hub JSON update: GitHub Pages migration (Dec 5, 2026).
Updates website-hub-data.json in place:
 1. Planter dynamic shell size 225261 -> 225231 + note (usdzBase moved to GitHub Pages Dec 5, 2026)
 2. build_dynamic_page.py size 72206 -> 72176
 3. Mill 3000 viewer component 24178 -> 24166 + note (USDZ URL moved to GitHub Pages; GLB stays on Netlify for CORS)
 4. 20" Square AR file 15076 -> 15058 + note (USDZ base moved to GitHub Pages)
Nothing else is touched (no blind regeneration; enriched notes preserved).
"""
import json, os

PATH = os.path.expanduser(
    "~/workspace/goals/swrl-com-planter-product-pages/files/"
    "swrl-website-ideas/website-hub-data.json")

with open(PATH, encoding="utf-8") as f:
    data = json.load(f)

groups = data["groups"]
def find_entry(fname):
    for g in groups:
        for e in g["entries"]:
            if e.get("file") == fname:
                return g, e
    raise KeyError(fname)

g, e = find_entry("product-page-dynamic.html")
assert e["size"] == 225261, e["size"]
e["size"] = 225231
e["note"] = ("Live page \u2014 renders the current product from the CMS dataset; "
             "3D + AR picker for modelled products (Dec 3, 2026); "
             "54\" Rectangular wired Dec 5, 2026; "
             "36\" Bowl Planter wired Dec 5, 2026; "
             "48\" Flat End wired Dec 5, 2026; "
             "AR file addresses moved from Netlify to GitHub Pages Dec 5, 2026 "
             "(Netlify credits ran out)")

g, e = find_entry("build_dynamic_page.py")
assert e["size"] == 72206, e["size"]
e["size"] = 72176

g, e = find_entry("trash-can-mill3000-viewer-colours-ar.html")
assert e["size"] == 24178, e["size"]
e["size"] = 24166
e["note"] = ("3D viewer + colour pickers + AR for the Mill 3000 trash can. "
             "AR file moved to GitHub Pages Dec 5, 2026; the model file stays "
             "on Netlify (GitHub Pages sends no CORS header, and the on-page "
             "viewer needs it).")

g, e = find_entry("planter-20in-square-viewer-colours-ar.html")
assert e["size"] == 15076, e["size"]
e["size"] = 15058
e["note"] = ("AR button file for the 20\" Square (\"View in your space\"). "
             "AR file addresses moved from Netlify to GitHub Pages Dec 5, 2026.")

data["updated"] = "2026-12-05"

with open(PATH, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=1)
    f.write("\n")

print("entries:", sum(len(g["entries"]) for g in groups))
print("shell 225231, generator 72176, mill3000 component 24166, 20sq AR file 15058")
