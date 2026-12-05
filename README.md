# swrl-ar

Everything for the swrl.com 3D + AR product pages, in one place.

## Live AR files

The `.usdz` files at the root of this repo are served by GitHub Pages at
`https://swrl-drop.github.io/swrl-ar/` — that is the address the live Wix
product page uses for iPhone "View in your space" (one file per product per
colour, 6 models + the Mill 3000 trash-can combo).

## What's in here

- `planter-*.usdz` (root) — the live AR files, served by Pages.
- `swrl-website-ideas/` — the website work:
  - `product-pages/` — the live dynamic page shell + Velo (`build_dynamic_page.py`
    generates `product-page-dynamic.html`; paste the shell into the Wix
    dynamic page's HtmlComponent #html1), static product/list/category pages,
    Quote Builder, home-page sections.
  - `colour-switcher/` — per-product colour work: photo tint sets, 3D models
    (UV GLBs), build scripts, renders, and the `usdz/` build scripts.
    The built `.usdz` files themselves are NOT duplicated in these folders —
    the copies at the repo root are the live ones.
  - `website-hub-data.json` — the Website Hub inventory (source of truth).
- `planter-3d/` — copies of the UV GLBs.
- `quote-builder-banner/` — the slim banner above the Request a Quote form.
- `CMS-correction-packet-Michelle.md` — the Dec 4, 2026 CMS fix note.

## Notes

- `.nojekyll` at the root tells Pages to serve the files as-is.
- The Mill 3000 trash-can model (`.glb`) is NOT in this repo: it stays on
  Netlify, because GitHub Pages sends no CORS header and the on-page 3D
  viewer needs one to load a model. USDZ files don't need CORS.
- This repo replaced Netlify hosting on Dec 5, 2026 (Netlify credits ran out).
  Netlify still serves its old files, but nothing new goes there.
