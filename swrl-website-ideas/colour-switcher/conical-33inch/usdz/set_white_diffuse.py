"""Author diffuseColor=(1,1,1) on the stone USDZ's preview surface (keeps texture connection).
Usage: set_white_diffuse.py <usdz-path>"""
import sys, os, zipfile, tempfile, shutil
from pxr import Usd, UsdShade, Gf

path = sys.argv[1]
tmpdir = tempfile.mkdtemp()
z = zipfile.ZipFile(path)
names = z.namelist()
usdc = [n for n in names if n.endswith(".usdc")][0]
z.extractall(tmpdir)
usdc_path = os.path.join(tmpdir, usdc)
stage = Usd.Stage.Open(usdc_path)
mat = [p for p in stage.Traverse() if p.IsA(UsdShade.Material)][0]
sh = UsdShade.Shader(UsdShade.Material(mat).ComputeSurfaceSource()[0])
diff = sh.GetInput("diffuseColor")
print("before: authored value =", diff.Get(), "| has value:", diff.GetAttr().HasAuthoredValue())
diff.Set(Gf.Vec3f(1.0, 1.0, 1.0))
print("after:  authored value =", diff.Get())
stage.GetRootLayer().Save()
stage = None
# re-zip: usdc first, ALL entries STORED (Dec 2, 2026 lesson: Blender's
# USDZ resolver and iOS Quick Look refuse compressed entries, so the
# texture PNG must be STORED too -- a DEFLATED texture falls back to
# plain diffuse, which is exactly the flat-grey-stones bug).
out_tmp = path + ".tmp"
with zipfile.ZipFile(out_tmp, "w") as zo:
    zo.write(usdc_path, usdc, compress_type=zipfile.ZIP_STORED)
    for n in names:
        if n == usdc:
            continue
        zo.write(os.path.join(tmpdir, n), n, compress_type=zipfile.ZIP_STORED)
shutil.move(out_tmp, path)
shutil.rmtree(tmpdir)
print("repacked", path, os.path.getsize(path), "bytes")
