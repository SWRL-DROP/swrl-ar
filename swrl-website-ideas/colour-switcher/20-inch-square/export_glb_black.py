#!/usr/bin/env python3
"""Re-export the 20" Square GLB with a flat black material ("planter_body",
baseColorFactor 0.031 like the flat-end GLB) so the Wix viewer shows it
in black, matching the flat-end viewer convention ("Shown in black").

The render pipeline's node-based stone material does not export a
baseColorFactor (the glTF exporter falls back to white), so this pass
swaps in a plain Principled material just for the export.

Usage:
  blender -b planter-20in-square.blend --python export_glb_black.py
Outputs: planter-20in-square.glb in this folder + copy to planter-3d/.
"""
import shutil
from pathlib import Path

import bpy

HERE = Path(__file__).resolve().parent
GLB_OUT = HERE / "planter-20in-square.glb"
GLB_CANONICAL = Path("/home/hatch/workspace/your_files/planter-3d/planter-20in-square.glb")

obj = bpy.data.objects["SquarePlanter20in"]
mat = bpy.data.materials.new("planter_body")
mat.use_nodes = True
bsdf = mat.node_tree.nodes["Principled BSDF"]
bsdf.inputs["Base Color"].default_value = (0.0313725, 0.0313725, 0.0313725, 1.0)
bsdf.inputs["Roughness"].default_value = 0.52
bsdf.inputs["Metallic"].default_value = 0.0
obj.data.materials.clear()
obj.data.materials.append(mat)

bpy.ops.object.select_all(action="SELECT")
bpy.ops.export_scene.gltf(filepath=str(GLB_OUT), export_format="GLB")
print("exported GLB:", GLB_OUT, GLB_OUT.stat().st_size, "bytes")
shutil.copy(GLB_OUT, GLB_CANONICAL)
print("copied GLB to:", GLB_CANONICAL)
