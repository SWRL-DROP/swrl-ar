"""Masks for the 4000 Bear Resistant colour picker (935x900 photo,
white background). Regions: can = blue lid+collar + blue base ring
(two separate components — keep both); skirt = black ribbed cylinder.
The steel flap and the white recycling symbol stay untinted: they fail
the blue test and NO fill-holes is used, so enclosed non-blue areas are
never absorbed into the can mask.
"""
import json
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

W, H = 935, 900
im = Image.open("source-4000-white.jpg").convert("RGB")
a = np.asarray(im).astype(np.float32)
R, G, B = a[..., 0], a[..., 1], a[..., 2]
L = 0.2126 * R + 0.7152 * G + 0.0722 * B
SAT = a.max(axis=2) - a.min(axis=2)

def box(x0, y0, x1, y1):
    return (int(x0 * W / 1000), int(y0 * H / 1000),
            int(x1 * W / 1000), int(y1 * H / 1000))

BOXES = {
    "can_lid": box(310, 165, 728, 482),
    "can_base": box(340, 762, 710, 844),
    "skirt": box(312, 443, 733, 802),
}

def in_box(b):
    m = np.zeros((H, W), dtype=bool)
    m[b[1]:b[3], b[0]:b[2]] = True
    return m

def feather(m):
    img = Image.fromarray((m * 255).astype(np.uint8)).filter(
        ImageFilter.GaussianBlur(2))
    return np.asarray(img).astype(np.float32) / 255.0

def row_fill(raw, min_len=40):
    out = np.zeros_like(raw)
    for y in range(raw.shape[0]):
        row = raw[y]
        d = np.diff(np.concatenate(([0], row.view(np.int8), [0])))
        starts = np.where(d == 1)[0]
        ends = np.where(d == -1)[0]
        if len(starts) == 0:
            continue
        lens = ends - starts
        i = int(np.argmax(lens))
        if lens[i] >= min_len:
            out[y, starts[i]:ends[i]] = True
    return out

# CAN: blue plastic in the lid bbox or the base-ring bbox. Keep every
# component over 1000 px (lid + base ring are separate components).
blue = (in_box(BOXES["can_lid"]) | in_box(BOXES["can_base"])) & \
       (B > 70) & (B - R > 25) & (B - G > 12)
blue = ndimage.binary_closing(blue, structure=np.ones((3, 3)), iterations=1)
lab, n = ndimage.label(blue)
sizes = ndimage.sum_labels(blue, lab, range(1, n + 1))
keep = np.isin(lab, [i + 1 for i, s in enumerate(sizes) if s > 1000])
print("can components kept:", [int(s) for s in sizes if s > 1000])
can_mask = feather(keep)

# SKIRT: black plastic, row-wise longest run (solid cylinder).
raw = in_box(BOXES["skirt"]) & (L < 90) & (SAT < 20)
skirt = ndimage.binary_closing(row_fill(raw),
                               structure=np.ones((3, 3)), iterations=1)
lab, n = ndimage.label(skirt)
sizes = ndimage.sum_labels(skirt, lab, range(1, n + 1))
skirt = lab == (np.argmax(sizes) + 1)
skirt_mask = feather(skirt)

stats = {}
for k, m in (("can", can_mask), ("skirt", skirt_mask)):
    hard = m > 0.5
    stats[k] = {
        "px": int(hard.sum()),
        "lref": float(np.median(L[hard])) if hard.any() else 0,
    }
    Image.fromarray((m * 255).astype(np.uint8)).resize(
        (468, 450), Image.LANCZOS).save(f"mask-4000-{k}.png")
    print(k, stats[k])

json.dump(stats, open("mask-stats-4000.json", "w"), indent=2)

ov = a.copy()
for k, m, c in (("can", can_mask, (255, 0, 0)), ("skirt", skirt_mask, (0, 200, 255))):
    mm = (m > 0.5)[..., None]
    ov = np.where(mm, 0.5 * ov + 0.5 * np.array(c, dtype=np.float32), ov)
Image.fromarray(ov.astype(np.uint8)).save("masks-4000-debug.jpg", quality=88)
print("debug saved")
