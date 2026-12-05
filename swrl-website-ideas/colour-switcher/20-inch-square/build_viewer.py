#!/usr/bin/env python3
"""Build the 20" Square planter viewer HTML from the flat-end viewer
template (~/workspace/your_files/planter-3d/planter-3d-viewer.html).

Same two-part pattern: a header comment with the embed instructions and
the inlined model-viewer v4.0.0 JS (with a YOUR_GLB_URL snippet), then the
standalone preview page (CDN model-viewer + view buttons + footer).

Difference from the flat-end viewer: the standalone page ALSO uses the
YOUR_GLB_URL placeholder form instead of an embedded base64 GLB. The
20" GLB is 554,168 bytes; embedded, the file would be ~1.7 MB -- over
Wix's ~1 MB HtmlComponent cap (the flat-end GLB is only 29,548 bytes,
so its embedded file squeaks in at 999,988 bytes). To use it: upload
planter-20in-square.glb to the site's media/files and replace both
YOUR_GLB_URL occurrences with the file's URL.

Usage: python3 build_viewer.py
Output: planter-20in-square-viewer.html in this folder.
"""
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
TEMPLATE = Path("/home/hatch/workspace/your_files/planter-3d/planter-3d-viewer.html")
OUT = HERE / "planter-20in-square-viewer.html"

html = TEMPLATE.read_text()

# --- header comment: product name + GLB filename -------------------------
html = html.replace(
    'Sybertech 48" Flat End Rectangular Planter - interactive 3D viewer.',
    'Sybertech 20" Square Planter - interactive 3D viewer.',
)
html = html.replace(
    "upload planter-48in-flat-end.glb to your site's",
    "upload planter-20in-square.glb to your site's",
)
# Note in the comment that the standalone page below also uses the
# placeholder form (the GLB is too big to embed).
html = html.replace(
    '  <script type="module">\n/* model-viewer v4.0.0 inlined',
    '  NOTE: unlike the flat-end viewer, this file does NOT embed the GLB.\n'
    '  The 20" GLB is 554 KB, so embedding it would make this file ~1.7 MB,\n'
    '  over Wix\'s ~1 MB HtmlComponent cap. Upload planter-20in-square.glb\n'
    '  to your site\'s media/files and replace every YOUR_GLB_URL below\n'
    '  (in the snippet AND in the standalone page) with the file\'s URL.\n\n'
    '  <script type="module">\n/* model-viewer v4.0.0 inlined',
)

# --- standalone page: titles, specs, alt text ----------------------------
html = html.replace(
    "<title>48&quot; Flat End Rectangular Planter - Interactive 3D | Sybertech</title>",
    "<title>20&quot; Square Planter - Interactive 3D | Sybertech</title>",
)
html = html.replace(
    "<h1>48&Prime; Flat End Rectangular Planter &mdash; Interactive 3D</h1>",
    "<h1>20&Prime; Square Planter &mdash; Interactive 3D</h1>",
)
html = html.replace(
    "<span>48&Prime; L &times; 20&Prime; W &times; 23&Prime; H</span>",
    "<span>20&Prime; W &times; 20&Prime; D &times; 23&Prime; H</span>",
)
html = html.replace("    <span>Forklift slots</span>\n", "")
html = html.replace(
    'alt="3D model of the Sybertech 48 inch flat end rectangular planter"',
    'alt="3D model of the Sybertech 20 inch square planter"',
)

# --- camera: target + orbit distances (model-viewer treats the GLB's
# inch units as metres, same as the flat-end viewer) ----------------------
html = html.replace('camera-target="0m 11m 0m"', 'camera-target="0m 11.5m 0m"')
html = html.replace('min-camera-orbit="auto auto 25m" max-camera-orbit="auto auto 220m"',
                    'min-camera-orbit="auto auto 15m" max-camera-orbit="auto auto 120m"')
html = html.replace('data-orbit="38deg 68deg 82m"', 'data-orbit="38deg 68deg 45m"')
html = html.replace('data-orbit="0deg 75deg 82m"', 'data-orbit="0deg 75deg 45m"')
html = html.replace('data-orbit="90deg 75deg 82m"', 'data-orbit="90deg 75deg 45m"')
html = html.replace('data-orbit="0deg 12deg 82m"', 'data-orbit="0deg 12deg 45m"')
html = html.replace('data-orbit="25deg 38deg 46m"', 'data-orbit="25deg 38deg 28m"')

# --- standalone page: placeholder form instead of embedded base64 GLB ----
html, n = re.subn(r'src="data:model/gltf-binary;base64,[^"]*"',
                  'src="YOUR_GLB_URL"', html)
assert n == 1, f"expected 1 embedded GLB, replaced {n}"
assert "data:model/gltf-binary;base64" not in html, (
    "the embedded GLB data URI is still in the file"
)
assert html.count("YOUR_GLB_URL") == 3, (
    f"expected 3 YOUR_GLB_URL occurrences (1 in the note, 2 src attrs), "
    f"found {html.count('YOUR_GLB_URL')}"
)
assert html.count('src="YOUR_GLB_URL"') == 2, (
    f"expected 2 src=\"YOUR_GLB_URL\" attributes, "
    f"found {html.count('src=\"YOUR_GLB_URL\"')}"
)
assert "48" not in html.split("</head>")[1].split("<script>")[0].replace(
    "48in", ""), "leftover 48-inch references in the page body"
assert "planter-48in-flat-end" not in html, "leftover flat-end GLB filename"

OUT.write_text(html)
print("wrote", OUT, OUT.stat().st_size, "bytes")
