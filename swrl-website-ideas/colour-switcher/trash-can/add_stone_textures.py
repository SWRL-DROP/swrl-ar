#!/usr/bin/env python3
"""Post-pass for the base Mill 3000 USDZ (run once at build time):

1. Y-up orientation: Blender's USD export writes a Z-up stage (upAxis=Z,
   no root rotation). iOS Quick Look expects Y-up (the proven 20" planter
   USDZ is Y-up with /root rotateXYZ(-90,0,0)). So: set stage upAxis to Y
   and add rotateXYZ(-90,0,0) to /root — the same orientation the planter
   file carries.
2. Stone support: add 5 UsdUVTexture prims (one per stone) + one shared
   UsdPrimvarReader_float2 reading `st`, under /root/_materials/StoneTextures,
   mirroring exactly how Blender's exporter authors the planter stone
   texture (file=@./textures/stone-<slug>.png@, sourceColorSpace=sRGB,
   wrapS/wrapT=repeat). The textures are NOT connected to any material yet
   — the on-demand service connects them per request.
3. Embed the 5 stone PNGs as textures/stone-<slug>.png.

Every zip entry is written STORED (uncompressed): Blender's USDZ resolver
and iOS Quick Look both refuse DEFLATED entries inside a .usdz.
"""
import os
import shutil
import tempfile
import zipfile

from pxr import Gf, Sdf, Usd, UsdGeom, UsdShade

HERE = os.path.dirname(os.path.abspath(__file__))
PATH = os.path.join(HERE, "trash-can-mill3000.usdz")
TEXDIR = os.path.join(HERE, "stone-textures")
STONES = ["greystone", "sandstone", "millstone", "greenstone", "bluestone"]

tmpdir = tempfile.mkdtemp()
z = zipfile.ZipFile(PATH)
names = z.namelist()
usdc = [n for n in names if n.endswith(".usdc")][0]
z.extractall(tmpdir)
usdc_path = os.path.join(tmpdir, usdc)
stage = Usd.Stage.Open(usdc_path)

# --- 1. Y-up orientation ---
UsdGeom.SetStageUpAxis(stage, UsdGeom.Tokens.y)
root = stage.GetPrimAtPath("/root")
xf = UsdGeom.Xformable(root)
op = xf.AddRotateXYZOp()
op.Set(Gf.Vec3f(-90.0, 0.0, 0.0))
print("upAxis ->", UsdGeom.GetStageUpAxis(stage),
      "| /root rotateXYZ ->", op.Get())

# --- 2. Stone texture prims ---
scope = UsdGeom.Scope.Define(stage, "/root/_materials/StoneTextures")
print("scope:", scope.GetPrim().GetPath())
reader = UsdShade.Shader.Define(stage, "/root/_materials/StoneTextures/uvmap")
reader.SetShaderId("UsdPrimvarReader_float2")
reader.CreateInput("varname", Sdf.ValueTypeNames.Token).Set("st")
reader.CreateOutput("result", Sdf.ValueTypeNames.Float2)
print("reader:", reader.GetPrim().GetPath(), "varname=st")
for slug in STONES:
    # Prim names cannot contain hyphens (SdfPath) — underscores here;
    # the PNG filenames keep their hyphens.
    tex = UsdShade.Shader.Define(
        stage, f"/root/_materials/StoneTextures/stone_{slug}")
    tex.SetShaderId("UsdUVTexture")
    tex.CreateInput("file", Sdf.ValueTypeNames.Asset).Set(
        Sdf.AssetPath(f"./textures/stone-{slug}.png"))
    tex.CreateInput("sourceColorSpace", Sdf.ValueTypeNames.Token).Set("sRGB")
    tex.CreateInput("wrapS", Sdf.ValueTypeNames.Token).Set("repeat")
    tex.CreateInput("wrapT", Sdf.ValueTypeNames.Token).Set("repeat")
    tex.CreateInput("st", Sdf.ValueTypeNames.Float2)
    tex.CreateOutput("rgb", Sdf.ValueTypeNames.Float3)
    tex.GetInput("st").ConnectToSource(reader.GetOutput("result"))
    print(f"texture prim: {tex.GetPrim().GetPath()} file=./textures/stone-{slug}.png")

stage.GetRootLayer().Save()
stage = None

# --- 3. Re-zip: usdc first, everything STORED ---
shutil.copy(PATH, os.path.join(HERE, "trash-can-mill3000-zup-backup.usdz"))
out_tmp = PATH + ".tmp"
with zipfile.ZipFile(out_tmp, "w") as zo:
    zo.write(usdc_path, usdc, compress_type=zipfile.ZIP_STORED)
    for slug in STONES:
        src = os.path.join(TEXDIR, f"stone-{slug}.png")
        zo.write(src, f"textures/stone-{slug}.png",
                 compress_type=zipfile.ZIP_STORED)
shutil.move(out_tmp, PATH)
shutil.rmtree(tmpdir)
print("repacked", PATH, os.path.getsize(PATH), "bytes")
