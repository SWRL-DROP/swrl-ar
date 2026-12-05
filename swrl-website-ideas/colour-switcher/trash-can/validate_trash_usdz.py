"""Validate the base Mill 3000 USDZ: zip structure, mesh/material counts,
UVs (st), world size, diffuse vs linearised chart black #21252e."""
import hashlib
import os
import zipfile

from pxr import Usd, UsdGeom, UsdShade

PATH = os.path.expanduser(
    "~/workspace/your_files/swrl-website-ideas/colour-switcher/trash-can/trash-can-mill3000.usdz")

WANT_LIN = (0.01521, 0.01850, 0.02732)  # linearised #21252e
TOL = 0.002

problems = []
size = os.path.getsize(PATH)
md5 = hashlib.md5(open(PATH, "rb").read()).hexdigest()
print(f"size: {size} bytes  md5: {md5}")

z = zipfile.ZipFile(PATH)
names = z.namelist()
print("zip entries:", [(i.filename, i.compress_type) for i in z.infolist()])
if not (names[0].endswith(".usdc") and z.infolist()[0].compress_type == zipfile.ZIP_STORED):
    problems.append("usdc not first/STORED")
if any(i.compress_type != zipfile.ZIP_STORED for i in z.infolist()):
    problems.append("not all entries STORED")

stage = Usd.Stage.Open(PATH)
meshes = [p for p in stage.Traverse() if p.IsA(UsdGeom.Mesh)]
mats = [p for p in stage.Traverse() if p.IsA(UsdShade.Material)]
print(f"meshes: {len(meshes)} {[str(p.GetPath()) for p in meshes]}")
print(f"materials: {len(mats)} {[p.GetName() for p in mats]}")
if len(meshes) != 4:
    problems.append(f"meshes={len(meshes)}, want 4")
if sorted(p.GetName() for p in mats) != ["Can", "Lid", "Skirt"]:
    problems.append(f"materials={[p.GetName() for p in mats]}, want Can/Lid/Skirt")

for m in meshes:
    r = UsdGeom.Mesh(m).ComputeWorldBound(0, UsdGeom.Tokens.default_).GetRange()
    lo, hi = r.GetMin(), r.GetMax()
    sz = r.GetSize()
    print(f"  {m.GetName()}: range x[{lo[0]:.4f},{hi[0]:.4f}] y[{lo[1]:.4f},{hi[1]:.4f}] "
          f"z[{lo[2]:.4f},{hi[2]:.4f}] size {sz[0]:.4f}x{sz[1]:.4f}x{sz[2]:.4f}")
    pv = UsdGeom.PrimvarsAPI(m).GetPrimvar("st")
    if not (pv and pv.GetAttr().IsDefined()):
        problems.append(f"{m.GetName()}: no st UVs")
    else:
        print(f"    st primvar present, interpolation={pv.GetInterpolation()}")

# overall size via union of mesh bounds (local extents; /root -90deg X maps
# local Z to world Y, so sorted dims must be 0.832 / 0.832 / 1.276)
import pxr.Gf as Gf
mn = Gf.Vec3d(1e9, 1e9, 1e9)
mx = Gf.Vec3d(-1e9, -1e9, -1e9)
for m in meshes:
    r = UsdGeom.Mesh(m).ComputeWorldBound(0, UsdGeom.Tokens.default_).GetRange()
    lo, hi = r.GetMin(), r.GetMax()
    mn = Gf.Vec3d(min(mn[0], lo[0]), min(mn[1], lo[1]), min(mn[2], lo[2]))
    mx = Gf.Vec3d(max(mx[0], hi[0]), max(mx[1], hi[1]), max(mx[2], hi[2]))
sz = mx - mn
sd = sorted((sz[0], sz[1], sz[2]))
print(f"overall size: {sz[0]:.4f} x {sz[1]:.4f} x {sz[2]:.4f} m "
      f"(sorted want 0.832 / 0.832 / 1.276)")
if not (abs(sd[0] - 0.832) < 0.005 and abs(sd[1] - 0.832) < 0.005
        and abs(sd[2] - 1.276) < 0.005):
    problems.append(f"WRONG SIZE {sz}")

# orientation: Y-up with /root rotateXYZ(-90,0,0), like the proven planter USDZ
up = UsdGeom.GetStageUpAxis(stage)
print("upAxis:", up)
if str(up) != "Y":
    problems.append(f"upAxis={up}, want Y")
root = stage.GetPrimAtPath("/root")
rot = UsdGeom.Xformable(root).GetOrderedXformOps()
rotvals = [(str(o.GetBaseName()), o.Get()) for o in rot]
print("/root xform ops:", rotvals)
if not any(n == "rotateXYZ" and tuple(v) == (-90.0, 0.0, 0.0) for n, v in rotvals):
    problems.append(f"/root rotation missing/wrong: {rotvals}")

# stone texture prims + embedded PNGs
for slug in ["greystone", "sandstone", "millstone", "greenstone", "bluestone"]:
    tp = stage.GetPrimAtPath(f"/root/_materials/StoneTextures/stone_{slug}")
    if not tp or not tp.IsValid():
        problems.append(f"missing texture prim stone_{slug}")
        continue
    sh = UsdShade.Shader(tp)
    f = sh.GetInput("file").Get()
    fpath = f.path if hasattr(f, "path") else str(f)
    print(f"  stone_{slug}: shaderId={sh.GetShaderId()} file={f}")
    if fpath != f"./textures/stone-{slug}.png":
        problems.append(f"stone_{slug} file={f}")
    if f"textures/stone-{slug}.png" not in names:
        problems.append(f"stone-{slug}.png not embedded in zip")
reader = stage.GetPrimAtPath("/root/_materials/StoneTextures/uvmap")
if not reader or not reader.IsValid():
    problems.append("missing uvmap reader prim")
else:
    vn = UsdShade.Shader(reader).GetInput("varname").Get()
    print("  uvmap varname:", vn)
    if vn != "st":
        problems.append(f"uvmap varname={vn}")

for mat in mats:
    sh = UsdShade.Shader(UsdShade.Material(mat).ComputeSurfaceSource()[0])
    diff = sh.GetInput("diffuseColor")
    val = diff.Get()
    print(f"  {mat.GetName()}: shader={sh.GetPrim().GetPath()} diffuse={val}")
    if val is None or max(abs(val[i] - WANT_LIN[i]) for i in range(3)) > TOL:
        problems.append(f"{mat.GetName()}: diffuse {val} != linearised black")

print()
if problems:
    print("FAILURES:")
    for p in problems:
        print("  !!", p)
    raise SystemExit(1)
print("BASE USDZ VALID")
