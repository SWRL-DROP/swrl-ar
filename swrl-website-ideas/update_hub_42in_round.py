#!/usr/bin/env python3
"""Add the 42" Round 3D + AR entries to the Website Hub JSON (wired Dec 5, 2026)."""
import json, os

JSON = '/home/hatch/workspace/goals/swrl-com-planter-product-pages/files/swrl-website-ideas/website-hub-data.json'
BASE = 'your_files/swrl-website-ideas/colour-switcher/42-inch-round/'
USZ = BASE + 'usdz/'

COLOURS = [
    ('black', 'Black'), ('grey', 'Grey'), ('dark-green', 'Dark Green'),
    ('lime-green', 'Lime Green'), ('dark-blue', 'Dark Blue'),
    ('recycle-blue', 'Recycle Blue'), ('teal', 'Teal'), ('red', 'Red'),
    ('orange', 'Orange'), ('dark-brown', 'Dark Brown'), ('tan', 'Tan'),
    ('magenta', 'Magenta'), ('greystone', 'Greystone'),
    ('sandstone', 'Sandstone'), ('millstone', 'Millstone'),
    ('greenstone', 'Greenstone'), ('bluestone', 'Bluestone'),
]

d = json.load(open(JSON))
assert sum(len(g['entries']) for g in d['groups']) == 218

for g in d['groups']:
    if g['title'] != 'Colour switcher':
        continue
    entries = g['entries']
    # Insert after the 48" Flat End USDZ zip (last of the Dec 5 3D set).
    idx = next(i for i, e in enumerate(entries)
               if e.get('file') == 'planter-48in-flat-end-usdz-colours.zip')
    new = [{
        'file': 'planter-42in-round-uv.glb',
        'name': '42" Round 3D model with UVs (GLB)',
        'note': ('Same 42" Round model with box-projection UVs added (TEXCOORD_0) '
                 'so stone-finish textures can map onto it. Hosted on Wix \u2014 '
                 'the dynamic page AR card points at this file\'s URL. '
                 'This copy is the backup.'),
        'path': BASE + 'planter-42in-round-uv.glb',
        'size': 811324,
    }]
    for slug, name in COLOURS:
        fn = 'planter-42in-round-%s.usdz' % slug
        new.append({
            'file': fn,
            'name': '42" Round AR model \u2014 %s (USDZ)' % name,
            'path': USZ + fn,
            'size': os.path.getsize(
                '/home/hatch/workspace/your_files/swrl-website-ideas/colour-switcher/42-inch-round/usdz/' + fn),
        })
    new.append({
        'file': 'planter-42in-round-usdz-colours.zip',
        'name': '42" Round AR models \u2014 17 colours (ZIP)',
        'note': ('All 17 colour USDZ files for iPhone AR, built Dec 5, 2026 with '
                 'their texture images stored uncompressed \u2014 live on GitHub '
                 'Pages (swrl-ar repo root). MD5 d5f41c7fba1796dfff468f77ca29802b.'),
        'path': BASE + 'planter-42in-round-usdz-colours.zip',
        'size': 18671513,
    })
    entries[idx+1:idx+1] = new
    break

for g in d['groups']:
    for e in g['entries']:
        if e.get('file') == 'product-page-dynamic.html':
            assert e['size'] == 226400, e['size']
            e['size'] = 227037
            e['note'] = ('Live page \u2014 renders the current product from the CMS dataset; '
                         '3D + AR picker for modelled products (Dec 3, 2026); '
                         '54" Rectangular wired Dec 5, 2026; '
                         '36" Bowl Planter wired Dec 5, 2026; '
                         '48" Flat End wired Dec 5, 2026; '
                         '42" Round wired Dec 5, 2026; '
                         'AR file addresses moved from Netlify to GitHub Pages Dec 5, 2026 '
                         '(Netlify credits ran out); '
                         'Millstone speckle fix for stone defaults Dec 5, 2026')
        if e.get('file') == 'build_dynamic_page.py':
            assert e['size'] == 73345, e['size']
            e['size'] = 73982

d['updated'] = '2026-12-05'
json.dump(d, open(JSON, 'w'), ensure_ascii=False, indent=1)
open(JSON, 'a').write('\n')
print('entries now:', sum(len(g['entries']) for g in d['groups']))
