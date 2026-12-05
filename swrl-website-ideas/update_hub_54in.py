"""Surgical Hub JSON update: 54" Rectangular AR wiring (Dec 5, 2026) + flat-end UV GLB.
Updates website-hub-data.json in place:
 1. Planter dynamic shell size 223318 -> 224020 + note (54" wired Dec 5, 2026)
 2. build_dynamic_page.py size 70263 -> 70965
 3. Add 19 entries to 'Colour switcher' after the Sconce ZIP: 54" GLB + 17 USDZ + ZIP
 4. Add flat-end UV GLB entry (737244) just before the 54" block
Nothing else is touched (no blind regeneration; enriched notes preserved).
"""
import json, os

PATH = os.path.expanduser(
    "~/workspace/goals/swrl-com-planter-product-pages/files/"
    "swrl-website-ideas/website-hub-data.json")
BASE54 = os.path.expanduser(
    "~/workspace/your_files/swrl-website-ideas/colour-switcher/54-inch-rectangular")

with open(PATH, encoding="utf-8") as f:
    data = json.load(f)

groups = data["groups"]
def find_entry(fname):
    for g in groups:
        for e in g.get("items", g.get("entries", [])):
            if e.get("file") == fname:
                return g, e
    raise KeyError(fname)

# 1. Shell
g, e = find_entry("product-page-dynamic.html")
assert e["size"] == 223318, e["size"]
e["size"] = 224020
e["note"] = ("Live page \u2014 renders the current product from the CMS dataset; "
             "3D + AR picker for modelled products (Dec 3, 2026); "
             "54\" Rectangular wired Dec 5, 2026")

# 2. Generator
g, e = find_entry("build_dynamic_page.py")
assert e["size"] == 70263, e["size"]
e["size"] = 70965

# 3/4. Colour switcher group: insert after the Sconce ZIP entry
colour_group = next(g for g in groups if g.get("title") == "Colour switcher")
items = colour_group["entries"]
idx = next(i for i, e in enumerate(items)
           if e.get("file") == "planter-sconce-usdz-colours.zip")
assert items[idx]["size"] == 18621731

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
    "file": "planter-48in-flat-end-uv.glb",
    "name": "48\" Flat End 3D model with UVs (GLB)",
    "note": ("48\" Flat End model with box-projection UVs added (TEXCOORD_0), "
             "UVs spread u -0.49..1.49 with the texture sampler set to Repeat "
             "so stone textures don't stretch on the long sides. "
             "Test page: 48in-flat-end-planter-3d-test-page."),
    "path": "your_files/swrl-website-ideas/colour-switcher/48-inch-flat-end/planter-48in-flat-end-uv.glb",
    "size": 737244,
}, {
    "file": "planter-54in-rectangular-uv.glb",
    "name": "54\" Rectangular 3D model with UVs (GLB)",
    "note": ("Same 54\" Rectangular model with box-projection UVs added (TEXCOORD_0) "
             "so stone-finish textures can map onto it. Hosted on Wix \u2014 the "
             "dynamic page AR card points at this file's URL. This copy is the backup."),
    "path": "your_files/swrl-website-ideas/colour-switcher/54-inch-rectangular/planter-54in-rectangular-uv.glb",
    "size": 879632,
}]

for slug, label in COLOURS:
    fname = f"planter-54in-rectangular-{slug}.usdz"
    fpath = os.path.join(BASE54, "usdz", fname)
    new_entries.append({
        "file": fname,
        "name": f"54\" Rectangular AR model \u2014 {label} (USDZ)",
        "path": f"your_files/swrl-website-ideas/colour-switcher/54-inch-rectangular/usdz/{fname}",
        "size": os.path.getsize(fpath),
    })

new_entries.append({
    "file": "planter-54in-rectangular-usdz-colours.zip",
    "name": "54\" Rectangular AR models \u2014 17 colours (ZIP)",
    "note": ("All 17 colour USDZ files for iPhone AR, built Dec 5, 2026 with "
             "their texture images stored uncompressed \u2014 drop onto the "
             "existing Netlify site. MD5 09143e950788500be97ae0741e56226d."),
    "path": "your_files/swrl-website-ideas/colour-switcher/54-inch-rectangular/planter-54in-rectangular-usdz-colours.zip",
    "size": 19242571,
})

before = sum(len(g.get("items", g.get("entries", []))) for g in groups)
items[idx + 1:idx + 1] = new_entries
after = sum(len(g.get("items", g.get("entries", []))) for g in groups)
assert after == before + 20, (before, after)
data["updated"] = "2026-12-05"

with open(PATH, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=1)
    f.write("\n")

print(f"entries: {before} -> {after} (+20)")
print("shell 224020, generator 70965, 54in GLB 879632, 54in ZIP 19242571, flat-end GLB 737244")
print("54in USDZ total:", sum(e["size"] for e in new_entries[2:19]))
