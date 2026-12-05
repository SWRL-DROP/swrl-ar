"""Surgical Hub JSON update: 36" Bowl Planter AR wiring (Dec 5, 2026).
Updates website-hub-data.json in place:
 1. Planter dynamic shell size 224020 -> 224671 + note (36" Bowl wired Dec 5, 2026)
 2. build_dynamic_page.py size 70965 -> 71616
 3. Add 19 entries to 'Colour switcher' after the 54" ZIP: 36" GLB + 17 USDZ + ZIP
Nothing else is touched (no blind regeneration; enriched notes preserved).
"""
import json, os

PATH = os.path.expanduser(
    "~/workspace/goals/swrl-com-planter-product-pages/files/"
    "swrl-website-ideas/website-hub-data.json")
BASE36 = os.path.expanduser(
    "~/workspace/your_files/swrl-website-ideas/colour-switcher/36-inch-bowl")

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
assert e["size"] == 224020, e["size"]
e["size"] = 224671
e["note"] = ("Live page \u2014 renders the current product from the CMS dataset; "
             "3D + AR picker for modelled products (Dec 3, 2026); "
             "54\" Rectangular wired Dec 5, 2026; "
             "36\" Bowl Planter wired Dec 5, 2026")

# 2. Generator
g, e = find_entry("build_dynamic_page.py")
assert e["size"] == 70965, e["size"]
e["size"] = 71616

# 3. Colour switcher group: insert after the 54" ZIP entry
colour_group = next(g for g in groups if g.get("title") == "Colour switcher")
items = colour_group["entries"]
idx = next(i for i, e in enumerate(items)
           if e.get("file") == "planter-54in-rectangular-usdz-colours.zip")
assert items[idx]["size"] == 19242571

COLOURS = [
    ("black", "Black"), ("grey", "Grey"), ("dark-green", "Dark Green"),
    ("lime-green", "Lime Green"), ("dark-blue", "Dark Blue"),
    ("recycle-blue", "Recycle Blue"), ("teal", "Teal"), ("red", "Red"),
    ("orange", "Orange"), ("dark-brown", "Dark Brown"), ("tan", "Tan"),
    ("magenta", "Magenta"), ("greystone", "Greystone"),
    ("sandstone", "Sandstone"), ("millstone", "Millstone"),
    ("greenstone", "Greenstone"), ("bluestone", "Bluestone"),
]

new_entries = [{
    "file": "planter-36in-bowl-uv.glb",
    "name": "36\" Bowl Planter 3D model with UVs (GLB)",
    "note": ("Same 36\" Bowl Planter model with box-projection UVs added (TEXCOORD_0) "
             "so stone-finish textures can map onto it. Hosted on Wix \u2014 the "
             "dynamic page AR card points at this file's URL. This copy is the backup."),
    "path": "your_files/swrl-website-ideas/colour-switcher/36-inch-bowl/planter-36in-bowl-uv.glb",
    "size": 1321268,
}]

for slug, label in COLOURS:
    fname = f"planter-36in-bowl-{slug}.usdz"
    fpath = os.path.join(BASE36, "usdz", fname)
    new_entries.append({
        "file": fname,
        "name": f"36\" Bowl Planter AR model \u2014 {label} (USDZ)",
        "path": f"your_files/swrl-website-ideas/colour-switcher/36-inch-bowl/usdz/{fname}",
        "size": os.path.getsize(fpath),
    })

new_entries.append({
    "file": "planter-36in-bowl-usdz-colours.zip",
    "name": "36\" Bowl Planter AR models \u2014 17 colours (ZIP)",
    "note": ("All 17 colour USDZ files for iPhone AR, built Dec 5, 2026 with "
             "their texture images stored uncompressed \u2014 drop onto the "
             "existing Netlify site. MD5 359e421fa36ebc7093f8b872a7bde68c."),
    "path": "your_files/swrl-website-ideas/colour-switcher/36-inch-bowl/planter-36in-bowl-usdz-colours.zip",
    "size": 28009707,
})

before = sum(len(g["entries"]) for g in groups)
items[idx + 1:idx + 1] = new_entries
after = sum(len(g["entries"]) for g in groups)
assert after == before + 19, (before, after)
data["updated"] = "2026-12-05"

with open(PATH, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=1)
    f.write("\n")

print(f"entries: {before} -> {after} (+19)")
print("shell 224671, generator 71616, 36in GLB 1321268, 36in ZIP 28009707")
print("36in USDZ total:", sum(e["size"] for e in new_entries[1:18]))
