"""Build tint masks for the trash-can colour picker.

Regions (from visual grounding on the 1200x675 photo, 0-1000 coords
converted to px): left can (blue lid+collar), left skirt (grey),
right can (black lid+collar), right skirt (grey). Each mask is a
greyscale PNG (0=untouched, 255=fully tinted), feathered for smooth
blending. LREF per region = median luminance of masked pixels, used by
the picker's luminance-remap tint (same method as the planter tints).
"""
import json
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

W, H = 1200, 675
im = Image.open("source-cans.png").convert("RGB")
a = np.asarray(im).astype(np.float32)
R, G, B = a[..., 0], a[..., 1], a[..., 2]
L = 0.2126 * R + 0.7152 * G + 0.0722 * B
SAT = a.max(axis=2) - a.min(axis=2)

# bboxes in 0-1000 coords -> px
def box(x0, y0, x1, y1):
    return (int(x0 * W / 1000), int(y0 * H / 1000),
            int(x1 * W / 1000), int(y1 * H / 1000))

BOXES = {
    "left_can":   box(145, 168, 406, 532),
    "left_skirt": box(153, 440, 418, 845),
    "right_can":  box(568, 148, 812, 486),
    "right_skirt": box(564, 428, 806, 787),
}

def in_box(b):
    m = np.zeros((H, W), dtype=bool)
    m[b[1]:b[3], b[0]:b[2]] = True
    return m

def clean(m):
    # Bridge narrow dark grooves (rib shadows) with closing, then keep
    # the largest component. NO fill-holes: the recycling sticker and
    # the Pitch In logo are enclosed non-tinted areas and must stay
    # untinted, not be absorbed into the can masks.
    m = ndimage.binary_closing(m, structure=np.ones((3, 3)), iterations=1)
    lab, n = ndimage.label(m)
    if n > 1:
        sizes = ndimage.sum_labels(m, lab, range(1, n + 1))
        m = lab == (np.argmax(sizes) + 1)
    img = Image.fromarray((m * 255).astype(np.uint8)).filter(
        ImageFilter.GaussianBlur(2))
    return np.asarray(img).astype(np.float32) / 255.0

def clean_keep(m, min_px=500):
    # like clean(), but keep every component over min_px (the left can
    # has two parts: lid+collar and the thin blue base ring under the
    # skirt, which must tint with the can colour)
    m = ndimage.binary_closing(m, structure=np.ones((3, 3)), iterations=1)
    lab, n = ndimage.label(m)
    sizes = ndimage.sum_labels(m, lab, range(1, n + 1))
    m = np.isin(lab, [i + 1 for i, s in enumerate(sizes) if s > min_px])
    img = Image.fromarray((m * 255).astype(np.uint8)).filter(
        ImageFilter.GaussianBlur(2))
    return np.asarray(img).astype(np.float32) / 255.0

BOXES["left_base"] = box(208, 800, 358, 867)  # thin blue ring under left skirt

masks = {}
# Left can: blue plastic (B clearly above R and G), lid + base ring
masks["left_can"] = clean_keep(
    (in_box(BOXES["left_can"]) | in_box(BOXES["left_base"])) &
    (B > 70) & (B - R > 25) & (B - G > 12))
# Right can: black plastic (dark, low saturation)
masks["right_can"] = clean(in_box(BOXES["right_can"]) & (L < 90) & (SAT < 20))
# Skirts: neutral grey, low saturation, mid luminance — then a row-wise
# longest-run fill: the skirt is a solid cylinder, so on each row the
# longest run of grey pixels IS the skirt. This fills sunlit patches
# (too bright for the colour test) and shadow grooves, while ignoring
# short gravel speckles outside the skirt edge.
def row_fill(raw, min_len=40):
    out = np.zeros_like(raw)
    for y in range(raw.shape[0]):
        row = raw[y]
        # find runs of True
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

for k in ("left_skirt", "right_skirt"):
    raw = in_box(BOXES[k]) & (SAT < 30) & (L > 35) & (L < 250)
    masks[k] = clean(row_fill(raw))

stats = {}
for k, m in masks.items():
    hard = m > 0.5
    stats[k] = {
        "px": int(hard.sum()),
        "lref": float(np.median(L[hard])) if hard.any() else 0,
        "lmin": float(L[hard].min()) if hard.any() else 0,
        "lmax": float(L[hard].max()) if hard.any() else 0,
    }
    Image.fromarray((m * 255).astype(np.uint8)).resize((600, 338), Image.LANCZOS).save(f"mask-{k}.png")
    print(k, stats[k])

json.dump(stats, open("mask-stats.json", "w"), indent=2)

# Debug composite: tint each mask a distinct colour over the photo
ov = a.copy()
cols = {"left_can": (255, 0, 0), "left_skirt": (0, 255, 0),
        "right_can": (255, 255, 0), "right_skirt": (0, 200, 255)}
for k, m in masks.items():
    mm = (m > 0.5)[..., None]
    c = np.array(cols[k], dtype=np.float32)
    ov = np.where(mm, 0.5 * ov + 0.5 * c, ov)
Image.fromarray(ov.astype(np.uint8)).save("masks-debug.jpg", quality=88)
print("debug saved")
