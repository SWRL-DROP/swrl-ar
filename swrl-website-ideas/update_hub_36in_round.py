#!/usr/bin/env python3
"""Hub update for the 36" Round wiring (Dec 5, 2026).
Adds the GLB + 17 USDZ + ZIP. GLB was uploaded to Wix by Muse via the
Wix connector (no manual upload by Dean) and verified byte-identical.
Also updates the dynamic shell + generator sizes."""
import json

JSON = '/home/hatch/workspace/goals/swrl-com-planter-product-pages/files/swrl-website-ideas/website-hub-data.json'

d = json.load(open(JSON))
assert sum(len(g['entries']) for g in d['groups']) == 333, sum(len(g['entries']) for g in d['groups'])

USDZ = [
    ('black', 'Black', 2166167), ('grey', 'Grey', 2286383),
    ('dark-green', 'Dark Green', 2160647), ('lime-green', 'Lime Green', 2203980),
    ('dark-blue', 'Dark Blue', 2191927), ('recycle-blue', 'Recycle Blue', 2267574),
    ('teal', 'Teal', 2237576), ('red', 'Red', 2217711),
    ('orange', 'Orange', 2235743), ('dark-brown', 'Dark Brown', 2210535),
    ('tan', 'Tan', 2267309), ('magenta', 'Magenta', 2265525),
    ('greystone', 'Greystone', 2346984), ('sandstone', 'Sandstone', 2384802),
    ('millstone', 'Millstone', 2327796), ('greenstone', 'Greenstone', 2332567),
    ('bluestone', 'Bluestone', 2336783),
]

new_entries = [{
    'file': 'planter-36in-round-uv.glb',
    'name': '36" Round 3D model with UVs (GLB)',
    'note': ('Same 36" Round model with box-projection UVs added (TEXCOORD_0) '
             'so stone-finish textures can map onto it. Hosted on Wix \u2014 '
             'the dynamic page AR card points at this file\'s URL. '
             'This copy is the backup. Uploaded to Wix by Muse via the Wix '
             'connector Dec 5, 2026 and verified byte-identical '
             '(MD5 aad8d3e7f1e09548a74f510d472ac129). Base Millstone.'),
    'path': 'your_files/swrl-website-ideas/colour-switcher/36-inch-round/planter-36in-round-uv.glb',
    'size': 683944,
}]
for slug, name, size in USDZ:
    new_entries.append({
        'file': f'planter-36in-round-{slug}.usdz',
        'name': f'36" Round AR model \u2014 {name} (USDZ)',
        'path': f'your_files/swrl-website-ideas/colour-switcher/36-inch-round/usdz/planter-36in-round-{slug}.usdz',
        'size': size,
    })
new_entries.append({
    'file': 'planter-36in-round-usdz-colours.zip',
    'name': '36" Round AR models \u2014 all 17 colours (USDZ ZIP)',
    'note': ('All 17 colours for iPhone AR, hosted on GitHub Pages '
             '(swrl-drop.github.io/swrl-ar/planter-36in-round-). '
             'MD5 d133298c6ef76eac7135b5c8ac028a72.'),
    'path': 'your_files/swrl-website-ideas/colour-switcher/36-inch-round/planter-36in-round-usdz-colours.zip',
    'size': 16923169,
})

for g in d['groups']:
    if g['title'] != 'Colour switcher':
        continue
    entries = g['entries']
    idx = next(i for i, e in enumerate(entries)
               if e.get('file') == 'planter-30in-round-uv.glb')
    entries[idx+1:idx+1] = new_entries
    break

for g in d['groups']:
    for e in g['entries']:
        if e.get('file') == 'product-page-dynamic.html':
            assert e['size'] == 230899, e['size']
            e['size'] = 231536
            e['note'] = e['note'].replace(
                '30" Round wired Dec 5, 2026 (on-page 3D only \u2014 '
                'its USDZ set is not on GitHub Pages yet); ',
                '30" Round wired Dec 5, 2026 (on-page 3D only \u2014 '
                'its USDZ set is not on GitHub Pages yet); '
                '36" Round wired Dec 5, 2026; ')
        if e.get('file') == 'build_dynamic_page.py':
            assert e['size'] == 77844, e['size']
            e['size'] = 78481

d['updated'] = '2026-12-05'
json.dump(d, open(JSON, 'w'), ensure_ascii=False, indent=1)
open(JSON, 'a').write('\n')
print('entries now:', sum(len(g['entries']) for g in d['groups']))
