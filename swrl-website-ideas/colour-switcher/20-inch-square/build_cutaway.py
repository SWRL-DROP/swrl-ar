#!/usr/bin/env python3
"""Build the 20" Square planter CUTAWAY: half-sectioned shell (STL) + soil
+ water, rendered as a labelled still and exported as a cutaway GLB.

Geometry (all measured from the SolidWorks STL, Dec 2, 2026 -- see probes
in /tmp/probe_stl.py .. probe5.py):
- Shell: the STL itself, cut in half at y=0 (camera side removed, y<0).
  Camera sits at (35,-40,42), so the y>0 half is kept and the cut face
  looks at the camera, like the reference cutaway. The shell carries
  box-projection UVs at 1/24" scale (same as the UV GLB) so the test page
  can apply the stone speckle texture to it in Cutaway mode.
- The planter is double-walled above the soil-cavity floor (z=9): an inner
  soil tub + outer shell with a hollow gap between them. The cut shows
  that gap as a recessed channel (honest to the CAD). A flat blue "void
  ribbon" covering that gap was tried Dec 2, 2026 (round 3) and REMOVED
  the same day at Dean's direction: in Black the flat faces read as big
  grey boards stuck inside the planter, "way worse". Without it the
  camera may again see the soil's dark side face through the void beside
  the filler tube (a thin dark sliver Dean flagged Dec 2) -- that is the
  accepted lesser flaw; do not re-add the ribbon.
- Soil: lofted rounded-square prism matching the cavity interior
  (inner-face half-width vs z, measured from the STL), z=9.1..22, top
  1" below the rim with a slightly uneven surface (+/-0.25"). The prism
  is boolean-cut against the FULL shell first (the shell is a watertight
  solid: 0 bad edges), so the soil follows the true cavity interior --
  notched around the diagonal filler-tube chute and the square rib ring
  at z~12.5 that the plain prism poked through (Dean's Dec 2 screenshot:
  a brown sliver beside the filler tube). Then a 0.996 x/y inset so no
  soil face is coplanar with the shell interior. (A further 0.20"
  clearance cut around the filler chute was tried Dec 2, 2026 and
  removed with the ribbon -- see above.) The cut face is capped
  from the actual y=0 boundary loop (the chute crosses y=0, so a
  ring-built cap would poke out). Textured with a generated granular
  dark-brown soil image (cutaway-textures/ soil-texture.jpg),
  box-projection UVs at 1/24" -- the texture is embedded in the GLB, so
  the page shows it too.
- Water: rounded-square prism matching the reservoir interior
  (area ~196 sq in, flats +/-6.92), z=0.25..8.6. Fill height computed
  from the drawing's ~7.4 US gal capacity: full-to-the-floor from the STL
  is ~7.05 gal; 8.6" of water is ~6.7 gal (0.4" air gap under the floor).
  TRANSPARENT (Dec 2 fix): Water and WaterCut materials are alpha 0.55,
  blend BLEND -- in the still and the GLB (alphaMode BLEND) the wick
  column shows through the blue water.
- Centre pocket (wick column): part of the shell mesh -- a tapered tube
  from the cavity floor (z=9, ~4.3" across) down to z~0.8 (~3.0" across),
  sectioned by the same cut, standing in the water. It holds a
  rockwool-style wick insert (tan #C2A878) with a generated tight-fibre
  texture (cutaway-textures/ wick-texture.jpg), so the wicking reads in
  the water like the reference's columns; the water cut face leaves a
  hole following the pocket taper for it. The wick is 3 SQUARE blocks
  stacked vertically (Dean, Dec 2: "actually 3 square pieces stacked on
  top of each other"), each sized to the pocket's inner square
  cross-section at its height (stepping narrower going down with the
  pocket taper), with thin 0.08" seams between them.
- Filler spout + diagonal chute: part of the shell mesh, in the back-left
  corner (x<0, y>0) -- kept whole by the cut, visible at the back.
- Deliberately NOT modelled: filter columns (the reference round planter's
  parts -- this planter has none; the centre pocket is the wick), an
  overflow drain (none in the drawings or STL), the clean-out hole +
  spin patch (on the cavity floor, under the soil).

Outputs (this folder):
  3d-renders/render-cutaway.png   (Eevee, transparent film; composite + label after)
  3d-renders/render-cutaway-millstone.png (same scene, shell in Millstone
      #736b6d + speckle texture -- stone-finish verification still)
  cutaway-anchors.json            (label anchor points, projected to pixels)
  planter-20in-square-cutaway.glb (Shell black + UVs / Soil textured /
      Water blue-alpha 0.55 BLEND / Wick tan textured)
  planter-20in-square-cutaway.blend
  + copy of the GLB to ~/workspace/your_files/planter-3d/

Usage:
  blender -b --python build_cutaway.py [-- --test | --dean-only]
  --test: 600x600, 16 samples, no GLB export (quick cut/material check).
  --dean-only: full-size render of ONLY the Dean-angle still (Recycle
    Blue shell, camera front-left), no main/millstone stills, no .blend
    save, no GLB export -- fast verification of the filler-tube fix.

Does NOT touch the existing planter-20in-square.glb / -uv.glb / .blend
or any existing render.
"""
import json
import math
import random
import shutil
import struct
import sys
from pathlib import Path

import bpy
import bmesh
import mathutils
from bpy_extras.object_utils import world_to_camera_view

HERE = Path(__file__).resolve().parent
STL = Path("/home/hatch/workspace/user/files/20in_Square_Planter_-_SWRL.stl")
OUT = HERE / "3d-renders"
RENDER_OUT = OUT / "render-cutaway.png"
ANCHORS_OUT = HERE / "cutaway-anchors.json"
GLB_OUT = HERE / "planter-20in-square-cutaway.glb"
GLB_CANONICAL = Path("/home/hatch/workspace/your_files/planter-3d/planter-20in-square-cutaway.glb")
BLEND_OUT = HERE / "planter-20in-square-cutaway.blend"

SCALE = 39.3701  # metres -> inches

# Pocket (wick column) outer half-width vs z (STL-measured) -- the water
# cut face leaves a hole following this taper so the wick shows through.
POCKET_RINGS = [
    (0.25, 1.55), (1.0, 1.57), (2.0, 1.65), (3.0, 1.72), (4.0, 1.79),
    (5.0, 1.86), (6.0, 1.93), (7.0, 2.00), (8.0, 2.07), (8.6, 2.10),
]
# Wick: 3 SQUARE rockwool blocks stacked inside the pocket (Dean, Dec 2).
# Each block is sized to the pocket's INNER square cross-section at its
# own height: pocket outer half-width (POCKET_RINGS) minus ~0.22 wall,
# minus 0.05 clearance, taken at the block's BOTTOM (its narrowest point
# in the tapered pocket) so every block fits everywhere in its span.
# The stack steps narrower going down, following the pocket taper.
# (z_bottom, z_top, half_width); 0.08" seams between blocks.
WICK_BLOCKS = [
    (0.90, 3.55, 1.30),   # ~2.60" across
    (3.63, 6.27, 1.49),   # ~2.98" across
    (6.35, 9.00, 1.68),   # ~3.36" across
]
WICK_BLOCK_CORNER_R = 0.15
# Rockwool wick: tan #C2A878 (Dean: "more of a tan color ... small fibres
# compacted really tight"; checked against the reference's lit rockwool
# column, sampled #c48f5e -- same tan family). The texture carries the
# colour; the material's base factor is white so it shows as-is.
WICK_TAN_HEX = "#c2a878"
# (drawing states ~7.4 gal full; STL full-to-floor computes ~7.05 gal).
WATER_TOP = 8.6
WATER_BOTTOM = 0.25
# Soil: cavity interior inner-face half-width vs z (STL-measured), minus 0.02.
SOIL_RINGS = [
    (9.1, 5.15), (10.0, 5.45), (12.0, 5.80), (14.0, 6.15),
    (16.0, 6.51), (18.0, 6.86), (20.0, 7.21), (21.0, 7.39), (22.0, 7.57),
]
SOIL_CORNER_R = 1.0
WATER_HALF = 6.7
WATER_CORNER_R = 0.8
# REMOVED Dec 2, 2026 at Dean's direction: the round-3 fix (0.20" chute
# clearance cut + flat "void ribbon" Shell faces over the wall void) made
# the cutaway look way worse in Black -- the flat ribbon faces read as
# big grey boards stuck inside the planter. Do not re-add either one.
# The thin dark sliver beside the filler tube (soil side face in shadow,
# seen through the wall void) is the accepted lesser flaw.
# Outer wall half-width vs z (STL-measured; see dimensions-from-drawings.md).
OUTER_RINGS = [
    (9.1, 8.01), (11.0, 8.15), (14.0, 8.60), (16.0, 8.95),
    (18.0, 9.30), (21.0, 9.75), (22.0, 9.88),
]

# Generated image textures (make_cutaway_textures.py).
TEX_DIR = HERE / "cutaway-textures"
SOIL_TEX = TEX_DIR / "soil-texture.jpg"
WICK_TEX = TEX_DIR / "wick-texture.jpg"
STONE_TEX = TEX_DIR / "stone-speckle.png"
MILLSTONE_HEX = "#736b6d"  # stone-finish verification still
UV_SCALE = 1 / 24.0  # one UV tile = 24" (same as the UV GLB)

BLACK = (0.0313725, 0.0313725, 0.0313725, 1.0)  # same as planter_body
WATER_LINEAR = (0.0233, 0.291, 0.625, 0.55)     # sRGB #2a93cf, alpha 0.55


def srgb_hex_to_linear(hexval):
    """sRGB hex -> linear RGBA tuple (alpha 1.0)."""
    n = int(hexval.lstrip("#"), 16)
    out = []
    for shift in (16, 8, 0):
        c = ((n >> shift) & 255) / 255.0
        out.append(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4)
    return tuple(out) + (1.0,)

RENDER_SIZE = 1000


# ------------------------------------------------------------------- STL
def load_stl_mesh(path):
    """Hand-parsed binary STL (no io_mesh_stl addon in this build)."""
    with open(path, "rb") as f:
        f.read(80)
        (n,) = struct.unpack("<I", f.read(4))
        verts, faces, vmap = [], [], {}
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
    me = bpy.data.meshes.new("CutawayShellSTL")
    me.from_pydata(verts, [], faces)
    me.update()
    print("STL parsed: tris", n, "kept", len(faces),
          "dropped degenerate", dropped, "verts", len(verts))
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me)
    bm.free()
    obj = bpy.data.objects.new("SquarePlanter20inCutaway", me)
    bpy.context.collection.objects.link(obj)
    return obj


def import_stl():
    """SolidWorks Y-up -> Blender Z-up, bottom at z=0, metres -> inches.
    Transforms applied to MESH DATA (transform_apply is a no-op headless)."""
    from mathutils import Matrix
    obj = load_stl_mesh(str(STL))
    me = obj.data
    me.transform(Matrix.Rotation(math.radians(90), 4, "X"))
    me.update()
    zmin = min(v.co.z for v in me.vertices)
    me.transform(Matrix.Translation((0, 0, -zmin)))
    me.transform(Matrix.Scale(SCALE, 4))
    me.update()
    xs = [v.co.x for v in me.vertices]
    ys = [v.co.y for v in me.vertices]
    zs = [v.co.z for v in me.vertices]
    print("imported STL bbox (in): x", round(min(xs), 2), round(max(xs), 2),
          "y", round(min(ys), 2), round(max(ys), 2),
          "z", round(min(zs), 2), round(max(zs), 2))
    return obj


def soften(obj):
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    try:
        bpy.ops.object.shade_smooth_by_angle()
    except Exception as e:
        print("shade_smooth_by_angle failed:", e)
        bpy.ops.object.shade_smooth()
    obj.select_set(False)


def add_cut_cap(obj, rings, mat_index=0):
    """Cap the y=0 cut face of a lofted prism with flat quads (normal -y),
    so the solid volume reads as a flat cross-section instead of showing
    the mesh interior (and the filler fin buried inside the soil).
    rings: [(z, half_width), ...] ascending. Call AFTER cut_half().
    mat_index: material slot for the cap faces (e.g. an opaque cut-face
    material on an otherwise translucent mesh)."""
    me = obj.data
    bm = bmesh.new()
    bm.from_mesh(me)
    verts = []
    for z, w in rings:
        verts.append([bm.verts.new((-w, 0.0, z)), bm.verts.new((w, 0.0, z))])
    for i in range(len(rings) - 1):
        a, b = verts[i]        # a=(-w,0,z_i), b=(+w,0,z_i)
        c, d = verts[i + 1]    # c=(-w,0,z_{i+1}), d=(+w,0,z_{i+1})
        # Quad order (a, b, d, c): bottom-left, bottom-right, top-right,
        # top-left -- (b-a) x (d-b) = (0,-,0), a -y normal. (a, b, c, d)
        # is a bowtie (zero area); do not use it.
        f = bm.faces.new((a, b, d, c))
        f.material_index = mat_index
    bm.to_mesh(me)
    bm.free()
    me.update()
    print("capped", obj.name, "cut face with", len(rings) - 1,
          "quads, material slot", mat_index)


def add_water_cap(obj, pocket_rings, half_width, mat_index=1):
    """Cap the water cut face with two side strips, leaving a hole that
    follows the pocket's outer taper so the wick column shows through.
    pocket_rings: [(z, pocket_outer_half_width), ...] ascending.
    half_width: reservoir interior half-width (6.7)."""
    me = obj.data
    bm = bmesh.new()
    bm.from_mesh(me)
    for i in range(len(pocket_rings) - 1):
        z0, wp0 = pocket_rings[i]
        z1, wp1 = pocket_rings[i + 1]
        # left strip: (-half, z0) -> (-wp0, z0) -> (-wp1, z1) -> (-half, z1)
        a = bm.verts.new((-half_width, 0.0, z0))
        b = bm.verts.new((-wp0, 0.0, z0))
        c = bm.verts.new((-wp1, 0.0, z1))
        d = bm.verts.new((-half_width, 0.0, z1))
        f = bm.faces.new((a, b, c, d))
        f.material_index = mat_index
        # right strip: (wp0, z0) -> (half, z0) -> (half, z1) -> (wp1, z1)
        a = bm.verts.new((wp0, 0.0, z0))
        b = bm.verts.new((half_width, 0.0, z0))
        c = bm.verts.new((half_width, 0.0, z1))
        d = bm.verts.new((wp1, 0.0, z1))
        f = bm.faces.new((a, b, c, d))
        f.material_index = mat_index
    bm.to_mesh(me)
    bm.free()
    me.update()
    print("capped", obj.name, "cut face with a pocket hole, material slot",
          mat_index)


def boolean_difference(obj, cutter):
    """obj MINUS cutter, exact solver. Both must be closed solids; the
    cutter is left in the scene untouched."""
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    mod = obj.modifiers.new("bool_diff", "BOOLEAN")
    mod.operation = "DIFFERENCE"
    mod.solver = "EXACT"
    mod.object = cutter
    bpy.ops.object.modifier_apply(modifier=mod.name)
    obj.select_set(False)
    me = obj.data
    print("boolean diff", obj.name, "-> verts", len(me.vertices),
          "faces", len(me.polygons))


def cap_cut_face(obj):
    """Cap every boundary loop lying in the y=0 plane with a flat n-gon
    whose normal faces -y (toward the camera). Call AFTER cut_half().
    Used instead of the ring-built cap for the soil: the filler chute
    crosses y=0, so a ring-built cap would poke out past the notched
    soil edge; capping the actual boundary loop follows the notch."""
    me = obj.data
    bm = bmesh.new()
    bm.from_mesh(me)
    bedges = set(e for e in bm.edges
                 if len(e.link_faces) == 1
                 and abs(e.verts[0].co.y) < 1e-3
                 and abs(e.verts[1].co.y) < 1e-3)
    n = 0
    while bedges:
        e0 = next(iter(bedges))
        bedges.discard(e0)
        verts = [e0.verts[0], e0.verts[1]]
        cur_vert = e0.verts[1]
        while True:
            nxt = None
            for e in cur_vert.link_edges:
                if e in bedges:
                    nxt = e
                    break
            if nxt is None:
                break
            bedges.discard(nxt)
            other = nxt.other_vert(cur_vert)
            verts.append(other)
            cur_vert = other
            if other == verts[0]:
                break
        if verts and verts[-1] == verts[0]:
            verts.pop()
        if len(verts) < 3:
            continue
        f = bm.faces.new(verts)
        if f.normal.y > 0:
            f.normal_flip()
        n += 1
    bm.to_mesh(me)
    bm.free()
    me.update()
    print("capped", obj.name, "cut face with", n, "n-gon(s)")


def cut_half(obj):
    """Bisect at y=0 and delete the camera-side half (y<0). Deterministic:
    split first, then delete faces whose centre is on the y<0 side."""
    me = obj.data
    bm = bmesh.new()
    bm.from_mesh(me)
    geom = list(bm.verts) + list(bm.edges) + list(bm.faces)
    bmesh.ops.bisect_plane(bm, geom=geom, plane_co=(0, 0, 0),
                           plane_no=(0, 1, 0))
    dead = [f for f in bm.faces if f.calc_center_median().y < -1e-4]
    bmesh.ops.delete(bm, geom=dead, context="FACES")
    loose = [v for v in bm.verts if not v.link_faces]
    if loose:
        bmesh.ops.delete(bm, geom=loose, context="VERTS")
    bm.to_mesh(me)
    bm.free()
    me.update()
    xs = [v.co.x for v in me.vertices]
    ys = [v.co.y for v in me.vertices]
    zs = [v.co.z for v in me.vertices]
    print("cut", obj.name, "-> verts", len(me.vertices),
          "bbox x", round(min(xs), 2), round(max(xs), 2),
          "y", round(min(ys), 2), round(max(ys), 2),
          "z", round(min(zs), 2), round(max(zs), 2))
    assert min(ys) > -0.01 and max(ys) > 0.5, "cut kept the wrong half!"


def add_box_uv(obj, scale=UV_SCALE):
    """Box-projection UVs at 1/24" scale (one tile = 24"), same approach
    as the UV GLB: each face projects onto the plane of its dominant
    normal axis. Speckle/noise textures hide the per-face seams."""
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
    print("box UVs on", obj.name, "verts", len(me.vertices),
          "faces", len(me.polygons))


def interp_ring(rings, z):
    """Linear-interpolate a [(z, half_width)] ring table at height z."""
    zs = [r[0] for r in rings]
    if z <= zs[0]:
        return rings[0][1]
    if z >= zs[-1]:
        return rings[-1][1]
    for (za, wa), (zb, wb) in zip(rings, rings[1:]):
        if za <= z <= zb:
            t = (z - za) / (zb - za)
            return wa + t * (wb - wa)
    return rings[-1][1]


def add_chute_clearance(soil):
    # REMOVED Dec 2, 2026 at Dean's direction (see header). Round-3 chute
    # clearance cut deleted; do not re-add.
    raise RuntimeError("add_chute_clearance was removed Dec 2, 2026")


def add_void_ribbon(shell_obj):
    # REMOVED Dec 2, 2026 at Dean's direction (see header). Round-3 void
    # ribbon deleted; do not re-add.
    raise RuntimeError("add_void_ribbon was removed Dec 2, 2026")


# ------------------------------------------------------------ prism parts
def rounded_square(w, r, n_arc=6):
    """CCW outline points of a rounded square, half-width w, corner radius r."""
    pts = []
    for cx, cy, a0 in [(w - r, w - r, 0), (-(w - r), w - r, 90),
                       (-(w - r), -(w - r), 180), ((w - r), -(w - r), 270)]:
        for i in range(n_arc + 1):
            if i == 0 and pts:
                continue  # shared endpoint with previous arc
            a = math.radians(a0 + 90 * i / n_arc)
            pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return pts


def loft_prism(name, rings, corner_r, top_noise=0.0, seed=7):
    """Loft a rounded-square prism through [(z, half_width), ...].
    rings: z ascending. Caps both ends. Returns the object."""
    n = None
    verts, faces = [], []
    for z, w in rings:
        outline = rounded_square(w, corner_r)
        if n is None:
            n = len(outline)
        assert len(outline) == n, "outline point count changed"
        base = len(verts)
        for (x, y) in outline:
            verts.append((x, y, z))
        if base > 0:
            prev = base - n
            for j in range(n):
                j2 = (j + 1) % n
                faces.append((prev + j, prev + j2, base + j2, base + j))
    # bottom cap (fan, normal down)
    verts.append((0, 0, rings[0][0]))
    c0 = len(verts) - 1
    for j in range(n):
        faces.append((c0, (j + 1) % n, j))
    # top cap (fan, normal up)
    top_base = (len(rings) - 1) * n
    verts.append((0, 0, rings[-1][0]))
    c1 = len(verts) - 1
    for j in range(n):
        faces.append((c1, top_base + j, top_base + (j + 1) % n))
    if top_noise:
        rnd = random.Random(seed)
        for i in range(top_base, top_base + n):
            x, y, z = verts[i]
            verts[i] = (x, y, z + rnd.uniform(-top_noise, top_noise))
        x, y, z = verts[c1]
        verts[c1] = (x, y, z + rnd.uniform(-top_noise, top_noise))
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.update()
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me)
    bm.free()
    obj = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(obj)
    return obj


# --------------------------------------------------------------- materials
def plain_material(name, rgba, roughness, blend=None):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = rgba
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = 0.0
    if blend:
        mat.blend_method = blend
        # NOTE: transparency lives on the Principled "Alpha" socket, NOT
        # on the Base Color's 4th component. The glTF exporter reads the
        # Alpha socket for baseColorFactor alpha / alphaMode, and Eevee
        # renders from it too -- setting only the colour alpha leaves the
        # material (and the exported GLB) fully opaque.
        bsdf.inputs["Alpha"].default_value = rgba[3]
    return mat


def image_material(name, image_path, base_rgba=(1, 1, 1, 1),
                   roughness=1.0, blend=None):
    """Principled material with an image texture driving Base Color. The
    socket's default colour multiplies the texture (so a white base shows
    the texture as-is; a Millstone base tints the grey speckle). Unlike
    node-driven colours, the glTF exporter DOES export image textures
    (embedded in the .glb), so these survive into the test page."""
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = base_rgba
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = 0.0
    tex = nt.nodes.new("ShaderNodeTexImage")
    tex.image = bpy.data.images.load(str(image_path))
    tex.extension = "REPEAT"
    nt.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    if blend:
        mat.blend_method = blend
    return mat


def look_at(obj, target):
    d = (target - obj.location)
    obj.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()


def main():
    test_only = "--test" in sys.argv
    dean_only = "--dean-only" in sys.argv  # render ONLY the Dean-angle still
    OUT.mkdir(exist_ok=True)

    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)

    # --- shell: STL (kept WHOLE until the soil boolean is done) ---------
    shell = import_stl()
    soften(shell)

    # --- soil: lofted prism, boolean-cut to the true cavity, then halved -
    # The plain prism poked through the filler chute + rib ring (Dean's
    # Dec 2 screenshot); the boolean against the watertight shell carves
    # it exactly to the cavity interior. The 0.996 x/y inset keeps every
    # carved soil face a hair off the shell interior (no coplanar faces).
    soil = loft_prism("Soil", SOIL_RINGS, SOIL_CORNER_R, top_noise=0.15)
    boolean_difference(soil, shell)
    soil.data.transform(mathutils.Matrix(
        ((0.996, 0, 0, 0), (0, 0.996, 0, 0),
         (0, 0, 1, 0), (0, 0, 0, 1))))
    soil.data.update()
    cut_half(shell)
    add_box_uv(shell)  # stone speckle needs UVs in Cutaway mode
    shell_mat = plain_material("Shell", BLACK, 0.52)
    shell.data.materials.clear()
    shell.data.materials.append(shell_mat)
    cut_half(soil)
    cap_cut_face(soil)  # loop cap: the chute crosses y=0, rings won't do
    add_box_uv(soil)
    soil.data.materials.clear()
    soil.data.materials.append(image_material("Soil", SOIL_TEX,
                                              (1, 1, 1, 1), 1.0))

    # --- water: rounded-square prism, cut in half, cap the cut face -------
    # BOTH the prism sides and the cut-face cap are TRANSLUCENT (alpha
    # 0.55, BLEND) so the wick column shows through the blue water, in
    # the still and in the GLB (alphaMode BLEND). The cap leaves a hole
    # following the pocket taper so the wick shows through.
    water = loft_prism("Water", [(WATER_BOTTOM, WATER_HALF),
                                 (WATER_TOP, WATER_HALF)], WATER_CORNER_R)
    cut_half(water)
    water.data.materials.clear()
    water.data.materials.append(plain_material("Water", WATER_LINEAR, 0.05,
                                               blend="BLEND"))
    water.data.materials.append(plain_material(
        "WaterCut", WATER_LINEAR, 0.05, blend="BLEND"))
    add_water_cap(water, POCKET_RINGS, WATER_HALF, mat_index=1)

    # --- wick: 3 stacked SQUARE rockwool blocks inside the pocket --------
    # (Dean, Dec 2: 3 square pieces, not one tapered column). Each block
    # is a square prism sized to the pocket interior at its height; the
    # 0.08" gaps between blocks read as thin seams in the cut face.
    wick_mat = image_material("Wick", WICK_TEX, (1, 1, 1, 1), 0.9)
    wicks = []
    for i, (z0, z1, hw) in enumerate(WICK_BLOCKS):
        wb = loft_prism(f"Wick{i + 1}", [(z0, hw), (z1, hw)],
                        WICK_BLOCK_CORNER_R)
        cut_half(wb)
        add_cut_cap(wb, [(z0, hw), (z1, hw)])
        add_box_uv(wb)
        wb.data.materials.clear()
        wb.data.materials.append(wick_mat)
        wicks.append(wb)

    # --- world / lights / camera (same studio setup as build_3d_renders.py)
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

    target = (0, 0, 11.5)
    key = area("Key", (10, -20, 16), 4000, 15)
    fill = area("Fill", (-18, -11, 9), 1500, 15)
    rim = area("Rim", (0, 18, 18), 2000, 15)
    # Extra front light to lift the cut interior (soil / water / pocket),
    # which the key/fill leave in shadow.
    cut = area("CutLight", (0, -30, 14), 2500, 15)
    for li in (key, fill, rim, cut):
        look_at(li, mathutils.Vector(target))

    bpy.ops.object.camera_add(location=(35, -40, 42))
    cam = bpy.context.active_object
    cam.name = "Camera"
    cam.data.lens = 50
    cam.data.clip_end = 1000
    look_at(cam, mathutils.Vector(target))
    bpy.context.scene.camera = cam

    scene = bpy.context.scene
    scene.render.engine = "BLENDER_EEVEE_NEXT"
    scene.render.resolution_x = 600 if test_only else RENDER_SIZE
    scene.render.resolution_y = 600 if test_only else RENDER_SIZE
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_depth = "8"
    scene.render.film_transparent = True
    scene.view_settings.view_transform = "AgX"
    scene.view_settings.look = "AgX - Medium High Contrast"
    scene.eevee.taa_render_samples = 16 if test_only else 64
    scene.eevee.use_soft_shadows = True
    try:
        scene.eevee.use_gtao = True
        scene.eevee.gtao_distance = 4.0
        scene.eevee.gtao_factor = 0.5
    except Exception as e:
        print("GTAO not available:", e)

    # --- label anchors: project 3D points to render pixels ---------------
    # NOTE: the camera's matrix_world is stale until the view layer updates;
    # without this the projection lands far outside the frame.
    bpy.context.view_layer.update()
    size = 600 if test_only else RENDER_SIZE
    anchors_3d = {
        "filling_tube": (-6.2, 6.2, 22.0),   # spout, back-left corner
        "soil": (-3.0, 0.0, 16.0),           # soil cut face
        "water": (3.5, 0.0, 5.0),            # water cut face
        "pocket": (0.0, 0.0, 5.0),           # wick column cut face (centre)
    }
    anchors = {}
    for k, p in anchors_3d.items():
        v = world_to_camera_view(scene, cam, mathutils.Vector(p))
        anchors[k] = [round(v.x * size), round((1 - v.y) * size),
                      round(v.z, 3)]
        print("anchor", k, p, "-> px", anchors[k])
    ANCHORS_OUT.write_text(json.dumps(anchors, indent=2))
    print("wrote anchors:", ANCHORS_OUT)

    # --- render -----------------------------------------------------------
    if not dean_only:
        scene.render.filepath = str(RENDER_OUT)
        bpy.ops.render.render(write_still=True)
        print("rendered:", RENDER_OUT)

    # --- Millstone verification still: shell in Millstone + speckle ------
    # (proves the stone finish reads on the cutaway shell, which now has
    # UVs; the speckle texture multiplies the Millstone base colour,
    # exactly like model-viewer's baseColorFactor x baseColorTexture).
    if not dean_only:
        stone_mat = image_material("ShellMillstone", STONE_TEX,
                                   srgb_hex_to_linear(MILLSTONE_HEX), 0.52)
        shell.data.materials.clear()
        shell.data.materials.append(stone_mat)
        scene.render.filepath = str(OUT / "render-cutaway-millstone.png")
        bpy.ops.render.render(write_still=True)
        print("rendered millstone still:",
              OUT / "render-cutaway-millstone.png")
        shell.data.materials.clear()
        shell.data.materials.append(shell_mat)

    # --- Dean-angle verification still: Recycle Blue shell, camera
    # front-left like Dean's Dec 2 screenshot, looking into the cut at
    # the filler-tube wall -- the angle where the soil sliver showed.
    # Proves the soil no longer pokes through beside the filler tube.
    dean_cam = None
    if not test_only:
        rb_mat = plain_material("ShellRecycleBlue",
                                srgb_hex_to_linear("#1487d8"), 0.52)
        shell.data.materials.clear()
        shell.data.materials.append(rb_mat)
        bpy.ops.object.camera_add(location=(-28, -40, 36))
        dean_cam = bpy.context.active_object
        dean_cam.name = "DeanCamera"
        dean_cam.data.lens = 50
        dean_cam.data.clip_end = 1000
        look_at(dean_cam, mathutils.Vector((0, 0, 13)))
        scene.camera = dean_cam
        scene.render.filepath = str(OUT / "render-cutaway-dean-angle.png")
        bpy.ops.render.render(write_still=True)
        print("rendered dean-angle still:",
              OUT / "render-cutaway-dean-angle.png")
        scene.camera = cam
        shell.data.materials.clear()
        shell.data.materials.append(shell_mat)

    # --- save .blend (rich materials), then export GLB --------------------
    # Soil/wick keep their image textures in the GLB (the exporter embeds
    # them) -- no plain swap: the page must show the same textures.
    if not dean_only:
        bpy.ops.wm.save_as_mainfile(filepath=str(BLEND_OUT))
        print("saved blend:", BLEND_OUT)
    if not test_only and not dean_only:
        bpy.ops.object.select_all(action="DESELECT")
        for o in [shell, soil, water] + wicks:
            o.select_set(True)
        bpy.ops.export_scene.gltf(filepath=str(GLB_OUT), export_format="GLB",
                                  use_selection=True)
        print("exported GLB:", GLB_OUT, GLB_OUT.stat().st_size, "bytes")
        shutil.copy(GLB_OUT, GLB_CANONICAL)
        print("copied GLB to:", GLB_CANONICAL)

    print("DONE")


if __name__ == "__main__":
    main()
