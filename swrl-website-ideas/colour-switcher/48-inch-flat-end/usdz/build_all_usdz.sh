#!/bin/bash
# Build all 17 coloured USDZ files for the 48" Flat End planter.
# Black is the base/original colour (the main photo is black, Nov 30, 2026
# correction -- Millstone was made as a tint) and is built FIRST so the
# pipeline is proven on it before the batch runs. Stones get the canvas
# speckle texture; the 12 standard colours get the fine-sand texture
# (Dean, Dec 3, 2026: slightly textured, not smooth). Every
# texture-connected file gets the white diffuse patch
# (set_white_diffuse.py) because Blender's USD exporter drops the authored
# diffuse when the input is texture-connected.
# Run from this folder: ./build_all_usdz.sh
set -e
cd "$(dirname "$0")"
BL=~/workspace/.tools/blender/blender-4.2.0-linux-x64/blender
PY=~/workspace/.venv-tools/bin/python

build_textured() { # slug hex texture-path
  echo "=== textured $1 $2 ==="
  $BL -b --python build_usdz.py -- "$1" "$2" "$3" "planter-48in-flat-end-$1.usdz" 2>&1 | grep -E "^\[$1\]|Error|Traceback"
  # Blender's USD exporter drops the authored diffuse value when the input
  # is texture-connected; author white (1,1,1) as the fallback so the file
  # reads white diffuse + tinted grain texture, as designed.
  $PY ./set_white_diffuse.py "planter-48in-flat-end-$1.usdz" | tail -1
}

echo "=== black (base/original, fine-sand texture) ==="
build_textured black '#21252e' "fine-sand-textures/fine-sand-black.png"

build_textured greystone  '#9c9b96' "stone-textures/stone-greystone.png"
build_textured sandstone  '#bf9d80' "stone-textures/stone-sandstone.png"
build_textured millstone  '#736b6d' "stone-textures/stone-millstone.png"
build_textured greenstone '#3d8274' "stone-textures/stone-greenstone.png"
build_textured bluestone  '#3067a7' "stone-textures/stone-bluestone.png"

build_textured grey         '#929dbd' "fine-sand-textures/fine-sand-grey.png"
build_textured dark-green   '#1c3532' "fine-sand-textures/fine-sand-dark-green.png"
build_textured lime-green   '#01a14b' "fine-sand-textures/fine-sand-lime-green.png"
build_textured dark-blue    '#0a2c5c' "fine-sand-textures/fine-sand-dark-blue.png"
build_textured recycle-blue '#1487d8' "fine-sand-textures/fine-sand-recycle-blue.png"
build_textured teal         '#25bfbd' "fine-sand-textures/fine-sand-teal.png"
build_textured red          '#910a1e' "fine-sand-textures/fine-sand-red.png"
build_textured orange       '#b92f15' "fine-sand-textures/fine-sand-orange.png"
build_textured dark-brown   '#563e37' "fine-sand-textures/fine-sand-dark-brown.png"
build_textured tan          '#ac6645' "fine-sand-textures/fine-sand-tan.png"
build_textured magenta      '#b136a0' "fine-sand-textures/fine-sand-magenta.png"

echo "ALL BUILT"
ls -la planter-48in-flat-end-*.usdz
