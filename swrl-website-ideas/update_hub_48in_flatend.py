"""Surgical Hub JSON update: 48" Flat End AR wiring (Dec 5, 2026).
Updates website-hub-data.json in place:
 1. Planter dynamic shell size 224671 -> 225261 + note (48" Flat End wired Dec 5, 2026)
 2. build_dynamic_page.py size 71616 -> 72206
 3. Add 18 entries to 'Colour switcher' after the 36" Bowl ZIP: 17 USDZ + ZIP
    (the 48" Flat End UV GLB entry already exists from the Dec 5 54" sync)
Nothing else is touched (no blind regeneration; enriched notes preserved).
"""
import json, os

PATH = os.path.expanduser(
    "~/workspace/goals/swrl-com-planter-product-pages/files/"
    "swrl-website-ideas/website-hub-data.json")
BASE48 = os.path.expanduser(
    "~/workspace/your_files/swrl-website-ideas/colour-switcher/48-inch-flat-end")

with open(PATH, encoding="utf-8") as f:
    data = json.load(f)

groups = data["groups"]
def find_entry(fname):
    for g in groups:
        for e in g["entries"]:
            if e.get("file") == fname:
                return g, e
    raise KeyError(fname)

# 1. Shell
g, e = find_entry("product-page-dynamic.html")
assert e["size"] == 224671, e["size"]
e["size"] = 225261
e["note"] = ("Live page \u2014 renders the current product from the CMS dataset; "
             "3D + AR picker for modelled products (Dec 3, 2026); "
             "54\" Rectangular wired Dec 5, 2026; "
             "36\" Bowl Planter wired Dec 5, 2026; "
             "48\" Flat End wired Dec 5, 2026")

# 2. Generator
g, e = find_entry("build_dynamic_page.py")
assert e["size"] == 71616, e["size"]
e["size"] = 72206

# 3. Colour switcher group: insert after the 36" Bowl ZIP entry
colour_group = next(g for g in groups if g.get("title") == "Colour switcher")
items = colour_group["entries"]
idx = next(i for i, e in enumerate(items)
           if e.get("file") == "planter-36in-bowl-usdz-colours.zip")
assert items[idx]["size"] == 28009707

# Sanity: the flat-end UV GLB entry already exists (added in the 54" sync)
g48, e48 = find_entry("planter-48in-flat-end-uv.glb")
assert e48["size"] == 737244, e48["size"]

COLOURS = [
    ("black", "Black"), ("grey", "Grey"), ("dark-green", "Dark Green"),
    ("lime-green", "Lime Green"), ("dark-blue", "Dark Blue"),
    ("recycle-blue", "Recycle Blue"), ("teal", "Teal"), ("red", "Red"),
    ("orange", "Orange"), ("dark-brown", "Dark Brown"), ("tan", "Tan"),
    ("magenta", "Magenta"), ("greystone", "Greystone"),
    ("sandstone", "Sandstone"), ("millstone", "Millstone"),
    ("greenstone", "Greenstone"), ("bluestone", "Bluestone"),
]

new_entries = []
for slug, label in COLOURS:
    fname = f"planter-48in-flat-end-{slug}.usdz"
    fpath = os.path.join(BASE48, "usdz", fname)
    new_entries.append({
        "file": fname,
        "name": f"48\" Flat End AR model \u2014 {label} (USDZ)",
        "path": f"your_files/swrl-website-ideas/colour-switcher/48-inch-flat-end/usdz/{fname}",
        "size": os.path.getsize(fpath),
    })

new_entries.append({
    "file": "planter-48in-flat-end-usdz-colours.zip",
    "name": "48\" Flat End AR models \u2014 17 colours (ZIP)",
    "note": ("All 17 colour USDZ files for iPhone AR, built Dec 5, 2026 with "
             "their texture images stored uncompressed \u2014 drop onto the "
             "existing Netlify site. MD5 a79219954e380847ceb4569f83bf4bd6."),
    "path": "your_files/swrl-website-ideas/colour-switcher/48-inch-flat-end/planter-48in-flat-end-usdz-colours.zip",
    "size": 18425410,
})

before = sum(len(g["entries"]) for g in groups)
items[idx + 1:idx + 1] = new_entries
after = sum(len(g["entries"]) for g in groups)
assert after == before + 18, (before, after)
data["updated"] = "2026-12-05"

with open(PATH, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=1)
    f.write("\n")

print(f"entries: {before} -> {after} (+18)")
print("shell 225261, generator 72206, 48in ZIP 18425410")
print("48in USDZ total:", sum(e["size"] for e in new_entries[:17]))
