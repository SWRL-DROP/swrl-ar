#!/usr/bin/env python3
"""Render two service-generated Mill 3000 USDZs (flat combo + stone combo)
in Blender 4.2 Eevee, same studio setup as the 20" Square renders
(50mm, 1000x1000, AgX, white world background, 3 area lights),
rescaled for a 0.83 x 1.28 m object. Run inside Blender:
  blender -b --python render_service_usdz.py
Inputs (in this folder): render-flat-combo.usdz, render-stone-combo.usdz
Outputs: 3d-renders/render-usdz-flat-combo.png, render-usdz-stone-combo.png
"""
import math
import os

import bpy
import mathutils

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "3d-renders")
os.makedirs(OUT, exist_ok=True)

COMBOS = [
    ("render-flat-combo.usdz", "render-usdz-flat-combo.png"),
    ("render-stone-combo.usdz", "render-usdz-stone-combo.png"),
]


def look_at(obj, target):
    d = (target - obj.location)
    obj.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()


def setup_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    world = bpy.data.worlds.get("World") or bpy.data.worlds.new("World")
    bpy.context.scene.world = world
    world.use_nodes = True
    wnt = world.node_tree
    bg_bright = wnt.nodes.new("ShaderNodeBackground")
    bg_bright.inputs["Color"].default_value = (1, 1, 1, 1)
    bg_bright.inputs["Strength"].default_value = 1.0
    bg_dim = wnt.nodes.new("ShaderNodeBackground")
    bg_dim.inputs["Color"].default_value = (1, 1, 1, 1)
    bg_dim.inputs["Strength"].default_value = 0.25
    light_path = wnt.nodes.new("ShaderNodeLightPath")
    mix_shader = wnt.nodes.new("ShaderNodeMixShader")
    wnt.links.new(light_path.outputs["Is Camera Ray"], mix_shader.inputs[0])
    wnt.links.new(bg_dim.outputs[0], mix_shader.inputs[1])
    wnt.links.new(bg_bright.outputs[0], mix_shader.inputs[2])
    out = wnt.nodes["World Output"]
    wnt.links.new(mix_shader.outputs[0], out.inputs["Surface"])

    def area(name, loc, energy, size):
        bpy.ops.object.light_add(type="AREA", location=loc)
        li = bpy.context.active_object
        li.name = name
        li.data.energy = energy
        li.data.shape = "DISK"
        li.data.size = size
        return li

    target = (0, 0, 0.64)  # centre of the 1.28 m tall can
    key = area("Key", (0.75, -1.5, 1.5), 400, 0.4)
    fill = area("Fill", (-1.35, -0.8, 0.7), 150, 0.4)
    rim = area("Rim", (0, 1.35, 1.35), 200, 0.4)
    for li in (key, fill, rim):
        look_at(li, mathutils.Vector(target))

    bpy.ops.object.camera_add(location=(1.3, -1.5, 1.35))
    cam = bpy.context.active_object
    cam.name = "Camera"
    cam.data.lens = 50
    cam.data.clip_end = 100
    look_at(cam, mathutils.Vector(target))
    bpy.context.scene.camera = cam

    scene = bpy.context.scene
    scene.render.engine = "BLENDER_EEVEE_NEXT"
    scene.render.resolution_x = 1000
    scene.render.resolution_y = 1000
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_depth = "8"
    scene.render.film_transparent = False
    scene.view_settings.view_transform = "AgX"
    scene.view_settings.look = "AgX - Medium High Contrast"
    scene.eevee.taa_render_samples = 64
    scene.eevee.use_soft_shadows = True
    return scene


scene = setup_scene()
for usdz, png in COMBOS:
    # clear the previous import, keep lights/camera/world
    for o in list(bpy.context.scene.objects):
        if o.type == "MESH" or (o.type == "EMPTY" and o.name.startswith("root")):
            bpy.data.objects.remove(o, do_unlink=True)
    # also drop imported empties under root
    for o in list(bpy.context.scene.objects):
        if o.type == "EMPTY" and o.name not in ("Key", "Fill", "Rim"):
            bpy.data.objects.remove(o, do_unlink=True)
    path = os.path.join(HERE, usdz)
    bpy.ops.wm.usd_import(filepath=path)
    meshes = [o for o in bpy.context.scene.objects if o.type == "MESH"]
    print(f"{usdz}: imported {len(meshes)} meshes")
    for o in meshes:
        print(f"  {o.name} dims={tuple(round(v, 3) for v in o.dimensions)} "
              f"mats={[s.material.name if s.material else None for s in o.material_slots]}")
    scene.render.filepath = os.path.join(OUT, png)
    bpy.ops.render.render(write_still=True)
    print("rendered", png, os.path.getsize(os.path.join(OUT, png)), "bytes")
print("DONE")
