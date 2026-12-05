#!/usr/bin/env python3
"""Build + render the Sybertech 20" Square planter in all 17 colours.

Geometry: the SolidWorks STL Dean sent Dec 1, 2026
(~/workspace/user/files/20in_Square_Planter_-_SWRL.stl, binary, 28,474
triangles, "STL file generated from eDrawings"). Verified bbox in metres:
0.498 x 0.584 x 0.498 = 19.6 x 23.0 x 19.6 in. SolidWorks Y is up, so on
import the model is rotated +90 deg about X, moved so its bottom sits at
z=0, and scaled by 39.3701 to inches (matching the flat-end GLB, which
is in inches). The .sldprt could not be converted (no local converter
reads it; never uploaded anywhere) -- the STL replaces both the .sldprt
and the earlier drawing-based estimates (see dimensions-from-drawings.md).

Geometry note (Dean): nothing on this planter has sharp corners --
everything is rounded a bit. The STL's corners are already rounded in
the SolidWorks geometry; smooth shading by angle is applied, and no
Bevel modifier is used (a bevel pass over the dense triangulated STL
mesh hangs the render).

Route: Blender 4.2 headless (Eevee). Same studio setup as the 48"
flat-end renders (Nov 30, 2026), rescaled for a 20 x 23" object:
front 3/4 corner view, 50mm, 1000x1000, AgX, transparent film, soft
shadow faked in post by composite_on_white.py.

Usage:
  blender -b --python build_3d_renders.py [-- --test]
  --test renders only millstone, for lighting/material checks.

Outputs:
  3d-renders/render-<slug>.png (17), planter-20in-square.blend,
  planter-20in-square.glb (in this folder; also copied to
  ~/workspace/your_files/planter-3d/ beside the flat-end GLB).
  Then run composite_on_white.py and build_contact_sheet.py.
"""
import json
import math
import shutil
import struct
import sys
from pathlib import Path

import bpy
import bmesh
import mathutils

HERE = Path(__file__).resolve().parent
STL = Path("/home/hatch/workspace/user/files/20in_Square_Planter_-_SWRL.stl")
COLOURS_JSON = Path("/home/hatch/workspace/goals/swrl-com-planter-product-pages/files/"
                    "swrl-website-ideas/colour-switcher/colours.json")
OUT = HERE / "3d-renders"
GLB_OUT = HERE / "planter-20in-square.glb"
GLB_CANONICAL = Path("/home/hatch/workspace/your_files/planter-3d/planter-20in-square.glb")
BLEND_OUT = HERE / "planter-20in-square.blend"

SCALE = 39.3701  # metres -> inches

# Colour overrides (Nov 30, 2026): chart hexes superseded by photo-matched values.
# Millstone, Sandstone, Greystone darkened again Dec 2, 2026 per Dean.
OVERRIDES = {
    "dark-brown": "563e37",   # chart #2a2420
    "millstone": "736b6d",    # was #7d7577; darker again, Dec 2, 2026
    "sandstone": "bf9d80",    # was #cdaa8d; darker, Dec 2, 2026
    "greystone": "9c9b96",    # chart #b7b6b1; darker, Dec 2, 2026
    "orange": "b92f15",       # chart #e42c0f; toned down Dec 2, 2026 per Dean (was washing out inside edges)
}
STONE = {"greystone", "sandstone", "millstone", "greenstone", "bluestone"}

BEVEL_WIDTH = 0.25   # inches; small enough to keep faces true
BEVEL_SEGMENTS = 3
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
    me = bpy.data.meshes.new("SquarePlanterSTL")
    me.from_pydata(verts, [], faces)
    me.update()
    print("STL parsed: tris", n, "kept", len(faces),
          "dropped degenerate", dropped, "verts", len(verts))
    # STL winding is CCW-outward; recalc to be sure the normals point out.
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me)
    bm.free()
    obj = bpy.data.objects.new("SquarePlanter20in", me)
    bpy.context.collection.objects.link(obj)
    return obj, len(faces)


def mesh_bbox_z(me):
    zs = [v.co.z for v in me.vertices]
    return min(zs), max(zs)


def import_stl():
    """Import the STL, stand it up (SolidWorks Y-up -> Blender Z-up),
    put its bottom at z=0, scale metres -> inches.

    NOTE: transforms are applied to the MESH DATA directly with
    me.transform() -- bpy.ops.object.transform_apply silently does
    nothing here (it needs a selection), which left the first test
    render mis-framed with the height still on the wrong axis."""
    from mathutils import Matrix
    obj, ntris = load_stl_mesh(str(STL))
    me = obj.data
    # SolidWorks Y is up: rotate +90 deg about X so Y -> Z.
    me.transform(Matrix.Rotation(math.radians(90), 4, "X"))
    me.update()
    zmin, zmax = mesh_bbox_z(me)
    print("after rotation, mesh z range (m):", round(zmin, 4), round(zmax, 4))
    # Bottom at z=0.
    me.transform(Matrix.Translation((0, 0, -zmin)))
    # Metres -> inches (bottom stays at z=0: scaling about the origin).
    me.transform(Matrix.Scale(SCALE, 4))
    me.update()
    zmin, zmax = mesh_bbox_z(me)
    xs = [v.co.x for v in me.vertices]
    ys = [v.co.y for v in me.vertices]
    print("final mesh bbox (in): x", round(min(xs), 2), round(max(xs), 2),
          "y", round(min(ys), 2), round(max(ys), 2),
          "z", round(zmin, 2), round(zmax, 2))
    print("imported STL:", obj.name, "tris:", ntris,
          "dims (in):", tuple(round(v, 2) for v in obj.dimensions))
    return obj


def soften(obj):
    """Smooth shading by angle only. NOTE: no Bevel modifier here -- the
    STL is dense triangulated CAD data (28k tris) whose corners are
    already rounded in SolidWorks (Dean's rule is satisfied by the CAD
    geometry itself). A bevel pass over that mesh hangs the render
    (10+ min, killed Dec 1); smooth shading is all it needs."""
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    try:
        bpy.ops.object.shade_smooth_by_angle()
    except Exception as e:
        print("shade_smooth_by_angle failed, falling back to plain smooth:", e)
        bpy.ops.object.shade_smooth()
    obj.select_set(False)


# ---------------------------------------------------------------- material
def srgb_to_linear(hexval):
    h = hexval.lstrip("#")
    rgb = [int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4)]
    return tuple(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in rgb)


def clamp01(v):
    return max(0.0, min(1.0, v))


def build_material():
    """One Principled material; per-colour values are swapped in render loop.
    Same node setup as the 48" flat-end renders (Nov 30, 2026)."""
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
    soften(obj)

    mat, nt = build_material()
    obj.data.materials.clear()
    obj.data.materials.append(mat)

    # World: white for the camera, dim ambient for lighting (flat-end setup).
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

    # Studio lighting, rescaled from the flat-end setup (49" object) for a
    # 20 x 23" object: light distances roughly halved, energies ~1/4.
    def area(name, loc, energy, size):
        bpy.ops.object.light_add(type="AREA", location=loc)
        li = bpy.context.active_object
        li.name = name
        li.data.energy = energy
        li.data.shape = "DISK"
        li.data.size = size
        return li

    target = (0, 0, 11.5)  # centre of the 23" tall planter
    key = area("Key", (10, -20, 16), 4000, 15)
    fill = area("Fill", (-18, -11, 9), 1500, 15)
    rim = area("Rim", (0, 18, 18), 2000, 15)
    for li in (key, fill, rim):
        look_at(li, mathutils.Vector(target))

    # Camera: front 3/4 corner view (like drawing 4), slightly above.
    # Distance ~61" frames the 23" height with margin at 50mm.
    bpy.ops.object.camera_add(location=(35, -40, 42))
    cam = bpy.context.active_object
    cam.name = "Camera"
    cam.data.lens = 50
    cam.data.clip_end = 1000
    look_at(cam, mathutils.Vector(target))
    bpy.context.scene.camera = cam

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

    # Save the model: .blend + GLB (modifiers applied on export).
    bpy.ops.wm.save_as_mainfile(filepath=str(BLEND_OUT))
    print("saved blend:", BLEND_OUT)
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.export_scene.gltf(filepath=str(GLB_OUT), export_format="GLB")
    print("exported GLB:", GLB_OUT)
    shutil.copy(GLB_OUT, GLB_CANONICAL)
    print("copied GLB to:", GLB_CANONICAL)

    colours = json.loads(COLOURS_JSON.read_text())
    for c in colours:
        c["hex"] = OVERRIDES.get(c["slug"], c["hex"])
    if test_only:
        colours = [c for c in colours if c["slug"] == "millstone"]

    for c in colours:
        apply_colour(nt, c["hex"], c["slug"] in STONE)
        scene.render.filepath = str(OUT / f"render-{c['slug']}.png")
        bpy.ops.render.render(write_still=True)
        print("rendered", c["slug"], c["hex"], "stone" if c["slug"] in STONE else "flat")

    print("DONE", len(colours), "renders in", OUT)


if __name__ == "__main__":
    main()
