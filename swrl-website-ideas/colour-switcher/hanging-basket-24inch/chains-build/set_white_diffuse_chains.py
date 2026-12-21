"""Author diffuseColor=(1,1,1) on the planter_body material only
(chain_metal keeps its stainless diffuse). Repack USDZ all-STORED, usdc first.
Usage: set_white_diffuse_chains.py <usdz-path>"""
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
done = []
for prim in stage.Traverse():
    if prim.IsA(UsdShade.Material):
        sh = UsdShade.Shader(UsdShade.Material(prim).ComputeSurfaceSource()[0])
        diff = sh.GetInput("diffuseColor")
        conn = diff.GetConnectedSource()
        if conn:  # textured material = planter_body
            diff.Set(Gf.Vec3f(1.0, 1.0, 1.0))
            done.append(prim.GetPath().pathString)
print("white diffuse set on", done)
assert len(done) == 1, done
stage.GetRootLayer().Save()
stage = None
out_tmp = path + ".tmp"
with zipfile.ZipFile(out_tmp, "w") as zo:
    zo.write(usdc_path, usdc, compress_type=zipfile.ZIP_STORED)
    for n in names:
        if n != usdc:
            zo.write(os.path.join(tmpdir, n), n, compress_type=zipfile.ZIP_STORED)
shutil.move(out_tmp, path)
shutil.rmtree(tmpdir)
print("repacked", path, os.path.getsize(path), "bytes")
