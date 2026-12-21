#!/bin/bash
# Build all 17 coloured USDZ (with chains) into $OUTDIR (default ../usdz).
set -e
cd "$(dirname "$0")"
BL=~/workspace/.tools/blender/blender-4.2.0-linux-x64/blender
PY=~/workspace/.venv-tools/bin/python
OUTDIR="${1:-../usdz}"
mkdir -p "$OUTDIR"
TEX=../usdz

build() { # slug diffuse normal roughness
  echo "=== $1 ==="
  $BL -b --python build_usdz_chains.py -- "$1" "$2" "$3" "$4" "$OUTDIR/planter-hanging-basket-24in-$1.usdz" 2>&1 | grep -E "^\[$1\]|Error|Traceback"
  $PY ./set_white_diffuse_chains.py "$OUTDIR/planter-hanging-basket-24in-$1.usdz" | tail -1
}

# stones: speckle texture, roughness 0.52, no normal (live finish)
for s in sandstone greystone millstone greenstone bluestone; do
  build "$s" "$TEX/stone-textures/stone-$s.png" none 0.52
done
# standards: fine-sand + normal, roughness 0.90 (matte rollout)
for s in black grey dark-green lime-green dark-blue recycle-blue teal red orange dark-brown tan magenta; do
  build "$s" "$TEX/fine-sand-textures/fine-sand-$s.png" "$TEX/fine-sand-textures/fine-sand-$s-normal.png" 0.90
done
echo "ALL BUILT in $OUTDIR"
ls -la "$OUTDIR"/planter-hanging-basket-24in-*.usdz
