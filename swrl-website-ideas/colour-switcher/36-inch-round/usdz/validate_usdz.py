#!/usr/bin/env python3
"""Validate every 36" Round USDZ in this folder: zip structure (usdc first,
STORED -- the Dec 2, 2026 lesson: Blender/iOS refuse compressed entries),
mesh/material counts, UVs (st), world size, diffuse white + texture mean
vs the colour hex. All 17 files carry a texture (5 stone speckle, 12
fine sand), so every file is checked the textured way. Prints a table;
exits non-zero on any failure.

Expected world size (m): X 0.9080 (35.75" dia) x Y 0.9080 (35.75" dia)
x Z 0.6082 (23.95" tall) -- the USDZ keeps Blender's Z-up axis order,
as the 20" Square set did (width, depth, height on X, Y, Z).
World size is computed from the mesh points transformed by the
XformCache local-to-world matrix -- not from BBoxCache alone.
"""
import hashlib
import io
import os
import zipfile

import numpy as np
from PIL import Image
from pxr import Usd, UsdGeom, UsdShade, Gf

COLOURS = {
    "black": "#21252e", "grey": "#929dbd", "dark-green": "#1c3532",
    "lime-green": "#01a14b", "dark-blue": "#0a2c5c", "recycle-blue": "#1487d8",
    "teal": "#25bfbd", "red": "#910a1e", "orange": "#b92f15",
    "dark-brown": "#563e37", "tan": "#ac6645", "magenta": "#b136a0",
    "greystone": "#9c9b96", "sandstone": "#bf9d80", "millstone": "#736b6d",
    "greenstone": "#3d8274", "bluestone": "#3067a7",
}
TEXTURED = set(COLOURS)  # every 36" Round file carries a texture
WANT_SIZE = (0.9080, 0.9080, 0.6082)
TOL_SIZE = 0.001
TOL_TEX = 20  # sRGB mean tolerance vs the hex


def srgb_of(hexstr):
    h = hexstr.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


failures = []
here = os.path.dirname(os.path.abspath(__file__))
print(f"{'slug':13s} {'bytes':>8s}  md5                              size(m)              check")
for slug in COLOURS:
    path = os.path.join(here, f"planter-36in-round-{slug}.usdz")
    hexstr = COLOURS[slug]
    size = os.path.getsize(path)
    md5 = hashlib.md5(open(path, "rb").read()).hexdigest()
    problems = []
    sizestr, check = "?", ""
    try:
        z = zipfile.ZipFile(path)
        names = z.namelist()
        # CRITICAL: every entry must be STORED (uncompressed); usdc first.
        if not (names[0].endswith(".usdc") and z.infolist()[0].compress_type == zipfile.ZIP_STORED):
            problems.append("bad zip: usdc not first/stored")
        for info in z.infolist():
            if info.compress_type != zipfile.ZIP_STORED:
                problems.append(f"entry {info.filename} is COMPRESSED (must be STORED)")
        stage = Usd.Stage.Open(path)
        meshes = [p for p in stage.Traverse() if p.IsA(UsdGeom.Mesh)]
        mats = [p for p in stage.Traverse() if p.IsA(UsdShade.Material)]
        if len(meshes) != 1:
            problems.append(f"meshes={len(meshes)}")
        if len(mats) != 1:
            problems.append(f"materials={len(mats)}")
        cache = UsdGeom.XformCache(0)
        mesh = UsdGeom.Mesh(meshes[0])
        xf = cache.GetLocalToWorldTransform(meshes[0])
        pts = np.array(mesh.GetPointsAttr().Get(), dtype=float)
        world = np.array([tuple(xf.Transform(Gf.Vec3d(*p))) for p in pts])
        r = world.max(axis=0) - world.min(axis=0)
        sizestr = f"{r[0]:.4f}x{r[1]:.4f}x{r[2]:.4f}"
        if max(abs(r[i] - WANT_SIZE[i]) for i in range(3)) > TOL_SIZE:
            problems.append(f"WRONG SIZE {sizestr} want {WANT_SIZE}")
        pv = UsdGeom.PrimvarsAPI(meshes[0]).GetPrimvar("st")
        if not (pv and pv.GetAttr().IsDefined()):
            problems.append("no st UVs")
        sh = UsdShade.Shader(UsdShade.Material(mats[0]).ComputeSurfaceSource()[0])
        diff = sh.GetInput("diffuseColor")
        val = diff.Get()
        cs = diff.GetConnectedSource()
        conn = cs[0] if cs else None
        if val is None or max(abs(v - 1.0) for v in val) > 0.001:
            problems.append(f"diffuse not white: {val}")
        if conn is None:
            problems.append("NO texture connected")
        else:
            tex_name = [n for n in names if n.endswith(".png")]
            if not tex_name:
                problems.append("no PNG in zip")
            else:
                img = np.asarray(Image.open(io.BytesIO(z.read(tex_name[0]))).convert("RGB")).astype(float)
                mean = tuple(img.reshape(-1, 3).mean(axis=0))
                target = srgb_of(hexstr)
                check = ("tex mean RGB=(%.0f,%.0f,%.0f) vs hex %s (%d,%d,%d)"
                         % (mean[0], mean[1], mean[2], hexstr, *target))
                if max(abs(mean[i] - target[i]) for i in range(3)) > TOL_TEX:
                    problems.append("texture mean too far from hex: " + check)
    except Exception as e:  # noqa: BLE001
        problems.append(f"EXCEPTION {e!r}")
        sizestr, check = "?", "?"
    status = "OK  " if not problems else "FAIL"
    print(f"{slug:13s} {size:8d}  {md5} {sizestr:>22s} {status} {check}")
    if problems:
        failures.append((slug, problems))
        for p in problems:
            print(f"    !! {p}")

print()
if failures:
    print(f"FAILURES: {len(failures)} file(s)")
    raise SystemExit(1)
print("ALL 17 FILES VALID")
