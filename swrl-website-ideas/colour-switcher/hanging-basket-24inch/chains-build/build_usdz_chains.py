#!/usr/bin/env python3
"""Build ONE coloured USDZ for 24" Hanging Basket WITH CHAINS.

Usage (Blender): blender -b --python build_usdz_chains.py -- \
  <slug> <diffuse-texture> <normal-texture|none> <roughness> <outpath>

Imports chains-build GLB (planter_body + chain_metal), scales mesh data
x0.0254 (inches -> metres), retextures ONLY planter_body with the
colour's pre-tinted texture (white base), leaves chain_metal stainless.
Finishes match the live set: stones roughness 0.52 no normal;
standards fine-sand + normal roughness 0.90.
"""
import sys, os
import bpy
from mathutils import Matrix

argv = sys.argv[sys.argv.index("--") + 1:]
slug, texture, normal, roughness, outpath = argv[0], argv[1], argv[2], float(argv[3]), argv[4]
HERE = os.path.dirname(os.path.abspath(__file__))
GLB = os.path.join(HERE, "planter-hanging-basket-24in-uv.glb")

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=GLB)
meshes = [o for o in bpy.context.scene.objects if o.type == "MESH"]
print(f"[{slug}] meshes {[o.name for o in meshes]}")
assert len(meshes) == 2
SCALE = Matrix.Scale(0.0254, 4)
for ob in meshes:
    ob.data.transform(SCALE); ob.data.update()
    print(f"[{slug}] {ob.name} dims m {tuple(round(v,4) for v in ob.dimensions)}")

mats = {slot.material.name: slot.material for ob in meshes for slot in ob.material_slots if slot.material}
print(f"[{slug}] materials {sorted(mats)}")
assert "planter_body" in mats and "chain_metal" in mats
mat = mats["planter_body"]
mat.use_nodes = True
bsdf = next(n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
# strip existing texture links/nodes feeding base colour + normal
for link in list(mat.node_tree.links):
    if link.to_node == bsdf and link.to_socket.name in ("Base Color", "Normal"):
        mat.node_tree.links.remove(link)
bsdf.inputs["Base Color"].default_value = (1.0, 1.0, 1.0, 1.0)
bsdf.inputs["Roughness"].default_value = roughness
bsdf.inputs["Metallic"].default_value = 0.0
bsdf.inputs["Specular IOR Level"].default_value = 0.5
assert os.path.exists(texture), texture
tex = mat.node_tree.nodes.new("ShaderNodeTexImage")
tex.image = bpy.data.images.load(texture)
tex.image.colorspace_settings.name = "sRGB"
mat.node_tree.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
if normal != "none":
    assert os.path.exists(normal), normal
    ntex = mat.node_tree.nodes.new("ShaderNodeTexImage")
    ntex.image = bpy.data.images.load(normal)
    ntex.image.colorspace_settings.name = "Non-Color"
    nmap = mat.node_tree.nodes.new("ShaderNodeNormalMap")
    nmap.inputs["Strength"].default_value = 1.0
    mat.node_tree.links.new(ntex.outputs["Color"], nmap.inputs["Color"])
    mat.node_tree.links.new(nmap.outputs["Normal"], bsdf.inputs["Normal"])
print(f"[{slug}] planter_body texture={texture} normal={normal} roughness={roughness}; chain_metal stainless untouched")

outdir = os.path.dirname(outpath)
if outdir:
    os.makedirs(outdir, exist_ok=True)
bpy.ops.wm.usd_export(filepath=outpath, export_materials=True,
                      export_textures=True, rename_uvmaps=True)
print(f"[{slug}] exported {outpath} ({os.path.getsize(outpath)} bytes)")
