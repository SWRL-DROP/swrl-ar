#!/usr/bin/env python3
"""Build one coloured USDZ for the 20" Hanging Basket planter from the live UV GLB.

Usage (run inside Blender):
  blender -b --noaudio --python build_usdz.py -- <slug> <hex> <texture|none> <outpath>

Pipeline (proven by the first black USDZ):
  import GLB -> scale MESH DATA x0.0254 (inches -> metres) via me.transform()
  -> set Principled Base Color to linearised hex (flat) OR white + pre-tinted
     stone texture -> wm.usd_export with rename_uvmaps=True.
"""
import sys
import os

import bpy
from mathutils import Matrix

argv = sys.argv[sys.argv.index("--") + 1:]
slug, hexstr, texture, outpath = argv[0], argv[1], argv[2], argv[3]

GLB = os.path.expanduser(
    "~/workspace/your_files/swrl-website-ideas/colour-switcher/hanging-basket-20inch/planter-hanging-basket-20in-uv.glb")


def srgb_to_linear(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def hex_to_linear(hexstr):
    h = hexstr.lstrip("#")
    return tuple(srgb_to_linear(int(h[i:i + 2], 16) / 255.0) for i in (0, 2, 4))


# --- clean scene, import GLB ---
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=GLB)

meshes = [o for o in bpy.context.scene.objects if o.type == "MESH"]
print(f"[{slug}] imported {len(meshes)} mesh object(s): {[o.name for o in meshes]}")
assert meshes, "no mesh imported"

SCALE = Matrix.Scale(0.0254, 4)
for ob in meshes:
    me = ob.data
    print(f"[{slug}] pre-scale dims (in): "
          f"{ob.dimensions[0]:.3f} x {ob.dimensions[1]:.3f} x {ob.dimensions[2]:.3f}")
    me.transform(SCALE)
    me.update()
    print(f"[{slug}] post-scale dims (m): "
          f"{ob.dimensions[0]:.4f} x {ob.dimensions[1]:.4f} x {ob.dimensions[2]:.4f}")

# --- material ---
mats = set()
for ob in meshes:
    for slot in ob.material_slots:
        if slot.material:
            mats.add(slot.material)
print(f"[{slug}] materials: {[m.name for m in mats]}")
assert len(mats) == 1, f"expected 1 material, got {len(mats)}"
mat = next(iter(mats))
mat.use_nodes = True
bsdf = next(n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED")

lin = hex_to_linear(hexstr)
if texture == "none":
    # flat colour: unlink any texture, set linearised hex
    for link in list(mat.node_tree.links):
        if link.to_node == bsdf and link.to_socket.name == "Base Color":
            mat.node_tree.links.remove(link)
    bsdf.inputs["Base Color"].default_value = (*lin, 1.0)
    print(f"[{slug}] flat base colour linear {tuple(round(v, 5) for v in lin)}")
else:
    assert os.path.exists(texture), f"texture missing: {texture}"
    bsdf.inputs["Base Color"].default_value = (1.0, 1.0, 1.0, 1.0)
    tex = mat.node_tree.nodes.new("ShaderNodeTexImage")
    tex.image = bpy.data.images.load(texture)
    tex.image.colorspace_settings.name = "sRGB"
    mat.node_tree.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    print(f"[{slug}] stone: base colour WHITE + texture {texture}")

# --- export USDZ ---
outdir = os.path.dirname(outpath)
if outdir:
    os.makedirs(outdir, exist_ok=True)
bpy.ops.wm.usd_export(
    filepath=outpath,
    export_materials=True,
    export_textures=True,
    rename_uvmaps=True,
)
print(f"[{slug}] exported {outpath} ({os.path.getsize(outpath)} bytes)")
