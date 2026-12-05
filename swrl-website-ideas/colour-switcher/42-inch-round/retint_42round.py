#!/usr/bin/env python3
"""Regenerate 42" Round colour tints from 42-round-main.png.

Same luminance-remap pipeline as retint_54inch.py / retint_34inch.py /
retint_sconce.py / retint_basket.py / retint_divider.py /
retint_round_end.py (the 48" Round End is the closest analogue:
round planter, whole-body tinting, white background).

  - source: 42-round-main.png (700x538 RGBA, transparent background).
    A clean product shot: a single empty speckled round planter, no
    plants, no other objects. Whole-body tinting is safe; no mask
    needed (unlike the 48" Divider). Flattened onto WHITE first.
  - body = pixels with luminance < 245 (not near-white background).
  - flatten onto WHITE, then tint ONLY body pixels:
      luminance remap anchored at LREF = body median luminance (131.0)
      dark side  (L <= LREF): out = target * (L/LREF)**0.8
      bright side (L >  LREF): out = target*s + 255*(1-s),
                               s = ((255-L)/(255-LREF))**0.7
      near-white (L >= 254): forced to 255 (pure white background)
  - output: solid white-background JPGs, 42-round-<slug>.jpg, 700x538.
    The ZIP (colour-tints-42inch-round.zip) renames them to
    planter-<slug>.jpg, the names the Color Options field expects.

Colour targets: colours.json (17 colours, chart order). Millstone is
the original photo - no tint (42-round-millstone.jpg = flattened
original). The planter reads as a cool speckled grey (body median RGB
135,129,134) - closest chart colour Millstone #94938b by a wide
margin (Greystone 83, Sandstone 81 away). Same Millstone base as the
54" Rectangular, the Sconce and the 48" Divider.
Dark Brown target is #563e37 (Nov 17, 2026, Michelle's Mill 3000 skirt
reference), NOT the chart hex #2a2420 in colours.json - same override
as the 54", 34", Sconce, Hanging Basket, Divider, Conical and Round
End rebuilds.
Stone finishes need no extra speckle texture here: the planter photo
is already speckled, and the remap preserves that grain.

The small black knob/wire at the top-right rim takes on a dark tint
of each colour (it is near-black, so the dark-side remap darkens it
to the target hue). It is small and subtle at picker size - same class
of artifact as the round end's wire loop and the hanging basket's
chain, not a defect. The two dark foot gaps at the bottom tint dark
with the body.

Usage:
  python3 retint_42round.py            # build all 16 tints + Millstone original + contact sheet + ZIP
  python3 retint_42round.py <slug> <target-hex> [out-name]
"""
import sys
import json
import zipfile
import numpy as np
from PIL import Image, ImageDraw
from pathlib import Path

HERE = Path(__file__).resolve().parent
SRC = HERE / "42-round-main.png"
LREF = 131.0
BASE_SLUG = "millstone"
PREFIX = "42-round"
ZIP_NAME = "colour-tints-42inch-round.zip"


def base_array():
    img = Image.open(SRC).convert("RGBA")
    bg = Image.new("RGBA", img.size, (255, 255, 255, 255))
    bg.alpha_composite(img)
    return np.array(bg.convert("RGB")).astype(np.float64)


def tint_array(rgb, target):
    lum = 0.2126 * rgb[..., 0] + 0.7152 * rgb[..., 1] + 0.0722 * rgb[..., 2]
    out = np.zeros_like(rgb)
    dark = lum <= LREF
    f = np.zeros_like(lum)
    f[dark] = (np.clip(lum[dark], 0, None) / LREF) ** 0.8
    out[dark] = target * f[dark][..., None]
    bright = ~dark
    s = ((255.0 - lum) / (255.0 - LREF)) ** 0.7
    out[bright] = target * s[bright][..., None] + 255.0 * (1.0 - s[bright][..., None])
    out[lum >= 254] = 255.0
    out = np.clip(out, 0, 255)
    # body only: keep the white background untouched
    body = (lum < 245)[..., None]
    return np.clip(np.where(body, out, rgb), 0, 255).astype(np.uint8)


def body_mean(path):
    im = np.array(Image.open(path).convert("RGB")).astype(np.float64)
    lum = 0.2126 * im[..., 0] + 0.7152 * im[..., 1] + 0.0722 * im[..., 2]
    sel = lum < 245
    return tuple(float(im[..., c][sel].mean()) for c in range(3)), float(lum[sel].mean())


def write(path, arr):
    Image.fromarray(arr).save(path, "JPEG", quality=92)
    mean_rgb, mean_lum = body_mean(path)
    im = np.array(Image.open(path).convert("RGB"))
    corners = [tuple(im[y, x]) for y, x in [(0, 0), (0, -1), (-1, 0), (-1, -1)]]
    print(f"wrote {path.name} {arr.shape[1]}x{arr.shape[0]} "
          f"body mean RGB {[round(v, 1) for v in mean_rgb]} lum {mean_lum:.1f} corners {corners}")
    assert all(c == (255, 255, 255) for c in corners), f"corners not white in {path.name}"


def contact_sheet(colours):
    """4x4 grid of the 16 tints with name labels."""
    thumb_w, thumb_h, label_h, pad = 300, 231, 26, 12
    cols, rows = 4, 4
    W = cols * thumb_w + (cols + 1) * pad
    H = rows * (thumb_h + label_h) + (rows + 1) * pad
    sheet = Image.new("RGB", (W, H), (255, 255, 255))
    draw = ImageDraw.Draw(sheet)
    tints = [c for c in colours if c["slug"] != BASE_SLUG]
    for idx, c in enumerate(tints):
        r, col = divmod(idx, cols)
        x = pad + col * (thumb_w + pad)
        y = pad + r * (thumb_h + label_h + pad)
        im = Image.open(HERE / f"{PREFIX}-{c['slug']}.jpg").convert("RGB")
        im.thumbnail((thumb_w, thumb_h))
        sheet.paste(im, (x + (thumb_w - im.width) // 2, y + (thumb_h - im.height) // 2))
        draw.text((x + 4, y + thumb_h + 5), c["name"], fill=(0, 0, 0))
    out = HERE / f"{PREFIX}-colour-contact-sheet.jpg"
    sheet.save(out, "JPEG", quality=90)
    print(f"wrote {out.name} {sheet.size[0]}x{sheet.size[1]}")


def build_zip(colours):
    zp = HERE / ZIP_NAME
    with zipfile.ZipFile(zp, "w", zipfile.ZIP_DEFLATED) as z:
        for c in colours:
            if c["slug"] == BASE_SLUG:
                continue
            z.write(HERE / f"{PREFIX}-{c['slug']}.jpg", arcname=f"planter-{c['slug']}.jpg")
    print(f"wrote {zp.name} {zp.stat().st_size} bytes, "
          f"{len(zipfile.ZipFile(zp).namelist())} files")


def main():
    base = base_array()
    print(f"base {base.shape[1]}x{base.shape[0]} LREF {LREF}")
    if len(sys.argv) > 2:
        slug, hexval = sys.argv[1], sys.argv[2].lstrip("#")
        target = np.array([int(hexval[i:i + 2], 16) for i in (0, 2, 4)], dtype=np.float64)
        out_path = HERE / (sys.argv[3] if len(sys.argv) > 3 else f"{PREFIX}-{slug}.jpg")
        write(out_path, tint_array(base, target))
        return
    # Millstone = original, no tint
    write(HERE / f"{PREFIX}-{BASE_SLUG}.jpg", np.clip(base, 0, 255).astype(np.uint8))
    colours = json.loads((HERE.parent / "colours.json").read_text())
    overrides = {"dark-brown": "563e37"}
    for c in colours:
        if c["slug"] == BASE_SLUG:
            continue
        hexval = overrides.get(c["slug"], c["hex"].lstrip("#"))
        target = np.array([int(hexval[i:i + 2], 16) for i in (0, 2, 4)], dtype=np.float64)
        write(HERE / f"{PREFIX}-{c['slug']}.jpg", tint_array(base, target))
        print(f"  {c['name']}: target #{hexval}")
    contact_sheet(colours)
    build_zip(colours)


if __name__ == "__main__":
    main()
