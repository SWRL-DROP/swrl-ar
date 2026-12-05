#!/usr/bin/env python3
"""Generate the drawtext filtergraph for hero video v4 text overlays
(planters / trash / Get-a-Grip — same as v3) plus the watermark overlay.
Bulb Eater / Dog House / E-Z Reacher text is burned into their segments."""
FONT_BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
GOLD = "0xF4AF00"
BOX = "black@0.55"
BORDER = 20

SEGMENTS = [
    ("Self-Watering Planters", "Up to 80% less water", 0, 5, "bottom"),
    ("In-Ground Trash & Recycling", "Save up to 72% on collections", 5, 9, "top"),
    ("Get-a-Grip Stair Treads", "Anti-slip treads for safer stairs", 18, 22, "top"),
]

Y_TWO_L1 = 428
Y_TWO_L2 = 552
Y_TOP_L1 = 30
Y_TOP_L2 = 150

def alpha_expr(a, b, c, d):
    return ("if(lt(t,{a}),0,"
            "if(lt(t,{b}),(t-{a})/0.5,"
            "if(lt(t,{c}),1,"
            "if(lt(t,{d}),({d}-t)/0.5,0))))").format(a=a, b=b, c=c, d=d)

def drift_expr(a, d, y0):
    return "{y0}-10*clip((t-{a})/({d}-{a}),0,1)".format(y0=y0, a=a, d=d)

def drawtext(text, fontsize, color, y_expr, a, b, c, d):
    parts = [
        "drawtext=fontfile={}".format(FONT_BOLD),
        "expansion=none",
        "text='{}'".format(text),
        "fontsize={}".format(fontsize),
        "fontcolor={}".format(color),
        "box=1:boxcolor={}:boxborderw={}".format(BOX, BORDER),
        "x=(w-text_w)/2",
        "y='{}'".format(y_expr),
        "alpha='{}'".format(alpha_expr(a, b, c, d)),
        "enable='between(t,{},{})'".format(a, d),
    ]
    return ":".join(parts)

filters = []
for l1, l2, s, e, pos in SEGMENTS:
    a, b, c, d = s + 0.5, s + 1.0, e - 1.0, e - 0.5
    y1, y2 = (Y_TOP_L1, Y_TOP_L2) if pos == "top" else (Y_TWO_L1, Y_TWO_L2)
    filters.append(drawtext(l1, 68, "white", drift_expr(a, d, y1), a, b, c, d))
    filters.append(drawtext(l2, 48, GOLD, drift_expr(a, d, y2), a, b, c, d))

# watermark: 220x46, bottom-right, 24px margins -> x=1676, y=630
graph = "[0:v]" + ",".join(filters) + "[txt];[txt][1:v]overlay=1676:630[vout]"
with open("/home/hatch/workspace/your_files/swrl-website-ideas/.hero-v2/v4/textfilter-v4.txt", "w") as f:
    f.write(graph)
print("wrote", len(filters), "drawtext filters + watermark overlay")
