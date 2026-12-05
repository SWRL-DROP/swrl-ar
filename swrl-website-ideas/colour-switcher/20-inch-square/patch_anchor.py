#!/usr/bin/env python3
"""Patch the water anchor in cutaway-anchors.json to a point on the LEFT
side of the water (mirror of the right-side point), so the Water Reservoir
label (bottom-left) and the Centre Pocket label (bottom-right) get leader
lines that do not cross. Projects the 3D point through the saved .blend's
camera -- run after build_cutaway.py (full run) has written the .blend.
"""
import json
from pathlib import Path

import bpy
import mathutils
from bpy_extras.object_utils import world_to_camera_view

HERE = Path(__file__).resolve().parent
BLEND = HERE / "planter-20in-square-cutaway.blend"
ANCHORS = HERE / "cutaway-anchors.json"

bpy.ops.wm.open_mainfile(filepath=str(BLEND))
scene = bpy.context.scene
cam = scene.camera
bpy.context.view_layer.update()
size = scene.render.resolution_x
v = world_to_camera_view(scene, cam, mathutils.Vector((-3.5, 0.0, 5.0)))
anchors = json.loads(ANCHORS.read_text())
anchors["water"] = [round(v.x * size), round((1 - v.y) * size), round(v.z, 3)]
ANCHORS.write_text(json.dumps(anchors, indent=2))
print("patched water anchor ->", anchors["water"])
