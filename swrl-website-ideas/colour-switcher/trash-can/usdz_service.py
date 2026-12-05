#!/usr/bin/env python3
"""On-demand Mill 3000 USDZ service (stdlib only + pxr).

GET /usdz?lid=<hex|stone-slug>&skirt=...&can=...
  flat colour: bare 6-hex without '#', e.g. 3d8274 (any hex allowed —
  the pickers also take custom colours)
  stone: stone-<slug>, e.g. stone-millstone
  missing/invalid param -> chart black #21252e

Per request: copy the base USDZ to temp, open the .usdc with pxr, patch
the 3 materials' diffuseColor (flat: set linearised hex, clear any
connection; stone: diffuse white (1,1,1) + connect to that stone's
UsdUVTexture rgb output), save, re-zip with ZIP_STORED and .usdc first,
return bytes as application/octet-stream (Quick Look accepts it).
Never re-exports from Blender per request (too slow) — patch only.

Run: ~/workspace/.venv-tools/bin/python usdz_service.py  (port 8765)
Logs each request (params + generation ms) to stdout.
"""
import os
import re
import shutil
import sys
import tempfile
import threading
import time
import zipfile
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

from pxr import Gf, Usd, UsdShade

HERE = os.path.dirname(os.path.abspath(__file__))
BASE = os.path.join(HERE, "trash-can-mill3000.usdz")
PORT = 8765

CHART = {
    "black": "#21252e", "grey": "#929dbd", "dark-green": "#1c3532",
    "lime-green": "#01a14b", "dark-blue": "#0a2c5c", "recycle-blue": "#1487d8",
    "teal": "#25bfbd", "red": "#910a1e", "orange": "#e42c0f",
    "dark-brown": "#563e37", "tan": "#ac6645", "magenta": "#b136a0",
    "greystone": "#b7b6b1", "sandstone": "#c4b68b", "millstone": "#94938b",
    "greenstone": "#3d8274", "bluestone": "#3067a7",
}
STONES = {"greystone", "sandstone", "millstone", "greenstone", "bluestone"}
BLACK_LIN = (0.01521, 0.01850, 0.02732)  # linearised #21252e

HEX_RE = re.compile(r"^[0-9a-fA-F]{6}$")
STONE_RE = re.compile(r"^stone-(greystone|sandstone|millstone|greenstone|bluestone)$")

_lock = threading.Lock()
_base_names = None  # zip entry order of the base file


def srgb_to_linear(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def hex_to_linear(hexstr):
    h = hexstr.lstrip("#")
    return tuple(srgb_to_linear(int(h[i:i + 2], 16) / 255.0) for i in (0, 2, 4))


def parse_param(raw):
    """-> ('flat', linear-tuple) | ('stone', slug) | ('flat', BLACK_LIN)."""
    if not raw:
        return ("flat", BLACK_LIN)
    raw = raw.strip()
    m = STONE_RE.match(raw)
    if m:
        return ("stone", m.group(1))
    if HEX_RE.match(raw):
        return ("flat", hex_to_linear(raw))
    return ("flat", BLACK_LIN)


def generate(picks):
    """picks: {'Lid': ('flat'|'stone', value), ...} -> USDZ bytes."""
    global _base_names
    t0 = time.time()
    tmpdir = tempfile.mkdtemp()
    try:
        z = zipfile.ZipFile(BASE)
        if _base_names is None:
            _base_names = z.namelist()
        names = _base_names
        usdc = [n for n in names if n.endswith(".usdc")][0]
        z.extractall(tmpdir)
        z.close()
        usdc_path = os.path.join(tmpdir, usdc)
        stage = Usd.Stage.Open(usdc_path)
        mats = {p.GetName(): p for p in stage.Traverse()
                if p.IsA(UsdShade.Material)}
        for section in ("Lid", "Skirt", "Can"):
            kind, val = picks[section]
            mat = UsdShade.Material(mats[section])
            sh = UsdShade.Shader(mat.ComputeSurfaceSource()[0])
            diff = sh.GetInput("diffuseColor")
            if kind == "flat":
                diff.GetAttr().ClearConnections()
                diff.Set(Gf.Vec3f(*val))
            else:
                diff.Set(Gf.Vec3f(1.0, 1.0, 1.0))
                tex = UsdShade.Shader(
                    stage.GetPrimAtPath(
                        f"/root/_materials/StoneTextures/stone_{val}"))
                diff.ConnectToSource(tex.GetOutput("rgb"))
        stage.GetRootLayer().Save()
        stage = None
        out = os.path.join(tmpdir, "out.usdz")
        with zipfile.ZipFile(out, "w") as zo:
            zo.write(usdc_path, usdc, compress_type=zipfile.ZIP_STORED)
            for n in names:
                if n == usdc:
                    continue
                zo.write(os.path.join(tmpdir, n), n,
                         compress_type=zipfile.ZIP_STORED)
        data = open(out, "rb").read()
        ms = (time.time() - t0) * 1000.0
        return data, ms
    finally:
        shutil.rmtree(tmpdir, ignore_errors=True)


class Handler(BaseHTTPRequestHandler):
    def log_message(self, fmt, *args):  # keep stdout clean; we log ourselves
        pass

    def do_GET(self):
        u = urlparse(self.path)
        if u.path == "/":
            body = b"mill3000-usdz ok\n"
            self.send_response(200)
            self.send_header("Content-Type", "text/plain")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        if u.path != "/usdz":
            self.send_error(404, "not found")
            return
        q = parse_qs(u.query)
        raw = {k: q.get(k, [""])[0] for k in ("lid", "skirt", "can")}
        picks = {
            "Lid": parse_param(raw["lid"]),
            "Skirt": parse_param(raw["skirt"]),
            "Can": parse_param(raw["can"]),
        }
        t0 = time.time()
        try:
            with _lock:  # pxr stage work is serialised
                data, gen_ms = generate(picks)
        except Exception as e:  # noqa: BLE001
            print(f"[{time.strftime('%H:%M:%S')}] ERROR {raw} {e!r}",
                  flush=True)
            self.send_error(500, f"generation failed: {e}")
            return
        total_ms = (time.time() - t0) * 1000.0
        print(f"[{time.strftime('%H:%M:%S')}] {raw} -> {len(data)} bytes "
              f"gen {gen_ms:.0f}ms total {total_ms:.0f}ms", flush=True)
        fname = ("trash-can-mill3000-"
                 f"{raw['lid'] or '21252e'}-{raw['skirt'] or '21252e'}-"
                 f"{raw['can'] or '21252e'}.usdz")
        self.send_response(200)
        self.send_header("Content-Type", "application/octet-stream")
        self.send_header("Content-Disposition", f'inline; filename="{fname}"')
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(data)


if __name__ == "__main__":
    if not os.path.exists(BASE):
        print(f"base USDZ missing: {BASE}", file=sys.stderr)
        sys.exit(1)
    srv = ThreadingHTTPServer(("127.0.0.1", PORT), Handler)
    print(f"mill3000-usdz listening on 127.0.0.1:{PORT} base={BASE}",
          flush=True)
    srv.serve_forever()
