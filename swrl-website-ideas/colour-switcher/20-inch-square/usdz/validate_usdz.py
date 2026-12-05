#!/usr/bin/env python3
"""Validate every USDZ in this folder: zip structure, mesh/material counts,
UVs (st), world size, diffuse vs linearised hex (flat) or texture average
(stones). Prints a table; exits non-zero on any failure."""
import hashlib
import io
import os
import sys
import zipfile

import numpy as np
from PIL import Image
from pxr import Usd, UsdGeom, UsdShade

COLOURS = {
    "black": "#21252e", "grey": "#929dbd", "dark-green": "#1c3532",
    "lime-green": "#01a14b", "dark-blue": "#0a2c5c", "recycle-blue": "#1487d8",
    "teal": "#25bfbd", "red": "#910a1e", "orange": "#b92f15",
    "dark-brown": "#563e37", "tan": "#ac6645", "magenta": "#b136a0",
    "greystone": "#9c9b96", "sandstone": "#bf9d80", "millstone": "#736b6d",
    "greenstone": "#3d8274", "bluestone": "#3067a7",
}
STONES = {"greystone", "sandstone", "millstone", "greenstone", "bluestone"}
TOL = 0.002  # linear-space tolerance for flat diffuse


def hex_to_linear(h):
    h = h.lstrip("#")
    out = []
    for i in (0, 2, 4):
        c = int(h[i:i + 2], 16) / 255.0
        out.append(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4)
    return tuple(out)


def srgb_of(hexstr):
    h = hexstr.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


failures = []
here = os.path.dirname(os.path.abspath(__file__))
print(f"{'slug':13s} {'bytes':>8s}  md5                              size(m)              diffuse / texture check")
for slug in COLOURS:
    path = os.path.join(here, f"planter-20in-square-{slug}.usdz")
    hexstr = COLOURS[slug]
    size = os.path.getsize(path)
    md5 = hashlib.md5(open(path, "rb").read()).hexdigest()
    problems = []
    sizestr, check = "?", ""
    try:
        z = zipfile.ZipFile(path)
        names = z.namelist()
        if not (names[0].endswith(".usdc") and z.infolist()[0].compress_type == zipfile.ZIP_STORED):
            problems.append("bad zip: usdc not first/stored")
        stage = Usd.Stage.Open(path)
        meshes = [p for p in stage.Traverse() if p.IsA(UsdGeom.Mesh)]
        mats = [p for p in stage.Traverse() if p.IsA(UsdShade.Material)]
        if len(meshes) != 1:
            problems.append(f"meshes={len(meshes)}")
        if len(mats) != 1:
            problems.append(f"materials={len(mats)}")
        r = UsdGeom.Mesh(meshes[0]).ComputeWorldBound(0, UsdGeom.Tokens.default_).GetRange().GetSize()
        sizestr = f"{r[0]:.4f}x{r[1]:.4f}x{r[2]:.4f}"
        if not (abs(r[0] - 0.4979) < 0.001 and abs(r[1] - 0.4979) < 0.001 and abs(r[2] - 0.5842) < 0.001):
            problems.append(f"WRONG SIZE {sizestr}")
        pv = UsdGeom.PrimvarsAPI(meshes[0]).GetPrimvar("st")
        if not (pv and pv.GetAttr().IsDefined()):
            problems.append("no st UVs")
        sh = UsdShade.Shader(UsdShade.Material(mats[0]).ComputeSurfaceSource()[0])
        diff = sh.GetInput("diffuseColor")
        val = diff.Get()
        cs = diff.GetConnectedSource()
        conn = cs[0] if cs else None
        if slug in STONES:
            if val is None or max(abs(v - 1.0) for v in val) > 0.001:
                problems.append(f"diffuse not white: {val}")
            if conn is None:
                problems.append("stone has NO texture connected")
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
                    if max(abs(mean[i] - target[i]) for i in range(3)) > 20:
                        problems.append("texture mean too far from hex: " + check)
        else:
            if slug == "black":
                # Black is a verbatim copy of the already-validated original
                # USDZ: its diffuse is 0.0314 black, NOT the linearised #21252e.
                want = (0.0314, 0.0314, 0.0314)
                if md5 != "b748e973ae2bf9be0fda90cf9d9de6e2":
                    problems.append("black MD5 does not match original")
            else:
                want = hex_to_linear(hexstr)
            if val is None:
                problems.append("diffuse missing")
                check = "diffuse MISSING"
            else:
                d = max(abs(val[i] - want[i]) for i in range(3))
                check = "diffuse linear (%.4f,%.4f,%.4f) want (%.4f,%.4f,%.4f) maxdiff %.5f" % (
                    val[0], val[1], val[2], want[0], want[1], want[2], d)
                if d > TOL:
                    problems.append(check)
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
    sys.exit(1)
print("ALL 17 FILES VALID")
