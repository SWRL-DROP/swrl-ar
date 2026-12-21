#!/usr/bin/env python3
"""Build 24" Hanging Basket WITH CHAINS from Dean's Dec 21, 2026 STL.

STL: ~/workspace/user/files/SWRL-36in-Chains-mm_0_wkqg.stl
(binary, 240,884 tris, millimetres, Y-up: bowl rim y=0, base y=-336.5,
chain top y=971.9; bowl dia 609mm=24", total height 1308mm=51.5").

127 loose components: bowl outer+inner shells (18,420 tris, same as the
old basket-only STL), 3 rim brackets (12,480 tris each), 113 chain links
(1,600 tris each) + top hook/hardware. Bowl keeps full resolution;
chains+brackets are decimated (ratio 0.08) to keep GLB/USDZ sizes sane.

Convention matches the old model: rotate Y-up -> Z-up, bowl bottom z=0,
axis centred x/y=0, units inches in the GLB (USDZ build scales x0.0254
to real metres). Bowl material "planter_body" = baked Sandstone stone
texture + fine-sand normal, roughness 0.90 (exactly as the Dec 6/7 GLB).
Chains material "chain_metal" = stainless steel (#c8ccd0, metallic 0.9,
roughness 0.30 brushed), never colour-tinted. (Dean Dec 21: stainless, not black.)

Outputs (this folder): planter-hanging-basket-24in-uv.glb,
render-sandstone.png / render-millstone.png / render-dark-green.png,
planter-hanging-basket-24in-chains.blend
"""
import math
import struct
import sys
from pathlib import Path

import bpy
import bmesh
import mathutils
from mathutils import Matrix

HERE = Path(__file__).resolve().parent
PARENT = HERE.parent
STL = Path("/home/hatch/workspace/user/files/SWRL-36in-Chains-mm_0_wkqg.stl")
GLB_OUT = HERE / "planter-hanging-basket-24in-uv.glb"
DECIMATE_RATIO = 0.08


def load_stl(path):
    with open(path, "rb") as f:
        f.read(80)
        (n,) = struct.unpack("<I", f.read(4))
        verts, faces, vmap = [], [], {}
        for _ in range(n):
            vals = struct.unpack("<12fH", f.read(50))
            idx = []
            for v in range(3):
                p = (vals[3 + v * 3], vals[4 + v * 3], vals[5 + v * 3])
                key = (round(p[0], 4), round(p[1], 4), round(p[2], 4))
                if key not in vmap:
                    vmap[key] = len(verts)
                    verts.append(p)
                idx.append(vmap[key])
            if len(set(idx)) == 3:
                faces.append(tuple(idx))
    me = bpy.data.meshes.new("Basket24ChainsSTL")
    me.from_pydata(verts, [], faces)
    me.update()
    print("STL tris", n, "kept", len(faces), "verts", len(verts))
    bm = bmesh.new(); bm.from_mesh(me)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me); bm.free()
    obj = bpy.data.objects.new("Basket24", me)
    bpy.context.collection.objects.link(obj)
    return obj


def bbox(me):
    xs = [v.co.x for v in me.vertices]; ys = [v.co.y for v in me.vertices]; zs = [v.co.z for v in me.vertices]
    return (min(xs), max(xs)), (min(ys), max(ys)), (min(zs), max(zs))


def srgb_to_linear(hexval):
    h = hexval.lstrip("#")
    rgb = [int(h[i:i+2], 16)/255.0 for i in (0, 2, 4)]
    return tuple(c/12.92 if c <= 0.04045 else ((c+0.055)/1.055)**2.4 for c in rgb)


def add_box_uv(obj, scale=1/24.0):
    me = obj.data
    uv = me.uv_layers.get("UVMap") or me.uv_layers.new(name="UVMap")
    for poly in me.polygons:
        n = poly.normal
        ax = 0 if abs(n.x) >= abs(n.y) and abs(n.x) >= abs(n.z) else (1 if abs(n.y) >= abs(n.z) else 2)
        for li in poly.loop_indices:
            co = me.vertices[me.loops[li].vertex_index].co
            u, v = ((co.y, co.z) if ax == 0 else (co.x, co.z) if ax == 1 else (co.x, co.y))
            uv.data[li].uv = (u*scale, v*scale)


def bowl_material(diffuse, normal, roughness=0.9):
    old = bpy.data.materials.get("planter_body")
    if old:
        bpy.data.materials.remove(old)
    mat = bpy.data.materials.new("planter_body")
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (1, 1, 1, 1)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = 0.0
    bsdf.inputs["Specular IOR Level"].default_value = 0.5
    tex = mat.node_tree.nodes.new("ShaderNodeTexImage")
    tex.image = bpy.data.images.load(str(diffuse))
    tex.image.colorspace_settings.name = "sRGB"
    mat.node_tree.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    if normal:
        ntex = mat.node_tree.nodes.new("ShaderNodeTexImage")
        ntex.image = bpy.data.images.load(str(normal))
        ntex.image.colorspace_settings.name = "Non-Color"
        nmap = mat.node_tree.nodes.new("ShaderNodeNormalMap")
        nmap.inputs["Strength"].default_value = 1.0
        mat.node_tree.links.new(ntex.outputs["Color"], nmap.inputs["Color"])
        mat.node_tree.links.new(nmap.outputs["Normal"], bsdf.inputs["Normal"])
    return mat


def chain_material():
    mat = bpy.data.materials.new("chain_metal")
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (*srgb_to_linear("c8ccd0"), 1.0)
    bsdf.inputs["Metallic"].default_value = 0.9
    bsdf.inputs["Roughness"].default_value = 0.30
    return mat


def look_at(obj, target):
    obj.rotation_euler = (target - obj.location).to_track_quat("-Z", "Y").to_euler()


def main():
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    obj = load_stl(str(STL))
    me = obj.data
    print("raw bbox mm", [tuple(round(v, 1) for v in r) for r in bbox(me)])
    # Y-up -> Z-up, bowl bottom z=0, mm -> inches
    me.transform(Matrix.Rotation(math.radians(90), 4, "X")); me.update()
    (xr, yr, zr) = bbox(me)
    me.transform(Matrix.Translation((0, 0, -zr[0]))); me.update()
    me.transform(Matrix.Scale(1/25.4, 4)); me.update()
    print("final bbox in", [tuple(round(v, 2) for v in r) for r in bbox(me)])

    # separate loose parts, classify bowl (dia > 20") vs chains/hardware
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.separate(type="LOOSE")
    bpy.ops.object.mode_set(mode="OBJECT")
    parts = [o for o in bpy.context.scene.objects if o.type == "MESH"]
    bowl_parts = [o for o in parts if o.dimensions.x > 20]
    chain_parts = [o for o in parts if o.dimensions.x <= 20]
    print("parts", len(parts), "bowl", len(bowl_parts),
          [len(o.data.polygons) for o in bowl_parts],
          "chains", len(chain_parts), "chain faces", sum(len(o.data.polygons) for o in chain_parts))

    def join(objs, name):
        bpy.ops.object.select_all(action="DESELECT")
        for o in objs:
            o.select_set(True)
        bpy.context.view_layer.objects.active = objs[0]
        bpy.ops.object.join()
        joined = bpy.context.view_layer.objects.active
        joined.name = name
        joined.data.name = name
        return joined

    bowl = join(bowl_parts, "Basket24Bowl")
    chains = join(chain_parts, "Basket24Chains")
    print("bowl faces", len(bowl.data.polygons), "dims", tuple(round(v, 2) for v in bowl.dimensions))
    print("chains faces pre-decimate", len(chains.data.polygons), "dims", tuple(round(v, 2) for v in chains.dimensions))

    # decimate chains+brackets
    bpy.context.view_layer.objects.active = chains
    mod = chains.modifiers.new("Decimate", "DECIMATE")
    mod.ratio = DECIMATE_RATIO
    bpy.ops.object.modifier_apply(modifier=mod.name)
    print("chains faces post-decimate", len(chains.data.polygons))

    for o in (bowl, chains):
        bpy.ops.object.select_all(action="DESELECT")
        o.select_set(True)
        bpy.context.view_layer.objects.active = o
        try:
            bpy.ops.object.shade_smooth_by_angle()
        except Exception as e:
            print("smooth_by_angle failed", e); bpy.ops.object.shade_smooth()
        add_box_uv(o)

    sand_tex = HERE / "stone-sandstone.png"
    sand_norm = HERE / "normal-r20s.png"
    bowl.data.materials.clear(); bowl.data.materials.append(bowl_material(sand_tex, sand_norm))
    chains.data.materials.clear(); chains.data.materials.append(chain_material())

    # ---- scene / lighting / renders ----
    world = bpy.data.worlds["World"]; world.use_nodes = True
    wnt = world.node_tree
    bg = wnt.nodes.get("Background")
    if bg:
        bg.inputs["Color"].default_value = (1, 1, 1, 1)
        bg.inputs["Strength"].default_value = 0.35
    target = mathutils.Vector((0, 0, 25.75))

    def area(name, loc, energy, size):
        bpy.ops.object.light_add(type="AREA", location=loc)
        li = bpy.context.active_object; li.name = name
        li.data.energy = energy; li.data.shape = "DISK"; li.data.size = size
        look_at(li, target); return li
    area("Key", (45, -80, 75), 25000, 45)
    area("Fill", (-70, -45, 40), 9000, 45)
    area("Rim", (0, 75, 80), 12000, 45)

    scene = bpy.context.scene
    scene.render.engine = "BLENDER_EEVEE_NEXT"
    scene.render.resolution_x = 900; scene.render.resolution_y = 1100
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.film_transparent = False
    scene.view_settings.view_transform = "AgX"
    scene.view_settings.look = "AgX - Medium High Contrast"
    scene.eevee.taa_render_samples = 64
    try:
        scene.eevee.use_soft_shadows = True
    except Exception:
        pass

    bpy.ops.object.camera_add(location=(72, -118, 62))
    cam = bpy.context.active_object; cam.data.lens = 50; cam.data.clip_end = 2000
    look_at(cam, target); scene.camera = cam

    variants = [
        ("sandstone", sand_tex, sand_norm),
        ("millstone", PARENT / "usdz/stone-textures/stone-millstone.png", None),
        ("dark-green", PARENT / "usdz/fine-sand-textures/fine-sand-dark-green.png",
         PARENT / "usdz/fine-sand-textures/fine-sand-dark-green-normal.png"),
    ]
    for slug, tex, norm in variants:
        bowl.data.materials.clear()
        bowl.data.materials.append(bowl_material(tex, norm))
        scene.render.filepath = str(HERE / f"render-{slug}.png")
        bpy.ops.render.render(write_still=True)
        print("rendered", slug)

    # restore Sandstone default, export GLB (bowl first so planter_body is material 0)
    bowl.data.materials.clear()
    bowl.data.materials.append(bowl_material(sand_tex, sand_norm))
    bpy.ops.wm.save_as_mainfile(filepath=str(HERE / "planter-hanging-basket-24in-chains.blend"))
    bpy.ops.object.select_all(action="DESELECT")
    bowl.select_set(True); chains.select_set(True)
    bpy.context.view_layer.objects.active = bowl
    bpy.ops.export_scene.gltf(filepath=str(GLB_OUT), export_format="GLB", use_selection=True)
    print("exported GLB", GLB_OUT, GLB_OUT.stat().st_size, "bytes")
    print("DONE")


if __name__ == "__main__":
    main()
