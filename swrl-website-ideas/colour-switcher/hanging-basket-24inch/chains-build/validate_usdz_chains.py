#!/usr/bin/env python3
"""Validate 17 chained 24" Hanging Basket USDZ in a folder (arg, default usdz-test).
Checks: STORED/usdc-first, 2 meshes/2 materials, total size
0.609x0.613x1.308m, st UVs, planter_body white diffuse + correct texture
mean vs hex + roughness/normal per finish, chain_metal stainless (light diffuse) + metallic 0.9 + roughness 0.30."""
import hashlib, io, os, sys, zipfile
import numpy as np
from PIL import Image
from pxr import Usd, UsdGeom, UsdShade

COLOURS = {
    "black": "#21252e", "grey": "#929dbd", "dark-green": "#2e4744",
    "lime-green": "#01a14b", "dark-blue": "#0a2c5c", "recycle-blue": "#1487d8",
    "teal": "#25bfbd", "red": "#910a1e", "orange": "#b92f15",
    "dark-brown": "#563e37", "tan": "#ac6645", "magenta": "#b136a0",
    "greystone": "#9c9b96", "sandstone": "#a48a70", "millstone": "#736b6d",
    "greenstone": "#3d8274", "bluestone": "#3067a7",
}
STANDARD = {"black","grey","dark-green","lime-green","dark-blue","recycle-blue",
            "teal","red","orange","dark-brown","tan","magenta"}
WANT = (0.6092, 0.6133, 1.3085)

here = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), "usdz-test")
failures = []
for slug, hexstr in COLOURS.items():
    path = os.path.join(here, f"planter-hanging-basket-24in-{slug}.usdz")
    size = os.path.getsize(path)
    md5 = hashlib.md5(open(path, "rb").read()).hexdigest()
    problems = []
    z = zipfile.ZipFile(path); names = z.namelist()
    if not (names[0].endswith(".usdc") and z.infolist()[0].compress_type == zipfile.ZIP_STORED):
        problems.append("usdc not first/stored")
    for info in z.infolist():
        if info.compress_type != zipfile.ZIP_STORED:
            problems.append(f"{info.filename} compressed")
    stage = Usd.Stage.Open(path)
    meshes = [p for p in stage.Traverse() if p.IsA(UsdGeom.Mesh)]
    mats = {p.GetName(): p for p in stage.Traverse() if p.IsA(UsdShade.Material)}
    if len(meshes) != 2: problems.append(f"meshes={len(meshes)}")
    if set(mats) != {"planter_body", "chain_metal"}: problems.append(f"materials={sorted(mats)}")
    # total bounds
    mins = [1e9]*3; maxs = [-1e9]*3
    for m in meshes:
        r = UsdGeom.Mesh(m).ComputeWorldBound(0, UsdGeom.Tokens.default_).GetRange()
        for i in range(3):
            mins[i] = min(mins[i], r.GetMin()[i]); maxs[i] = max(maxs[i], r.GetMax()[i])
        pv = UsdGeom.PrimvarsAPI(m).GetPrimvar("st")
        if not (pv and pv.GetAttr().IsDefined()): problems.append(f"no st on {m.GetName()}")
    dims = tuple(maxs[i]-mins[i] for i in range(3))
    if max(abs(dims[i]-WANT[i]) for i in range(3)) > 0.002:
        problems.append(f"size {dims} want {WANT}")
    if abs(mins[2]) > 0.001: problems.append(f"bottom z={mins[2]}")
    # planter_body
    sh = UsdShade.Shader(UsdShade.Material(mats["planter_body"]).ComputeSurfaceSource()[0])
    diff = sh.GetInput("diffuseColor"); val = diff.Get(); conn = diff.GetConnectedSource()
    if val is None or max(abs(v-1.0) for v in val) > 0.001: problems.append(f"diffuse not white {val}")
    want_tex = f"fine-sand-{slug}.png" if slug in STANDARD else f"stone-{slug}.png"
    if not conn: problems.append("no diffuse texture")
    else:
        dfile = conn[0].GetInput("file").Get()
        if want_tex not in str(dfile): problems.append(f"diffuse tex {dfile} want {want_tex}")
    tex_name = [n for n in names if n.endswith(want_tex)]
    if not tex_name: problems.append(f"{want_tex} missing in zip")
    else:
        img = np.asarray(Image.open(io.BytesIO(z.read(tex_name[0]))).convert("RGB")).astype(float)
        mean = img.reshape(-1, 3).mean(axis=0)
        target = tuple(int(hexstr.lstrip('#')[i:i+2], 16) for i in (0, 2, 4))
        if max(abs(mean[i]-target[i]) for i in range(3)) > 20:
            problems.append(f"tex mean {mean} vs {target}")
    want_rough = 0.9 if slug in STANDARD else 0.52
    rough = sh.GetInput("roughness").Get()
    if abs(rough - want_rough) > 0.02: problems.append(f"roughness {rough} want {want_rough}")
    _norm = sh.GetInput("normal")
    ncs = _norm.GetConnectedSource() if _norm else None
    if slug in STANDARD and not ncs: problems.append("no normal map")
    if slug not in STANDARD and ncs: problems.append("stone must not carry normal")
    # chain_metal
    csh = UsdShade.Shader(UsdShade.Material(mats["chain_metal"]).ComputeSurfaceSource()[0])
    cdiff = csh.GetInput("diffuseColor").Get()
    # stainless #c8ccd0 in linear approx (0.578, 0.61, 0.645)
    if cdiff is None or not (0.45 < min(cdiff) and max(cdiff) < 0.75): problems.append(f"chain diffuse not stainless-light {cdiff}")
    if abs(csh.GetInput("metallic").Get() - 0.9) > 0.02: problems.append("chain metallic != 0.9")
    if abs(csh.GetInput("roughness").Get() - 0.30) > 0.02: problems.append(f"chain roughness {csh.GetInput('roughness').Get()} != 0.30")
    status = "OK  " if not problems else "FAIL"
    print(f"{slug:13s} {size:8d} {md5} {dims[0]:.4f}x{dims[1]:.4f}x{dims[2]:.4f} {status}")
    if problems:
        failures.append(slug)
        for p in problems: print("   !!", p)
print("FAILURES", failures if failures else "none — ALL 17 VALID")
raise SystemExit(1 if failures else 0)
