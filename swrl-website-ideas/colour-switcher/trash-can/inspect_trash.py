#!/usr/bin/env python3
"""Inspect the Mill 3000 trash can STL: fast numpy load, stand up, render side + 3/4 views."""
import math
from pathlib import Path
import bpy
import numpy as np
from mathutils import Matrix

HERE = Path(__file__).resolve().parent
STL = Path("/home/hatch/workspace/user/files/Above_Ground_View_with_Ribbed_lid_and_skirt_-_SWRL_0_2nzo.stl")
OUT = HERE / "3d-renders"
SCALE = 39.3701

def load_stl_fast(path):
    raw = open(path, "rb").read()
    n = int.from_bytes(raw[80:84], "little")
    arr = np.frombuffer(raw[84:], dtype=np.uint8).reshape(n, 50)
    f = arr[:, :48].view(np.float32).reshape(n, 4, 3)
    tris = f[:, 1:, :]  # (n,3,3) verts
    # weld by rounded position
    flat = tris.reshape(-1, 3)
    keys = np.round(flat, 6)
    _, inv = np.unique(keys, axis=0, return_inverse=True)
    verts = np.unique(keys, axis=0)
    faces = inv.reshape(n, 3)
    # drop degenerate
    ok = (faces[:, 0] != faces[:, 1]) & (faces[:, 1] != faces[:, 2]) & (faces[:, 0] != faces[:, 2])
    faces = faces[ok]
    print("STL parsed: tris", n, "kept", len(faces), "verts", len(verts))
    me = bpy.data.meshes.new("TrashCanSTL")
    me.from_pydata(verts.tolist(), [], faces.tolist())
    me.update()
    obj = bpy.data.objects.new("TrashCan", me)
    bpy.context.collection.objects.link(obj)
    return obj

def look_at(obj, target):
    d = (target - obj.location)
    obj.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()

def main():
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    obj = load_stl_fast(str(STL))
    me = obj.data
    me.transform(Matrix.Rotation(math.radians(90), 4, "X"))
    me.update()
    zs = np.array([v.co.z for v in me.vertices])
    me.transform(Matrix.Translation((0, 0, -zs.min())))
    me.transform(Matrix.Scale(SCALE, 4))
    me.update()
    xs = [v.co.x for v in me.vertices]; ys = [v.co.y for v in me.vertices]; zs = [v.co.z for v in me.vertices]
    print("final bbox (in): x", round(min(xs),2), round(max(xs),2),
          "y", round(min(ys),2), round(max(ys),2), "z", round(min(zs),2), round(max(zs),2))
    print("dims:", tuple(round(v,2) for v in obj.dimensions))
    for p in me.polygons:
        p.use_smooth = True
    mat = bpy.data.materials.new("InspectGrey")
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (0.55, 0.55, 0.58, 1.0)
    bsdf.inputs["Roughness"].default_value = 0.55
    obj.data.materials.append(mat)
    world = bpy.data.worlds["World"]; world.use_nodes = True
    wnt = world.node_tree
    bg = wnt.nodes["Background"]
    bg.inputs["Color"].default_value = (1, 1, 1, 1)
    bg.inputs["Strength"].default_value = 1.0
    def area(name, loc, energy, size):
        bpy.ops.object.light_add(type="AREA", location=loc)
        li = bpy.context.active_object; li.name = name
        li.data.energy = energy; li.data.shape = "DISK"; li.data.size = size
        return li
    target = mathutils.Vector((0, 0, 25)) if False else None
    import mathutils
    target = mathutils.Vector((0, 0, 25))
    for li, loc, e in (("Key", (25, -45, 40), 8000), ("Fill", (-40, -25, 20), 3000), ("Rim", (0, 40, 45), 4000)):
        l = area(li, loc, e, 25); look_at(l, target)
    scene = bpy.context.scene
    scene.render.engine = "BLENDER_EEVEE_NEXT"
    scene.render.resolution_x = 1000; scene.render.resolution_y = 1000
    scene.render.image_settings.file_format = "PNG"
    scene.render.film_transparent = False
    scene.view_settings.view_transform = "AgX"
    scene.eevee.taa_render_samples = 64
    scene.eevee.use_soft_shadows = True
    bpy.ops.object.camera_add(location=(0, -85, 25))
    cam = bpy.context.active_object; cam.data.lens = 50; cam.data.clip_end = 1000
    look_at(cam, target); scene.camera = cam
    scene.render.filepath = str(OUT / "inspect-side.png")
    bpy.ops.render.render(write_still=True)
    print("rendered side")
    cam.location = (48, -58, 52)
    look_at(cam, target)
    scene.render.filepath = str(OUT / "inspect-34.png")
    bpy.ops.render.render(write_still=True)
    print("rendered 3/4")
    bpy.ops.wm.save_as_mainfile(filepath=str(HERE / "trash-can-inspect.blend"))
    print("DONE")

if __name__ == "__main__":
    main()
