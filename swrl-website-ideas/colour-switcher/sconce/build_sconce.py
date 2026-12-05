#!/usr/bin/env python3
"""Build the Sybertech Sconce wall planter: UV GLB + verification renders.

Geometry: the STL Dean sent Dec 3, 2026
(~/workspace/user/files/Sconce_Planter_-_SWRL.stl, binary, 30,268
triangles). Raw bbox in metres: X -0.3394..0.3394 (26.73 in wide),
Y -0.3678..0.0565 (16.71 in tall), Z -0.3368..0.0288 (14.39 in deep).
SolidWorks Y is up, so on import the model is rotated +90 deg about X,
moved so its bottom sits at z=0, depth centred on y=0, and scaled by
39.3701 to inches (same convention as the 20" Square and 48" Flat End
UV GLBs). The flat back is detected empirically (the side with many
coplanar verts at one Y extreme) and turned to face +Y (away from the
front camera at -Y); the sconce is symmetric in X, so a 180 deg Z
rotation to fix the back is safe.

FLAG (not a blocker): the STL measures 26.73 x 16.71 x 14.39 in, a bit
larger than the CMS values (24" dia, 13" W, 16.25" H). The file is
Dean's as supplied and is used as-is.

Material: flat Millstone (#736b6d, the Sconce's original photo colour)
named "planter_body", so the Wix viewer shows it in Millstone, matching
the 20" Square convention ("Shown in black" there; Millstone here).
Box-projection UVs at 1/24" (one tile = 24"), same as the 20" UV GLB,
so the canvas stone / fine-sand textures do not stretch on the large
flat faces.

Usage:
  blender -b --python build_sconce.py [-- --test]
  --test renders only the Millstone still (skips the orbit check).

Outputs:
  planter-sconce-uv.glb (this folder + copy to planter-3d/),
  planter-sconce.blend,
  3d-renders/render-millstone.png (front 3/4, 50mm),
  3d-renders/render-orbit-check.png (model-viewer orbit equivalent:
  38deg azimuth, 68deg polar, 80 units, 30deg vertical FOV).
"""
import math
import shutil
import struct
import sys
from pathlib import Path

import bpy
import bmesh
import mathutils

HERE = Path(__file__).resolve().parent
STL = Path("/home/hatch/workspace/user/files/Sconce_Planter_-_SWRL.stl")
OUT = HERE / "3d-renders"
GLB_OUT = HERE / "planter-sconce-uv.glb"
GLB_CANONICAL = Path("/home/hatch/workspace/your_files/planter-3d/planter-sconce-uv.glb")
BLEND_OUT = HERE / "planter-sconce.blend"

SCALE = 39.3701  # metres -> inches
UV_SCALE = 1 / 24.0  # one UV tile = 24" (same as the 20" UV GLB)
MILLSTONE_HEX = "736b6d"
STONE = {"greystone", "sandstone", "millstone", "greenstone", "bluestone"}
RENDER_SIZE = 1000


def load_stl_mesh(path):
    """Parse a binary STL by hand (the io_mesh_stl addon is not enabled
    in this headless build) and build a Blender mesh with shared verts.
    Degenerate triangles (repeated vertex) are dropped."""
    with open(path, "rb") as f:
        f.read(80)  # header
        (n,) = struct.unpack("<I", f.read(4))
        verts = []
        faces = []
        vmap = {}
        dropped = 0
        for _ in range(n):
            vals = struct.unpack("<12fH", f.read(50))
            idx = []
            for v in range(3):
                p = (vals[3 + v * 3], vals[4 + v * 3], vals[5 + v * 3])
                key = (round(p[0], 6), round(p[1], 6), round(p[2], 6))
                if key not in vmap:
                    vmap[key] = len(verts)
                    verts.append(p)
                idx.append(vmap[key])
            if len(set(idx)) < 3:
                dropped += 1
                continue
            faces.append(tuple(idx))
    me = bpy.data.meshes.new("SconcePlanterSTL")
    me.from_pydata(verts, [], faces)
    me.update()
    print("STL parsed: tris", n, "kept", len(faces),
          "dropped degenerate", dropped, "verts", len(verts))
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me)
    bm.free()
    obj = bpy.data.objects.new("SconcePlanter", me)
    bpy.context.collection.objects.link(obj)
    return obj, len(faces)


def bbox(me):
    xs = [v.co.x for v in me.vertices]
    ys = [v.co.y for v in me.vertices]
    zs = [v.co.z for v in me.vertices]
    return (min(xs), max(xs)), (min(ys), max(ys)), (min(zs), max(zs))


def import_stl():
    """Import, stand up (SolidWorks Y-up -> Blender Z-up), bottom at z=0,
    depth centred on y=0, scale metres -> inches. Transforms are applied
    to the MESH DATA directly with me.transform()."""
    from mathutils import Matrix
    obj, ntris = load_stl_mesh(str(STL))
    me = obj.data
    (xr, yr, zr) = bbox(me)
    print("raw STL bbox (m): x", tuple(round(v, 4) for v in xr),
          "y", tuple(round(v, 4) for v in yr),
          "z", tuple(round(v, 4) for v in zr))
    # SolidWorks Y is up: rotate +90 deg about X so Y -> Z.
    me.transform(Matrix.Rotation(math.radians(90), 4, "X"))
    me.update()
    (xr, yr, zr) = bbox(me)
    print("after rotation (m): x", tuple(round(v, 4) for v in xr),
          "y", tuple(round(v, 4) for v in yr),
          "z", tuple(round(v, 4) for v in zr))
    # Bottom at z=0.
    me.transform(Matrix.Translation((0, 0, -zr[0])))
    # Metres -> inches (bottom stays at z=0: scaling about the origin).
    me.transform(Matrix.Scale(SCALE, 4))
    me.update()
    # Depth centred on y=0 (so the model-viewer orbit target z=0 is the
    # depth centre, and the AR model sits centred on the ground).
    (xr, yr, zr) = bbox(me)
    me.transform(Matrix.Translation((0, -(yr[0] + yr[1]) / 2.0, 0)))
    me.update()
    (xr, yr, zr) = bbox(me)
    print("final mesh bbox (in): x", tuple(round(v, 2) for v in xr),
          "y", tuple(round(v, 2) for v in yr),
          "z", tuple(round(v, 2) for v in zr))
    print("imported STL:", obj.name, "tris:", ntris,
          "dims (in):", tuple(round(v, 2) for v in obj.dimensions))
    return obj


def orient_flat_back(obj):
    """The flat back is the Y extreme with many coplanar verts. It must
    face +Y (away from the front camera at -Y). The sconce is symmetric
    in X, so a 180 deg rotation about Z (which also flips X) is safe."""
    from mathutils import Matrix
    me = obj.data
    (xr, yr, zr) = bbox(me)
    xs = [v.co.x for v in me.vertices]
    print("X symmetry: min", round(min(xs), 3), "max", round(max(xs), 3),
          "asymmetry", round(abs(min(xs) + max(xs)), 4), "in")
    assert abs(min(xs) + max(xs)) < 0.05, "model is NOT symmetric in X"
    ys = [v.co.y for v in me.vertices]
    tol = 0.02
    n_min = sum(1 for y in ys if abs(y - yr[0]) < tol)
    n_max = sum(1 for y in ys if abs(y - yr[1]) < tol)
    print("verts within 0.02in of Y min:", n_min, " Y max:", n_max)
    if n_min > n_max:
        print("flat back is at -Y; rotating 180 deg about Z")
        me.transform(Matrix.Rotation(math.radians(180), 4, "Z"))
        me.update()
        (xr, yr, zr) = bbox(me)
        print("after back fix bbox (in): x", tuple(round(v, 2) for v in xr),
              "y", tuple(round(v, 2) for v in yr),
              "z", tuple(round(v, 2) for v in zr))
    else:
        print("flat back is at +Y already; no rotation needed")


def soften(obj):
    """Smooth shading by angle only. No Bevel modifier: the STL is dense
    triangulated CAD data whose corners are already rounded in
    SolidWorks; a bevel pass over that mesh hangs the render."""
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    try:
        bpy.ops.object.shade_smooth_by_angle()
    except Exception as e:
        print("shade_smooth_by_angle failed, falling back to plain smooth:", e)
        bpy.ops.object.shade_smooth()
    obj.select_set(False)


def add_box_uv(obj, scale=UV_SCALE):
    """Box-projection UVs at 1/24" scale (one tile = 24"), same approach
    as the 20" UV GLB: each face projects onto the plane of its dominant
    normal axis. UVs deliberately span beyond [0,1] so textures tile
    instead of stretching on the large flat faces."""
    me = obj.data
    uv = me.uv_layers.get("UVMap") or me.uv_layers.new(name="UVMap")
    for poly in me.polygons:
        n = poly.normal
        ax = 0 if abs(n.x) >= abs(n.y) and abs(n.x) >= abs(n.z) else \
            (1 if abs(n.y) >= abs(n.z) else 2)
        for li in poly.loop_indices:
            co = me.vertices[me.loops[li].vertex_index].co
            if ax == 0:      # normal +-X -> YZ plane
                u, v = co.y * scale, co.z * scale
            elif ax == 1:    # normal +-Y -> XZ plane
                u, v = co.x * scale, co.z * scale
            else:            # normal +-Z -> XY plane
                u, v = co.x * scale, co.y * scale
            uv.data[li].uv = (u, v)
    us = [d.uv[0] for d in uv.data]
    vs = [d.uv[1] for d in uv.data]
    print("box UVs on", obj.name, "verts", len(me.vertices),
          "faces", len(me.polygons),
          "u", round(min(us), 2), "..", round(max(us), 2),
          "v", round(min(vs), 2), "..", round(max(vs), 2))


# ---------------------------------------------------------------- material
def srgb_to_linear(hexval):
    h = hexval.lstrip("#")
    rgb = [int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4)]
    return tuple(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in rgb)


def clamp01(v):
    return max(0.0, min(1.0, v))


def build_render_material():
    """Node-based stone material for the verification renders (same setup
    as the 20" renders). NOT used for the GLB export: the glTF exporter
    does not carry the node setup into a baseColorFactor, so the export
    uses a plain Principled material instead (see export step)."""
    mat = bpy.data.materials.new("PlanterMat")
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    bsdf.inputs["Roughness"].default_value = 0.5
    bsdf.inputs["Metallic"].default_value = 0.0
    bsdf.inputs["Specular IOR Level"].default_value = 0.5
    rgb = nt.nodes.new("ShaderNodeRGB")
    rgb.name = "BaseColor"
    rgb.outputs[0].default_value = (0.5, 0.5, 0.5, 1.0)
    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.name = "StoneNoise"
    noise.inputs["Scale"].default_value = 260.0
    noise.inputs["Detail"].default_value = 2.0
    noise.inputs["Roughness"].default_value = 0.7
    noise.inputs["Distortion"].default_value = 0.0
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.name = "StoneRamp"
    ramp.color_ramp.elements[0].position = 0.30
    ramp.color_ramp.elements[1].position = 0.72
    nt.links.new(noise.outputs["Fac"], ramp.inputs["Fac"])
    mix = nt.nodes.new("ShaderNodeMixRGB")
    mix.name = "StoneMix"
    mix.blend_type = "MIX"
    mix.inputs[0].default_value = 0.0
    nt.links.new(rgb.outputs[0], mix.inputs[1])
    nt.links.new(ramp.outputs[0], mix.inputs[2])
    nt.links.new(mix.outputs[0], bsdf.inputs["Base Color"])
    bump = nt.nodes.new("ShaderNodeBump")
    bump.name = "StoneBump"
    bump.inputs["Strength"].default_value = 0.0
    bump.inputs["Distance"].default_value = 0.03
    nt.links.new(noise.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    return mat, nt


def apply_colour(nt, hexval, stone):
    lin = srgb_to_linear(hexval)
    rgb = nt.nodes["BaseColor"]
    rgb.outputs[0].default_value = (*lin, 1.0)
    mix = nt.nodes["StoneMix"]
    bump = nt.nodes["StoneBump"]
    ramp = nt.nodes["StoneRamp"]
    if stone:
        dark = tuple(clamp01(c * 0.82) for c in lin)
        light = tuple(clamp01(c * 1.15 + 0.01) for c in lin)
        ramp.color_ramp.elements[0].position = 0.35
        ramp.color_ramp.elements[1].position = 0.65
        ramp.color_ramp.elements[0].color = (*dark, 1.0)
        ramp.color_ramp.elements[1].color = (*light, 1.0)
        mix.inputs[0].default_value = 1.0
        bump.inputs["Strength"].default_value = 0.15
    else:
        mix.inputs[0].default_value = 0.0
        bump.inputs["Strength"].default_value = 0.0


def look_at(obj, target):
    d = (target - obj.location)
    obj.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()


def main():
    test_only = "--test" in sys.argv
    OUT.mkdir(exist_ok=True)

    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)

    obj = import_stl()
    orient_flat_back(obj)
    soften(obj)
    add_box_uv(obj)

    mat, nt = build_render_material()
    obj.data.materials.clear()
    obj.data.materials.append(mat)
    apply_colour(nt, MILLSTONE_HEX, stone=True)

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

    # Studio lighting, rescaled from the 20" setup for a 27 x 17" object.
    def area(name, loc, energy, size):
        bpy.ops.object.light_add(type="AREA", location=loc)
        li = bpy.context.active_object
        li.name = name
        li.data.energy = energy
        li.data.shape = "DISK"
        li.data.size = size
        return li

    target = mathutils.Vector((0, 0, 8.35))  # centre of the 16.71" tall planter
    key = area("Key", (12, -24, 14), 4000, 15)
    fill = area("Fill", (-22, -13, 8), 1500, 15)
    rim = area("Rim", (0, 22, 16), 2000, 15)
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
    try:
        scene.eevee.use_gtao = True
        scene.eevee.gtao_distance = 4.0
        scene.eevee.gtao_factor = 0.5
    except Exception as e:
        print("GTAO not available:", e)

    # Render 1: Millstone front 3/4, 50mm (orientation + framing check).
    bpy.ops.object.camera_add(location=(35, -40, 35))
    cam = bpy.context.active_object
    cam.name = "Camera"
    cam.data.lens = 50
    cam.data.clip_end = 1000
    look_at(cam, target)
    bpy.context.scene.camera = cam
    scene.render.filepath = str(OUT / "render-millstone.png")
    bpy.ops.render.render(write_still=True)
    print("rendered Millstone front 3/4")

    if not test_only:
        # Render 2: model-viewer orbit equivalent -- 38deg azimuth,
        # 68deg polar, 80 units from target, 30deg vertical FOV (67mm on
        # a 36mm sensor). Camera offset: horizontal 80*cos(22deg)=74.2,
        # vertical 80*sin(22deg)=30.0; x=74.2*sin(38deg)=45.7,
        # y=-74.2*cos(38deg)=-58.5, z=8.35+30.0=38.35.
        # If the planter fits this frame with margin, the 80m orbit fits.
        bpy.ops.object.camera_add(location=(45.7, -58.5, 38.35))
        cam2 = bpy.context.active_object
        cam2.name = "CameraOrbit"
        cam2.data.lens = 67
        cam2.data.clip_end = 1000
        look_at(cam2, target)
        bpy.context.scene.camera = cam2
        scene.render.filepath = str(OUT / "render-orbit-check.png")
        bpy.ops.render.render(write_still=True)
        print("rendered orbit check (38/68/80, 30deg FOV)")

    # Export: swap in a plain flat Millstone Principled material named
    # "planter_body" (the glTF exporter carries this as baseColorFactor;
    # the node-based render material does not export).
    flat = bpy.data.materials.new("planter_body")
    flat.use_nodes = True
    bsdf = flat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (*srgb_to_linear(MILLSTONE_HEX), 1.0)
    bsdf.inputs["Roughness"].default_value = 0.52
    bsdf.inputs["Metallic"].default_value = 0.0
    obj.data.materials.clear()
    obj.data.materials.append(flat)

    bpy.ops.wm.save_as_mainfile(filepath=str(BLEND_OUT))
    print("saved blend:", BLEND_OUT)
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.export_scene.gltf(filepath=str(GLB_OUT), export_format="GLB")
    print("exported GLB:", GLB_OUT, GLB_OUT.stat().st_size, "bytes")
    shutil.copy(GLB_OUT, GLB_CANONICAL)
    print("copied GLB to:", GLB_CANONICAL)
    print("DONE")


if __name__ == "__main__":
    main()
