#!/usr/bin/env python3
"""Build the base Mill 3000 trash-can USDZ (all 3 sections chart black).

Usage (run inside Blender):
  blender -b --noaudio --python build_trash_usdz.py

Pipeline: import GLB -> scale MESH DATA x0.0254 (inches -> metres) via
me.transform() -> set all 3 materials (Lid/Skirt/Can) to linearised chart
Black #21252e flat -> wm.usd_export with rename_uvmaps=True.
The on-demand service patches the 3 diffuse colours per request; the base
is the all-black combo.
"""
import os

import bpy
from mathutils import Matrix

GLB = os.path.expanduser(
    "~/workspace/your_files/swrl-website-ideas/colour-switcher/trash-can/trash-can-mill3000.glb")
OUT = os.path.expanduser(
    "~/workspace/your_files/swrl-website-ideas/colour-switcher/trash-can/trash-can-mill3000.usdz")


def srgb_to_linear(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def hex_to_linear(hexstr):
    h = hexstr.lstrip("#")
    return tuple(srgb_to_linear(int(h[i:i + 2], 16) / 255.0) for i in (0, 2, 4))


# --- clean scene, import GLB ---
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=GLB)

meshes = [o for o in bpy.context.scene.objects if o.type == "MESH"]
print(f"imported {len(meshes)} mesh object(s): {[o.name for o in meshes]}")
assert len(meshes) == 4, f"expected 4 meshes, got {len(meshes)}"

SCALE = Matrix.Scale(0.0254, 4)
for ob in meshes:
    me = ob.data
    print(f"pre-scale dims (in): "
          f"{ob.dimensions[0]:.3f} x {ob.dimensions[1]:.3f} x {ob.dimensions[2]:.3f}")
    me.transform(SCALE)
    me.update()
    print(f"post-scale dims (m): "
          f"{ob.dimensions[0]:.4f} x {ob.dimensions[1]:.4f} x {ob.dimensions[2]:.4f}")

# --- materials: all chart black, flat ---
mats = set()
for ob in meshes:
    for slot in ob.material_slots:
        if slot.material:
            mats.add(slot.material)
print(f"materials: {sorted(m.name for m in mats)}")
assert sorted(m.name for m in mats) == ["Can", "Lid", "Skirt"], \
    f"unexpected materials: {[m.name for m in mats]}"

lin = hex_to_linear("#21252e")
for mat in mats:
    mat.use_nodes = True
    bsdf = next(n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    for link in list(mat.node_tree.links):
        if link.to_node == bsdf and link.to_socket.name == "Base Color":
            mat.node_tree.links.remove(link)
    bsdf.inputs["Base Color"].default_value = (*lin, 1.0)
    print(f"{mat.name}: flat base colour linear {tuple(round(v, 5) for v in lin)}")

# --- export USDZ ---
bpy.ops.wm.usd_export(
    filepath=OUT,
    export_materials=True,
    export_textures=True,
    rename_uvmaps=True,
)
print(f"exported {OUT} ({os.path.getsize(OUT)} bytes)")
