#!/usr/bin/env python3
"""Build the Sybertech 24" Hanging Basket: UV GLB + verification renders.

Geometry: the STL Dean sent Dec 5, 2026
(~/workspace/user/files/24_inch_Hanging_Basket_Planter_-_SWRL.stl,
binary, 18,420 triangles; triangle-count field at offset 80, not 84).
Raw bbox in metres: X -0.3046..0.3046 (23.99 in dia), Y -0.3365..0.0000
(13.25 in tall), Z -0.3048..0.3048 (24.00 in dia). SolidWorks Y is up,
so on import the model is rotated +90 deg about X, moved so its
bottom sits at z=0, depth centred on y=0, and scaled by 39.3701 to
inches (same convention as the Sconce, 20" Square, 48" Flat End, 54"
Rectangular, 36" Bowl and 42" Round UV GLBs). The basket's Y is
entirely negative (base -0.3365, rim at 0.0), so after rotation Z is
-0.3365..0.0 and the bottom-at-z=0 step (+0.3365) puts the base on the
ground, rim up -- verified in the renders.

CHAINS: Dean asked on the 20" Hanging Basket to leave out the hanging
chains if they showed up in the STL. They do not here either: nothing
in the file extends above the rim (Y max is 0.0, the rim), and the
orbit render confirms no chain or wire geometry. The model is the
basket alone, as supplied. (The chains visible in the CMS main photo
are photo-only, not in the STL.)

FLAG: the STL measures 24" dia x 13.25" tall vs CMS Diameter 24" x
Height 12" -- 1.25" taller than the CMS. File used as-is, the live
page shows CMS specs.

Base colour: SANDSTONE (#bf9d80, 20" viewer hex). No earlier 24"
tint set exists, so the base was determined from the CMS main photo
(hanging_planter_lg_edited.png, black background): bowl-body patch
median RGB (142,113,86), R-G 29, G-B 27 -- virtually identical to the
20" Hanging Basket main photo, which sampled (141,112,87) and whose
base was Sandstone. The hue matches Sandstone (R-G 34, G-B 29) far
better than Tan (70, 33) or Millstone (8, -2); the photo is just
darker than the chart swatch under studio light. Sandstone is the
original/photo colour, like the 20" Hanging Basket.

Material: flat Sandstone named "planter_body", so the Wix viewer shows
it in Sandstone. Box-projection UVs at 1/24" (one tile = 24"), same as
the 20" UV GLB, so the canvas stone / fine-sand textures do not
stretch on the large curved faces.

Camera for the later AR_MODELS entry: cameraTarget 0m 6.6m 0m (half
the 13.25" height), cameraOrbit 38deg 68deg 70m (the ~3x rule: 60m
for the 20" basket, 80m for the 26.7" Sconce, 170m for the 55" 54",
110m for the 36" Bowl, 130m for the 42" Round).

Usage:
  blender -b --python build_24in_basket.py [-- --test]
  --test renders only the Sandstone still (skips the orbit check).

Outputs:
  planter-hanging-basket-24in-uv.glb (this folder + copy to planter-3d/),
  planter-hanging-basket-24in.blend,
  3d-renders/render-sandstone.png (front 3/4, 50mm),
  3d-renders/render-orbit-check.png (model-viewer orbit equivalent:
  38deg azimuth, 68deg polar, 70 units, 30deg vertical FOV).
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
STL = Path("/home/hatch/workspace/user/files/24_inch_Hanging_Basket_Planter_-_SWRL.stl")
OUT = HERE / "3d-renders"
GLB_OUT = HERE / "planter-hanging-basket-24in-uv.glb"
GLB_CANONICAL = Path("/home/hatch/workspace/your_files/planter-3d/planter-hanging-basket-24in-uv.glb")
BLEND_OUT = HERE / "planter-hanging-basket-24in.blend"

SCALE = 39.3701  # metres -> inches
UV_SCALE = 1 / 24.0  # one UV tile = 24" (same as the 20" UV GLB)
SANDSTONE_HEX = "bf9d80"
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
    me = bpy.data.meshes.new("Basket24STL")
    me.from_pydata(verts, [], faces)
    me.update()
    print("STL parsed: tris", n, "kept", len(faces),
          "dropped degenerate", dropped, "verts", len(verts))
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me)
    bm.free()
    obj = bpy.data.objects.new("Basket24Planter", me)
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
    # The basket's Y is entirely negative (base -0.3365, rim at 0.0), so
    # after rotation Z is -0.3365..0.0 and the bottom-at-z=0 step below
    # (+0.3365) lifts the base onto the ground.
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
    instead of stretching on the large faces."""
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
    # Round basket, symmetric in X and Y: no back to orient.
    soften(obj)
    add_box_uv(obj)

    mat, nt = build_render_material()
    obj.data.materials.clear()
    obj.data.materials.append(mat)
    apply_colour(nt, SANDSTONE_HEX, stone=True)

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

    # Studio lighting, rescaled from the 20" basket setup for a 24 x 13.25" basket.
    def area(name, loc, energy, size):
        bpy.ops.object.light_add(type="AREA", location=loc)
        li = bpy.context.active_object
        li.name = name
        li.data.energy = energy
        li.data.shape = "DISK"
        li.data.size = size
        return li

    target = mathutils.Vector((0, 0, 6.6))  # centre of the 13.25" tall basket
    key = area("Key", (16, -31, 17), 7000, 20)
    fill = area("Fill", (-29, -17, 10), 2500, 20)
    rim = area("Rim", (0, 29, 17), 3400, 20)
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

    # Render 1: Sandstone front 3/4, 50mm (orientation + framing check).
    bpy.ops.object.camera_add(location=(46, -52, 46))
    cam = bpy.context.active_object
    cam.name = "Camera"
    cam.data.lens = 50
    cam.data.clip_end = 1000
    look_at(cam, target)
    bpy.context.scene.camera = cam
    scene.render.filepath = str(OUT / "render-sandstone.png")
    bpy.ops.render.render(write_still=True)
    print("rendered Sandstone front 3/4")

    if not test_only:
        # Render 2: model-viewer orbit equivalent -- 38deg azimuth,
        # 68deg polar, 70 units from target, 30deg vertical FOV (67mm on
        # a 36mm sensor). Camera offset: horizontal 70*cos(22deg)=65.0,
        # vertical 70*sin(22deg)=26.2; x=65.0*sin(38deg)=40.0,
        # y=-65.0*cos(38deg)=-51.2, z=6.6+26.2=32.8.
        # If the basket fits this frame with margin, the 70m orbit fits.
        bpy.ops.object.camera_add(location=(40.0, -51.2, 32.8))
        cam2 = bpy.context.active_object
        cam2.name = "CameraOrbit"
        cam2.data.lens = 67
        cam2.data.clip_end = 1000
        look_at(cam2, target)
        bpy.context.scene.camera = cam2
        scene.render.filepath = str(OUT / "render-orbit-check.png")
        bpy.ops.render.render(write_still=True)
        print("rendered orbit check (38/68/70, 30deg FOV)")

    # Export: swap in a plain flat Sandstone Principled material named
    # "planter_body" (the glTF exporter carries this as baseColorFactor;
    # the node-based render material does not export).
    flat = bpy.data.materials.new("planter_body")
    flat.use_nodes = True
    bsdf = flat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (*srgb_to_linear(SANDSTONE_HEX), 1.0)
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
