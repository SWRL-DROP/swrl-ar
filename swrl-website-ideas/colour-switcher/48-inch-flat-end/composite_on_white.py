#!/usr/bin/env python3
"""Composite the transparent-film Blender renders onto pure white.

Blender renders (Eevee, film_transparent) save as RGBA: the planter is
opaque, the background is transparent. Two steps:
  1. Fake soft shadow: the Eevee shadow catcher renders as an opaque
     dark plane in this headless/llvmpipe environment (verified Nov 30),
     so the shadow is faked from the render's own alpha mask -- the
     silhouette shifted down-left and heavily blurred, like a soft cast
     shadow from a high front-right key light.
  2. Composite onto pure white so the final PNGs have a clean studio
     background like the Urbanscape renders.

Usage: python3 composite_on_white.py [render-*.png ...]
Defaults to all render-*.png in 3d-renders/ beside this script.
"""
import sys
from pathlib import Path

from PIL import Image, ImageFilter

HERE = Path(__file__).resolve().parent
OUT = HERE / "3d-renders"

SHADOW_SHIFT_X = 45   # shadow pools to screen-left
SHADOW_SHIFT_Y = -28  # and slightly down (affine: output samples input)
SHADOW_BLUR = 28
SHADOW_OPACITY = 0.20


def composite(path):
    im = Image.open(path)
    if im.mode != "RGBA":
        print("skip (no alpha):", path.name)
        return
    alpha = im.split()[3]
    # Shift the silhouette down-left, blur hard, fade it.
    shadow = alpha.transform(
        im.size, Image.AFFINE, (1, 0, SHADOW_SHIFT_X, 0, 1, SHADOW_SHIFT_Y))
    shadow = shadow.filter(ImageFilter.GaussianBlur(SHADOW_BLUR))
    shadow = shadow.point(lambda v: int(v * SHADOW_OPACITY))
    bg = Image.new("RGB", im.size, (255, 255, 255))
    bg.paste((0, 0, 0), (0, 0), shadow)
    bg.paste(im, (0, 0), im)
    bg.save(path, "PNG")
    print("composited:", path.name)


def main():
    files = [Path(p) for p in sys.argv[1:]] or sorted(OUT.glob("render-*.png"))
    for f in files:
        composite(f)


if __name__ == "__main__":
    main()
