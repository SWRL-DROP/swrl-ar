#!/usr/bin/env python3
"""Verification renders for the 48" Flat End UV GLB (Dec 5, 2026):
front 3/4 (orientation check) + model-viewer orbit equivalent at 150m
(framing check for the AR cameraOrbit). No GLB export -- the Dec 1 UV GLB
is the source and is not rebuilt.
Run inside Blender: blender -b --python render_orbit_check.py
"""
import math
import os

import bpy
import mathutils

HERE = os.path.dirname(os.path.abspath(__file__))
GLB = os.path.join(HERE, "planter-48in-flat-end-uv.glb")
OUT = os.path.join(HERE, "3d-renders")
RENDER_SIZE = 1024


def look_at(obj, target):
    direction = target - obj.location
    rot = direction.to_track_quat("-Z", "Y")
    obj.rotation_euler = rot.to_euler()


bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete(use_global=False)
bpy.ops.import_scene.gltf(filepath=GLB)
meshes = [o for o in bpy.context.scene.objects if o.type == "MESH"]
print(f"imported {len(meshes)} mesh(es): {[o.name for o in meshes]}")
for o in meshes:
    print(f"  dims (in): {o.dimensions[0]:.3f} x {o.dimensions[1]:.3f} x {o.dimensions[2]:.3f}")

# World: white for the camera, dim ambient for lighting (20" setup).
world = bpy.data.worlds["World"]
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


target = mathutils.Vector((0, 0, 11.5))  # centre of the 23" tall planter
key = area("Key", (24, -48, 28), 12000, 25)
fill = area("Fill", (-44, -26, 16), 4500, 25)
rim = area("Rim", (0, 44, 32), 6000, 25)
for li in (key, fill, rim):
    look_at(li, target)

scene = bpy.context.scene
scene.render.engine = "BLENDER_EEVEE_NEXT"
scene.render.resolution_x = RENDER_SIZE
scene.render.resolution_y = RENDER_SIZE
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_depth = "8"
scene.render.film_transparent = True
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"
scene.eevee.taa_render_samples = 64
scene.eevee.use_soft_shadows = True

# Render 1: front 3/4, 50mm (orientation check).
bpy.ops.object.camera_add(location=(70, -80, 60))
cam = bpy.context.active_object
cam.name = "Camera"
cam.data.lens = 50
cam.data.clip_end = 1000
look_at(cam, target)
bpy.context.scene.camera = cam
scene.render.filepath = os.path.join(OUT, "render-black-uv.png")
bpy.ops.render.render(write_still=True)
print("rendered front 3/4 (UV GLB as built)")

# Render 2: model-viewer orbit equivalent -- 38deg azimuth, 68deg polar,
# 150 units from target, 30deg vertical FOV (67mm on a 36mm sensor).
# Camera offset: horizontal 150*cos(22deg)=139.1, vertical 150*sin(22deg)=56.2;
# x=139.1*sin(38deg)=85.6, y=-139.1*cos(38deg)=-109.6, z=11.5+56.2=67.7.
# If the planter fits this frame with margin, the 150m orbit fits.
bpy.ops.object.camera_add(location=(85.6, -109.6, 67.7))
cam2 = bpy.context.active_object
cam2.name = "CameraOrbit"
cam2.data.lens = 67
cam2.data.clip_end = 1000
look_at(cam2, target)
bpy.context.scene.camera = cam2
scene.render.filepath = os.path.join(OUT, "render-orbit-check.png")
bpy.ops.render.render(write_still=True)
print("rendered orbit check (38/68/150, 30deg FOV)")
