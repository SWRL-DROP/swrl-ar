# 20" Square Planter — dimensions from the drawings + .sldprt note

## STL supersedes the drawings (Dec 1, 2026)

Dean sent the actual SolidWorks STL (`~/workspace/user/files/20in_Square_Planter_-_SWRL.stl`,
binary, 28,474 triangles, "STL file generated from eDrawings"). The 3D model is built
from the STL, NOT from the estimates below. Verified: bbox 0.498 x 0.584 x 0.498 m
= 19.6 x 23.0 x 19.6 in (SolidWorks Y is up, top at Y=0, bottom at Y=-0.5842 m).
Imported into Blender: rotate +90 deg about X, bottom to z=0, scale x39.3701 to
inches (final mesh bbox: x -9.8..9.8, y -9.8..9.8, z 0..23.0 in; 14,200 verts;
2 degenerate triangles dropped). The .sldprt could not be converted (no local
converter reads it; never uploaded anywhere) -- the STL replaces it.

## Drawing-based estimates (kept for reference; superseded by the STL)

Source drawings (Dean, Dec 1, 2026): top view, side view, section A-A (1:12),
isometric 3/4 view. Originals in `~/workspace/user/media_library/image/`:
`image-a9e52b34.png` (top), `image-bd9b02fa.png` (side),
`image-4416b00a.png` (section), `image-ee5a3b7a.png` (isometric).

## Stated dimensions (from the drawings — exact)

- Top width 20 in, overall height 23 in
- Soil depth 14.00 in (rim to cavity floor); soil capacity ~1.03 cu ft
- Water capacity ~7.4 US gal (reservoir below the soil cavity)
- Centre pocket ("wick column") extends down into the reservoir
- Filler spout: same size as all other planters (top-left corner of cavity)
- Clean-out hole: bottom-right of cavity floor, covered with a spin patch
  held by 3 stainless steel screws
- Centre "pocket": same size as the 48" planters
- Outside of planter to be textured
- All corners rounded (Dean's rule — nothing has sharp corners)

## Measured from the drawings (scale ~24.0 px/in width, ~24.5 px/in height)

Side view (`image-bd9b02fa.png`, 940x861): the "20" dimension line spans
480 px, the "23" line spans 564 px.

Outer width vs height (z = height above bottom, 0–23):

| z (in) | outer width (in) | note |
|---|---|---|
| 23 (rim) | 20.0 | dimensioned |
| ~21 | 19.5 | |
| ~18 | 18.6 | |
| ~14 | 17.2 | |
| ~11 | 16.3 | |
| 9 (step) | 16.0 | taper ends here |
| 0–9 (base) | 15.25 | vertical |

So the upper body is a straight linear taper, 20" at the rim to 16" at the
step (z = 9, i.e. 14" below the rim — exactly the cavity-floor level),
then a small ledge in to a 15.25" vertical base. Taper ≈ 0.29" of width
per inch of height (0.14" per side).

Top view (`image-a9e52b34.png`, 1323x599): outer ~20" at ~31 px/in.
Centre pocket square ≈ 2.5–3" at the cavity floor. Filler-spout circle
≈ 2" dia in the corner. Clean-out circle ≈ 2.5" dia on the floor.

Isometric: tall cylindrical centre column rises from the cavity floor to
just below the rim, Ø ≈ 2.5", round opening at top, square flange at its
base on the floor. The section shows the same pocket tapering down into
the reservoir below the floor. Modelled as one tube through the floor:
cylinder above the floor (per isometric) + tapered tube below it (per
section A-A).

## .sldprt file — NOT usable (Dec 1, 2026)

`~/workspace/user/files/20in_Square_Planter_-_SWRL.SLDPRT` (1,323,032 bytes)
arrived Dec 1, 2026. Checked for a local converter: no FreeCAD, assimp,
pythonocc/cadquery, trimesh or any CAD kernel on the machine, and no
reputable open-source converter can read .sldprt (proprietary Dassault
Parasolid format — only SolidWorks or a paid translator can open it).
The file was NOT uploaded anywhere (no online converters used).

Additional flag: the file does not start with the standard OLE
compound-document magic (D0 CF 11 E0) and contains no readable
"SolidWorks" markers — its header bytes are 03 1f 35 e5 ... If exact
geometry is ever needed, ask Dean to re-export from SolidWorks as STEP
(.step) or Parasolid (.x_t), which Blender/FreeCAD tooling can read.

## Model built from

The 3D model in `build_3d_renders.py` is built procedurally from the
table above (drawings only). It is an estimate, not the SolidWorks
geometry: base width 15.25", taper 20" → 16" at z = 9, cavity floor at
z = 9, wall ≈ 0.7" at rim. If a STEP export arrives later, rebuild from
that instead.
