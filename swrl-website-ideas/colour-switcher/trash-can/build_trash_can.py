#!/usr/bin/env python3
"""Build the Mill 3000 in-ground trash can 3D assets from Dean's STL.

STL: Above_Ground_View_with_Ribbed_lid_and_skirt_-_SWRL_0_2nzo.stl
(binary eDrawings, 229,992 tris). Dean (Dec 2, 2026): this is the MILL 3000
above-ground view; the Mill 2000 is the same unit, just not as far into the
ground. The STL as supplied is correct.

COLOUR SECTIONS (Dean's diagram, Dec 2, 2026 — corrected from the v1 split):
Dean drew two black boundary lines on his screenshot of the coloured test
page: one at the collar's bottom edge, one just below at the body's top
edge (thin ring between them), and one just above the base flange.
  Lid:   z 28.50 - 50.25"  tapered hood + wide ribbed collar
  Can:   z 27.00 - 28.50"  thin recessed ring below the collar
         + z 0 - 3.25"     smooth base flange (two disjoint pieces, one
                            shared "Can" material so one picker colours both)
  Skirt: z 3.25 - 27.00"   ribbed body
Boundaries measured from the mesh by exact plane-intersection silhouette
(/tmp/profile_trash.py): max radius steps 15.00 -> 16.38 at z=3.25 (ribs
start = flange top), 16.38 -> 15.00 at z=27.00 (ribs end = body top),
15.00 -> 16.38 at z=28.50 (collar starts = collar bottom edge). The ring
(z 27-28.5) is the recessed r=15 band between the rib tops and the collar.

SPLIT METHOD: parts cut from the FULL mesh with bmesh bisect_plane at the
three heights, so each part holds exactly its z-range and the parts meet
exactly at the seams. (The vertical ribs run continuously through the
seams as single long triangles, so a face-centroid split mis-assigns rib
fragments.) The cut edges are left open (hidden in the assembled view).

Dean's screenshot picks (sampled from his image, Dec 2, 2026) were
Greenstone hood, Orange collar, Recycle Blue body — used for the coloured
verification still: Lid Greenstone #3d8274, Skirt Orange #e42c0f,
Can Recycle Blue #1487d8.

Outputs:
  trash-can-mill3000.blend      full-res, 4 objects (Lid/Skirt/CanRing/
                                CanFlange), black materials
  3d-renders/render-trash-can-mill3000.png          default still (all black)
  3d-renders/render-trash-can-mill3000-coloured.png  Lid Greenstone /
                                Skirt Orange / Can Recycle Blue
  3d-renders/render-trash-can-mill3000-decimated.png  same view, viewer mesh
  trash-can-mill3000.glb        VIEWER GLB, decimated, box UVs, 3 materials
  copy of the viewer GLB to ~/workspace/your_files/planter-3d/

Usage: blender -b --python build_trash_can.py
"""
import math, shutil
from pathlib import Path
import bpy
import bmesh
import mathutils
import numpy as np
from mathutils import Matrix

HERE = Path(__file__).resolve().parent
STL = Path("/home/hatch/workspace/user/files/Above_Ground_View_with_Ribbed_lid_and_skirt_-_SWRL_0_2nzo.stl")
OUT = HERE / "3d-renders"
BLEND_OUT = HERE / "trash-can-mill3000.blend"
GLB_OUT = HERE / "trash-can-mill3000.glb"
GLB_CANONICAL = Path("/home/hatch/workspace/your_files/planter-3d/trash-can-mill3000.glb")
SCALE = 39.3701
UV_SCALE = 1 / 24.0  # one UV tile = 24" (same as the 20" UV GLB)

# Dean's section boundaries (inches, from the mesh silhouette profile)
SPLIT_FLANGE_SKIRT = 3.25   # base flange top / ribbed body bottom
SPLIT_SKIRT_RING = 27.00    # ribbed body top / recessed ring bottom
SPLIT_RING_LID = 28.50      # recessed ring top / collar bottom
# (name, material, [(z, keep_below), ...], decimate ratio)
PARTS = [
    ("Lid",       "Lid",   [(SPLIT_RING_LID, False)],                              0.20),
    ("CanRing",   "Can",   [(SPLIT_SKIRT_RING, False), (SPLIT_RING_LID, True)],    0.30),
    ("Skirt",     "Skirt", [(SPLIT_FLANGE_SKIRT, False), (SPLIT_SKIRT_RING, True)], 0.30),
    ("CanFlange", "Can",   [(SPLIT_FLANGE_SKIRT, True)],                           0.30),
]
BLACK = (0.0313725, 0.0313725, 0.0313725, 1.0)
# Dean's screenshot picks, sRGB hex -> linear (for the coloured still)
COLOURS = {
    "Lid": "#3d8274",    # Greenstone
    "Skirt": "#e42c0f",  # Orange
    "Can": "#1487d8",    # Recycle Blue
}


def srgb_to_linear(hexstr):
    h = hexstr.lstrip("#")
    srgb = [int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4)]
    lin = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in srgb]
    return (*lin, 1.0)


def load_stl_fast(path):
    """Parse a binary STL with numpy (the pure-Python loop takes 8+ min
    on 230k tris) and weld verts by rounded position."""
    raw = open(path, "rb").read()
    n = int.from_bytes(raw[80:84], "little")
    arr = np.frombuffer(raw[84:], dtype=np.uint8).reshape(n, 50)
    f = arr[:, :48].view(np.float32).reshape(n, 4, 3)
    tris = f[:, 1:, :].reshape(-1, 3)
    keys = np.round(tris, 6)
    verts, inv = np.unique(keys, axis=0, return_inverse=True)
    faces = inv.reshape(n, 3)
    ok = (faces[:, 0] != faces[:, 1]) & (faces[:, 1] != faces[:, 2]) & (faces[:, 0] != faces[:, 2])
    faces = faces[ok]
    print("STL parsed: tris", n, "kept", len(faces), "verts", len(verts))
    return verts.astype(np.float64), faces


def look_at(obj, target):
    d = (target - obj.location)
    obj.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()


def make_material(name, colour):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = colour
    bsdf.inputs["Roughness"].default_value = 0.52
    bsdf.inputs["Metallic"].default_value = 0.0
    return mat


def set_material_colour(mat, colour):
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = colour


def bisect_keep(obj, z, keep_below):
    """Cut obj with a horizontal plane at height z, keeping one side.
    Faces crossing the plane are cut exactly at it."""
    me = obj.data
    bm = bmesh.new()
    bm.from_mesh(me)
    geom = bm.verts[:] + bm.edges[:] + bm.faces[:]
    bmesh.ops.bisect_plane(
        bm, geom=geom, dist=0.0001,
        plane_co=(0, 0, z), plane_no=(0, 0, 1),
        clear_outer=keep_below, clear_inner=not keep_below)
    # drop verts left with no faces after the cut
    dead = [v for v in bm.verts if not v.link_faces]
    if dead:
        bmesh.ops.delete(bm, geom=dead, context="VERTS")
    bm.to_mesh(me)
    bm.free()
    me.update()
    zs = [v.co.z for v in me.vertices]
    print(f"  bisect {obj.name} z={z} keep_{'below' if keep_below else 'above'}: "
          f"tris {len(me.polygons)}, z range {min(zs):.2f}..{max(zs):.2f}")


def add_box_uv(obj, scale=UV_SCALE):
    """Box-projection UVs at 1/24" scale (same as the 20" UV GLB / cutaway):
    each face projects onto the plane of its dominant normal axis."""
    me = obj.data
    uv = me.uv_layers.get("UVMap") or me.uv_layers.new(name="UVMap")
    for poly in me.polygons:
        n = poly.normal
        ax = 0 if abs(n.x) >= abs(n.y) and abs(n.x) >= abs(n.z) else \
            (1 if abs(n.y) >= abs(n.z) else 2)
        for li in poly.loop_indices:
            co = me.vertices[me.loops[li].vertex_index].co
            if ax == 0:
                u, v = co.y * scale, co.z * scale
            elif ax == 1:
                u, v = co.x * scale, co.z * scale
            else:
                u, v = co.x * scale, co.y * scale
            uv.data[li].uv = (u, v)
    print("box UVs on", obj.name, "faces", len(me.polygons))


def cleanup_mesh(obj):
    """Delete loose verts and degenerate faces left by decimation, then
    validate (the glTF exporter warned 'not valid' on the v1 skirt)."""
    me = obj.data
    bm = bmesh.new()
    bm.from_mesh(me)
    dead_v = [v for v in bm.verts if not v.link_faces]
    if dead_v:
        bmesh.ops.delete(bm, geom=dead_v, context="VERTS")
    bmesh.ops.dissolve_degenerate(bm, edges=bm.edges, dist=1e-6)
    bm.to_mesh(me)
    bm.free()
    me.update()
    try:
        me.validate(verbose=False)
        valid = True
    except RuntimeError as e:
        valid = f"INVALID: {e}"
    print(f"  cleaned {obj.name}: tris {len(me.polygons)}, valid={valid}")


def main():
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)

    verts, faces = load_stl_fast(str(STL))
    # Rotate +90 deg about X: (x, y, z) -> (x, -z, y), so SolidWorks Y-up
    # becomes Blender Z-up. Vectorised (per-vertex loop too slow on 115k).
    verts = np.stack([verts[:, 0], -verts[:, 2], verts[:, 1]], axis=1)
    verts[:, 2] -= verts[:, 2].min()
    verts *= SCALE
    print("stood up: bbox x", round(verts[:, 0].min(), 2), round(verts[:, 0].max(), 2),
          "y", round(verts[:, 1].min(), 2), round(verts[:, 1].max(), 2),
          "z", round(verts[:, 2].min(), 2), round(verts[:, 2].max(), 2), "in")

    # One full object, then cut each part out of a copy of it.
    me = bpy.data.meshes.new("TrashCanFullMesh")
    me.from_pydata(verts.tolist(), [], faces.tolist())
    me.update()
    full = bpy.data.objects.new("TrashCanFull", me)
    bpy.context.collection.objects.link(full)

    # One shared material per colour section (CanRing + CanFlange share "Can"
    # so one picker colours both pieces).
    mats = {name: make_material(name, BLACK) for name in ("Lid", "Skirt", "Can")}

    objs = {}
    for name, mat_name, cut_list, _ratio in PARTS:
        obj = full.copy()
        obj.data = full.data.copy()
        obj.data.name = name + "Mesh"
        obj.name = name
        bpy.context.collection.objects.link(obj)
        for z, keep_below in cut_list:
            bisect_keep(obj, z, keep_below)
        for p in obj.data.polygons:
            p.use_smooth = True
        obj.data.materials.append(mats[mat_name])
        objs[name] = obj
        print(f"part {name} (mat {mat_name}): tris {len(obj.data.polygons)}, "
              f"verts {len(obj.data.vertices)}")

    # The full object is no longer needed.
    bpy.data.objects.remove(full, do_unlink=True)

    # ---- studio: world + lights (same as the inspect renders, which read well)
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
    wnt.links.new(mix_shader.outputs[0], wnt.nodes["World Output"].inputs["Surface"])

    def area(name, loc, energy, size):
        bpy.ops.object.light_add(type="AREA", location=loc)
        li = bpy.context.active_object
        li.name = name
        li.data.energy = energy
        li.data.shape = "DISK"
        li.data.size = size
        return li

    target = mathutils.Vector((0, 0, 25))
    for li, loc, e in (("Key", (25, -45, 40), 8000),
                       ("Fill", (-40, -25, 20), 3000),
                       ("Rim", (0, 40, 45), 4000)):
        l = area(li, loc, e, 25)
        look_at(l, target)

    scene = bpy.context.scene
    scene.render.engine = "BLENDER_EEVEE_NEXT"
    scene.render.resolution_x = 1000
    scene.render.resolution_y = 1000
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

    # Camera: front 3/4, object is 50.25" tall (vs 23" planter at ~61" dist).
    bpy.ops.object.camera_add(location=(76, -87, 91))
    cam = bpy.context.active_object
    cam.name = "Camera"
    cam.data.lens = 50
    cam.data.clip_end = 1000
    look_at(cam, target)
    scene.camera = cam

    # Save the full-res model first.
    bpy.ops.wm.save_as_mainfile(filepath=str(BLEND_OUT))
    print("saved blend:", BLEND_OUT)

    # Default still: all black, 3/4 view.
    OUT.mkdir(exist_ok=True)
    scene.render.filepath = str(OUT / "render-trash-can-mill3000.png")
    bpy.ops.render.render(write_still=True)
    print("rendered default still")

    # Coloured still: Dean's screenshot picks per new section.
    for mat_name, hexstr in COLOURS.items():
        set_material_colour(mats[mat_name], srgb_to_linear(hexstr))
    scene.render.filepath = str(OUT / "render-trash-can-mill3000-coloured.png")
    bpy.ops.render.render(write_still=True)
    print("rendered coloured still (Lid Greenstone / Skirt Orange / Can Recycle Blue)")
    for mat_name in mats:
        set_material_colour(mats[mat_name], BLACK)

    # ---- viewer GLB: decimate each part, clean up, add box UVs, export.
    for name, _mat_name, _cuts, ratio in PARTS:
        obj = objs[name]
        bpy.context.view_layer.objects.active = obj
        obj.select_set(True)
        mod = obj.modifiers.new("Decimate", "DECIMATE")
        mod.decimate_type = "COLLAPSE"
        mod.ratio = ratio
        bpy.ops.object.modifier_apply(modifier=mod.name)
        obj.select_set(False)
        print(f"decimated {name}: tris now {len(obj.data.polygons)}")
        cleanup_mesh(obj)
        add_box_uv(obj)

    # Decimated still (same view) to confirm the ribs survive decimation.
    scene.render.filepath = str(OUT / "render-trash-can-mill3000-decimated.png")
    bpy.ops.render.render(write_still=True)
    print("rendered decimated still")

    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.export_scene.gltf(filepath=str(GLB_OUT), export_format="GLB")
    print("exported viewer GLB:", GLB_OUT, GLB_OUT.stat().st_size, "bytes")
    shutil.copy(GLB_OUT, GLB_CANONICAL)
    print("copied GLB to:", GLB_CANONICAL)
    print("DONE")


if __name__ == "__main__":
    main()
