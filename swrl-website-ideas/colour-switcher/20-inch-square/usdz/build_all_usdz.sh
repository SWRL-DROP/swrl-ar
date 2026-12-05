#!/bin/bash
# Build all 16 coloured USDZ files for the 20" Square planter (black is a copy
# of the already-validated planter-20in-square.usdz, done separately).
# Run from this folder: ./build_all_usdz.sh
set -e
cd "$(dirname "$0")"
BL=~/workspace/.tools/blender/blender-4.2.0-linux-x64/blender
PY=~/workspace/.venv-tools/bin/python

build_flat() { # slug hex
  echo "=== flat $1 $2 ==="
  $BL -b --python build_usdz.py -- "$1" "$2" none "planter-20in-square-$1.usdz" 2>&1 | grep -E "^\[$1\]|Error|Traceback"
}

build_stone() { # slug hex
  echo "=== stone $1 $2 ==="
  $BL -b --python build_usdz.py -- "$1" "$2" "stone-textures/stone-$1.png" "planter-20in-square-$1.usdz" 2>&1 | grep -E "^\[$1\]|Error|Traceback"
  # Blender's USD exporter drops the authored diffuse value when the input is
  # texture-connected; author white (1,1,1) as the fallback so the file reads
  # white diffuse + tinted grain texture, as designed.
  $PY ./set_white_diffuse.py "planter-20in-square-$1.usdz" | tail -1
}

build_flat grey        '#929dbd'
build_flat dark-green  '#1c3532'
build_flat lime-green  '#01a14b'
build_flat dark-blue   '#0a2c5c'
build_flat recycle-blue '#1487d8'
build_flat teal        '#25bfbd'
build_flat red         '#910a1e'
build_flat orange      '#b92f15'
build_flat dark-brown  '#563e37'
build_flat tan         '#ac6645'
build_flat magenta     '#b136a0'

build_stone greystone '#9c9b96'
build_stone sandstone '#bf9d80'
build_stone millstone '#736b6d'
build_stone greenstone '#3d8274'
build_stone bluestone '#3067a7'

echo "=== black: copy of validated original ==="
cp ../planter-20in-square.usdz planter-20in-square-black.usdz
md5sum ../planter-20in-square.usdz planter-20in-square-black.usdz
echo "ALL BUILT"
ls -la
