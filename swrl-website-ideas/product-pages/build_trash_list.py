#!/usr/bin/env python3
"""Build the trash-can list page (Example C, compact rows) as a Wix paste-in file.

Mirrors build_planter_list.py: reads trash-list-data.json (9 trash items,
straight from Products.csv) and writes trash-list-compact.html: just the
list, nothing else — no heading, no intro, no footer text. One row per item:
photo, name, capacity/dimensions/buried depth, product #, View More button
to the live product page (target _top). Filter pills sit above the list
(part of the list, not extra copy): All / Trash Cans / Skirting.

Spec rows are omitted when the value isn't in the data — never guessed
(the 500 has no dimensions/buried depth; the skirting items have no specs
at all, so their rows show name + product # only).

Auto-resize: posts {type:"resize", height} like the product pages, so the
existing product-page-resize-custom-code.html (Body-end) grows the embed
and its section on the published site — apply that Custom Code to the
list page too, or to All pages.

Re-run after any CSV change: python3 build_trash_list_data.py &&
python3 build_trash_list.py
"""
import html
import json
from pathlib import Path

HERE = Path(__file__).parent
DATA = HERE / "trash-list-data.json"
OUT = HERE / "trash-list-compact.html"


def group_of(p):
    """Filter group for a trash item."""
    return "skirting" if str(p.get("is_skirting", "")).lower() == "true" else "models"


GROUP_LABEL = {
    "all": "All",
    "models": "Trash Cans",
    "skirting": "Skirting",
}


def esc(s):
    return html.escape(str(s or ""), quote=True)


CSS = """
*{box-sizing:border-box}
body{margin:0;background:transparent;color:#1d2a20;font-family:Arial,Helvetica,sans-serif}
.wrap{max-width:1100px;margin:0 auto;padding:0}
.filters{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}
.filters button{border:1px solid #c9d2c7;background:#fff;color:#1d2a20;border-radius:999px;padding:7px 14px;font:inherit;font-size:14px;cursor:pointer}
.filters button.active{background:#1d2a20;color:#fff;border-color:#1d2a20}
.list{display:flex;flex-direction:column;gap:10px}
.row{display:flex;gap:16px;align-items:center;border:1px solid #dfe5dc;border-radius:10px;background:#fff;padding:12px 16px}
.row .pic{flex:0 0 120px;display:block}
.row .pic img{width:120px;height:90px;object-fit:contain;display:block}
.row .info{flex:1;min-width:0}
.row .name{font-size:17px;font-weight:700;color:#1d2a20;text-decoration:none}
.row .name:hover{text-decoration:underline}
.row .specs{font-size:13.5px;line-height:1.55;color:#3d4a3f;margin-top:4px}
.row .prodno{font-size:13px;color:#5a6a5c;margin-top:2px}
.row .btn{flex:0 0 auto;background:#111;color:#fff;border-radius:999px;padding:10px 20px;font-size:14px;font-weight:700;text-decoration:none;white-space:nowrap}
.row .btn:hover{background:#1d2a20}
@media(max-width:640px){
  .row{flex-wrap:wrap}
  .row .pic{flex-basis:96px}
  .row .pic img{width:96px;height:72px}
  .row .btn{margin-left:auto}
}
"""


def specs_line(p):
    parts = []
    cap = (p.get("capacity") or "").strip()
    if cap:
        parts.append(cap if cap == "Large capacity" else f"Capacity: {cap}")
    dims = (p.get("dimensions") or "").strip()
    if dims:
        parts.append(dims)
    buried = (p.get("buried") or "").strip()
    if buried:
        parts.append(f"Buried: {buried}")
    return " · ".join(parts)


def row_html(p):
    specs = specs_line(p)
    specs_div = f'<div class="specs">{esc(specs)}</div>' if specs else ""
    return (
        f'<article class="row" data-shape="{group_of(p)}">'
        f'<a class="pic" href="{esc(p["url"])}" target="_top">'
        f'<img src="{esc(p["img_sm"])}" alt="{esc(p["title"])}" loading="lazy"></a>'
        f'<div class="info">'
        f'<a class="name" href="{esc(p["url"])}" target="_top">{esc(p["title"])}</a>'
        f"{specs_div}"
        f'<div class="prodno">Product # {esc(p["prodno"])}</div>'
        f"</div>"
        f'<a class="btn" href="{esc(p["url"])}" target="_top">View More</a>'
        f"</article>"
    )


JS = """
(function(){
  "use strict";
  var pills = Array.prototype.slice.call(document.querySelectorAll(".filters button"));
  var rows = Array.prototype.slice.call(document.querySelectorAll(".row"));
  function apply(shape){
    rows.forEach(function(r){
      r.style.display = (shape === "all" || r.getAttribute("data-shape") === shape) ? "" : "none";
    });
    pills.forEach(function(b){
      b.classList.toggle("active", b.getAttribute("data-filter") === shape);
    });
    sendHeight();
  }
  pills.forEach(function(b){
    b.addEventListener("click", function(){ apply(b.getAttribute("data-filter")); });
  });
  /* Auto-resize: same handshake as the product pages — measure the .wrap
     content div only (never documentElement.scrollHeight: it feeds back on
     itself and grows ~2px per cycle) and post the height. The Custom Code
     (Body-end) grows the embed and its section on the published site. */
  var heightTimer = null;
  function contentHeight(){
    var wrap = document.querySelector ? document.querySelector(".wrap") : null;
    if (wrap) return wrap.scrollHeight || 0;
    return document.body ? (document.body.scrollHeight || 0) : 0;
  }
  function sendHeight(){
    if(heightTimer) clearTimeout(heightTimer);
    heightTimer = setTimeout(function(){
      heightTimer = null;
      var h = contentHeight();
      if(h > 0 && window.parent && window.parent.postMessage){
        window.parent.postMessage({type:"resize", height: Math.ceil(h) + 2}, "*");
      }
    }, 100);
  }
  if(typeof ResizeObserver !== "undefined" && document.body){
    new ResizeObserver(function(){ sendHeight(); }).observe(document.body);
  }
  window.addEventListener("resize", sendHeight);
  window.addEventListener("load", sendHeight);
  sendHeight();
})();
"""


def main():
    cards = json.loads(DATA.read_text(encoding="utf-8"))
    cards.sort(key=lambda c: int(c["sort"]))
    counts = {"all": len(cards)}
    for c in cards:
        counts[group_of(c)] = counts.get(group_of(c), 0) + 1
    filters = "".join(
        f'<button type="button" data-filter="{k}"'
        f' class="{"active" if k == "all" else ""}">{esc(v)} ({counts.get(k, 0)})</button>'
        for k, v in GROUP_LABEL.items()
    )
    rows = "".join(row_html(c) for c in cards)
    out = (
        "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n"
        "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n"
        "<meta name=\"color-scheme\" content=\"light\">\n"
        f"<style>{CSS}</style>\n</head>\n<body>\n"
        f'<div class="wrap"><div class="filters">{filters}</div>'
        f'<div class="list">{rows}</div></div>\n'
        f"<script>{JS}</script>\n</body>\n</html>\n"
    )
    OUT.write_text(out, encoding="utf-8")
    print(f"wrote {OUT} ({len(cards)} rows, {len(out)} bytes)")
    print("counts:", counts)


if __name__ == "__main__":
    main()
