#!/usr/bin/env python3
"""Build photorealistic 3D studio renders of the Sybertech 48" Flat End planter.

Route: Blender 4.2 headless (Eevee), GLB imported untouched.
Geometry note (Dean, Nov 30, 2026): nothing on this planter has sharp
corners -- everything is rounded a bit. The low-poly GLB has hard edges,
so a small Bevel modifier (width 0.30", 3 segments, angle-limited) plus
smooth shading by angle softens the edges without changing the shape.
No subdivision (would distort the shape). Do not modify the GLB.

Usage:
  blender -b --python build_3d_renders.py [-- --test]
  --test renders only millstone, for lighting/material checks.

Outputs (17 PNGs + contact sheet):
  3d-renders/render-<slug>.png, 3d-renders/render-contact-sheet.jpg
"""
import json
import math
import os
import sys
from pathlib import Path

import bpy

HERE = Path(__file__).resolve().parent
GLB = Path("/home/hatch/workspace/your_files/planter-3d/planter-48in-flat-end.glb")
COLOURS_JSON = Path("/home/hatch/workspace/goals/swrl-com-planter-product-pages/files/"
                    "swrl-website-ideas/colour-switcher/colours.json")
OUT = HERE / "3d-renders"

# Colour overrides (Nov 30, 2026): chart hexes superseded by photo-matched values.
OVERRIDES = {
    "dark-brown": "563e37",   # chart #2a2420
    "millstone": "978f91",    # chart #94938b reads silvery
    "sandstone": "cdaa8d",    # chart #c4b68b reads silvery
}
STONE = {"greystone", "sandstone", "millstone", "greenstone", "bluestone"}

BEVEL_WIDTH = 0.30   # inches; small enough to keep faces/feet true
BEVEL_SEGMENTS = 3
RENDER_SIZE = 1000


def srgb_to_linear(hexval):
    h = hexval.lstrip("#")
    rgb = [int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4)]
    return tuple(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in rgb)


def clamp01(v):
    return max(0.0, min(1.0, v))


def build_material():
    """One Principled material; per-colour values are swapped in render loop."""
    mat = bpy.data.materials.new("PlanterMat")
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    bsdf.inputs["Roughness"].default_value = 0.5
    bsdf.inputs["Metallic"].default_value = 0.0
    bsdf.inputs["Specular IOR Level"].default_value = 0.5

    # Base colour node (flat colours feed straight through).
    rgb = nt.nodes.new("ShaderNodeRGB")
    rgb.name = "BaseColor"
    rgb.outputs[0].default_value = (0.5, 0.5, 0.5, 1.0)

    # Fine granite speckle for stone finishes: noise -> colour ramp -> mix.
    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.name = "StoneNoise"
    noise.inputs["Scale"].default_value = 260.0   # fine grain on a 49" object
    noise.inputs["Detail"].default_value = 2.0
    noise.inputs["Roughness"].default_value = 0.7
    noise.inputs["Distortion"].default_value = 0.0

    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.name = "StoneRamp"
    ramp.color_ramp.elements[0].position = 0.30
    ramp.color_ramp.elements[1].position = 0.72
    # stop colours are set per colour in apply_colour()
    nt.links.new(noise.outputs["Fac"], ramp.inputs["Fac"])

    mix = nt.nodes.new("ShaderNodeMixRGB")
    mix.name = "StoneMix"
    mix.blend_type = "MIX"
    mix.inputs[0].default_value = 0.0  # 0 = flat colour, 1 = stone speckle
    nt.links.new(rgb.outputs[0], mix.inputs[1])
    nt.links.new(ramp.outputs[0], mix.inputs[2])
    nt.links.new(mix.outputs[0], bsdf.inputs["Base Color"])

    # Micro bump from the same noise (stones only; strength swapped per colour).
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
        # Speckle: mostly the base colour, with scattered darker and
        # lighter flecks. Strong contrast read as black asphalt, not
        # granite -- keep the stops close to the base colour.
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
    """Point obj's -Z at target (camera convention)."""
    d = (target - obj.location)
    obj.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()


def main():
    test_only = "--test" in sys.argv
    OUT.mkdir(exist_ok=True)

    # ---- clean scene -------------------------------------------------------
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    for coll in (bpy.data.meshes, bpy.data.curves, bpy.data.cameras, bpy.data.lights):
        pass

    # ---- import GLB (read-only; never modified) ----------------------------
    bpy.ops.import_scene.gltf(filepath=str(GLB))
    obj = bpy.context.selected_objects[0]
    obj.name = "FlatEndPlanter"
    print("imported:", obj.name, "dims:", tuple(round(v, 2) for v in obj.dimensions))
    print("bbox:", [tuple(round(v, 2) for v in c) for c in obj.bound_box])

    # ---- soften the edges --------------------------------------------------
    # Smooth shading by angle (keeps the big flat faces flat, rounds the
    # shading across the small bevel faces). Then a small bevel so no edge
    # reads as a hard 90-degree corner, as on the real planter.
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    try:
        bpy.ops.object.shade_smooth_by_angle()
    except Exception as e:
        print("shade_smooth_by_angle failed, falling back to plain smooth:", e)
        bpy.ops.object.shade_smooth()
    bevel = obj.modifiers.new("EdgeSoft", "BEVEL")
    bevel.width = BEVEL_WIDTH
    bevel.segments = BEVEL_SEGMENTS
    bevel.limit_method = "ANGLE"
    bevel.harden_normals = True
    try:
        bevel.angle_limit = math.radians(35)
    except Exception:
        pass

    # ---- material ----------------------------------------------------------
    mat, nt = build_material()
    obj.data.materials.clear()
    obj.data.materials.append(mat)

    # ---- ground: none -------------------------------------------------------
    # The Eevee shadow catcher does not work in this headless/llvmpipe
    # environment: it renders as an opaque dark plane (verified Nov 30
    # with a minimal cube test -- catcher alpha 255, RGB ~16). Instead the
    # planter renders on transparency and composite_on_white.py adds a
    # soft fake shadow from the render's own alpha mask.
    pass

    # ---- world: white backdrop for the camera, dim ambient for lighting ----
    # (A single white world washes out all form; a dim world greys the
    # backdrop. Split them with a Light Path node.)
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

    # ---- studio lighting ----------------------------------------------------
    def area(name, loc, energy, size):
        bpy.ops.object.light_add(type="AREA", location=loc)
        li = bpy.context.active_object
        li.name = name
        li.data.energy = energy
        li.data.shape = "DISK"
        li.data.size = size
        return li

    # Key from the front-right, high enough to light the front face (the
    # face the camera sees). Earlier the key was too side-on, so the front
    # face got almost no direct light and read far too dark. The cast
    # shadow is faked in post (see composite_on_white.py), so the key
    # does not need to throw a visible shadow. Lights sit close and run
    # hot: the scene is 49" across, so at these distances physical
    # falloff (energy / 4*pi*d^2) needs tens of thousands of watts --
    # 3000W left the front face at RGB ~86 vs a ~151 target.
    key = area("Key", (20, -40, 32), 20000, 25)
    fill = area("Fill", (-35, -22, 18), 6000, 25)
    rim = area("Rim", (0, 35, 35), 10000, 25)
    target = (0, 0, 11)
    for li in (key, fill, rim):
        look_at(li, __import__("mathutils").Vector(target))

    # ---- camera: front three-quarter, slightly above ------------------------
    bpy.ops.object.camera_add(location=(48, -54, 33))
    cam = bpy.context.active_object
    cam.name = "Camera"
    cam.data.lens = 50
    cam.data.clip_end = 1000
    look_at(cam, __import__("mathutils").Vector(target))
    bpy.context.scene.camera = cam

    # ---- render settings: Eevee, AgX ----------------------------------------
    scene = bpy.context.scene
    scene.render.engine = "BLENDER_EEVEE_NEXT"
    scene.render.resolution_x = RENDER_SIZE
    scene.render.resolution_y = RENDER_SIZE
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_depth = "8"
    # Transparent film: AgX renders a pure-white world as grey, so render
    # the background as transparency and composite onto white afterwards
    # with PIL (composite_on_white.py). Do NOT use Blender's compositor
    # for this: the compositor works in linear space and the file output
    # re-applies AgX, turning a 1.0 white into flat ~208 grey.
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

    # ---- colours -------------------------------------------------------------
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
