# Paper theatre: the art kit

Publication-grade pictures for the books, drawn by code at start-up, in a "paper theatre" style: layered cut
paper lit from behind like a toy theatre or a *wayang kulit* screen. First used for *Ke Mana Bulan Pergi?*
(see `naskah/ke-mana-bulan-pergi.md`, section 6, for the art direction and the research behind it).

The book stays one self-contained HTML file. These files are the editable source of its pictures.

| File | What is in it |
|---|---|
| `kit.js` | Shared `<defs>`: layer shadows and back-glow (`lay1-3`, firelit `layF1-3`), character lighting (`chrNight`, `chrCaveL/R`, `chrFireL/R`, `chrDuskR`, `silh`), glows; paper grain (made on a canvas at start-up); shape helpers (`smooth`, `spline`, `tube`, `piece`); sky, stars, *truntum* stars, crescent moon with earthshine, ridges, grass. |
| `chars.js` | The cast as jointed paper puppets: `tika`, `kancil`, `owl`, `naga` (body, coil, head, shadow), `kukang`, `katak`, `landak`. Options for pose, mood, gaze. Also `tinted()`/`flat()` for things that move (below). |
| `scene.js` | Scenery: night sky, *beringin*, cave hill, campfire, ferns, rocks, *mega mendung* clouds, kampung house, banana plant, puddle, the owl's notebook and moon-phase drawings. |
| `<book-id>.js` | That book's pages: `S[0]` (cover) … `S[n]`, one function per page returning SVG for an 800×500 view box. |
| `build.py` | Puts kit + pages into the book's HTML (between the `drawing helpers` and `story` markers). Safe to run again. |
| `perf.js` | Frame times per page with a slowed-down CPU. |
| `cover.js` | Renders page 0 for the shelf cover. |

## Build

```sh
cd tools && npm install            # playwright, jsdom, pdf-lib
cd paper-theatre
python3 build.py ../../site/cerita/ke-mana-bulan-pergi.html ke-mana-bulan-pergi.js
```

Edit the `.js` sources, not the art inside the book HTML; the build replaces it. Text, alt text (`ALT`), narration and
tap handling live in the book HTML and are kept.

## Rules that keep it fast and usable

- **No SVG filter on anything that moves.** A filter on a moving group is redrawn every frame, which halves the frame
  rate on a slow tablet. For a character that moves, pass `fx:''` and wrap it: `tinted(kancil({...,fx:''}),TINT.night)`
  bakes the scene's tint into its colours; `flat(svg,'#120f24')` cuts a silhouette in one colour. Add a still
  `groundShadow()` under it. Wide glows stay still; only small ones flicker (`fireGlow` does this).
- Check with `PAGES=0,1,2 node perf.js ../../site/cerita/<id>.html 4`: every page should stay at 16.7 ms.
- Decorative overlays (glows, shadows, grain, vignette) get `pointer-events="none"`, so a tap on a character names it.
  Anything tappable sits inside a `data-w="label"` group.
- Keep important things inside x 30–770, y 40–460: `pdf.js` crops pictures up to 12% (the cover up to 20%), and the
  tap hint covers the bottom-right corner on pages that have one.
- Ids made at draw time (`lgrad`, `rgrad`, clip paths) are unique per page; shared gradients go through `reg()`.
- Safari 16 (iPadOS 16): no bare `{ }` blocks in page scripts; check with `tools/safari16/check.py` (see `tools/README.md`).

## Shelf cover

The inline cover SVG of a paper-theatre book is ~100 KB, so the shelf shows a WebP instead:

```sh
node cover.js ../../site/cerita/<id>.html /tmp/<id>.png
python3 -c "from PIL import Image; Image.open('/tmp/<id>.png').convert('RGB').save('../../site/sampul/<id>.webp', quality=80, method=6)"
```

In `site/index.html` the book's template is `<template data-cover="<id>"><img src="sampul/<id>.webp" alt="" width="960" height="600" decoding="async"></template>`,
and `sampul/<id>.webp` goes into `ASSETS` in `site/sw.js` (bump `VERSION`).

## Print

`node ../pdf.js <id>` works unchanged. Chromium prints the soft shadows as 300 ppi images, so the inside-pages PDF is
large (about 60 MB for 20 pages); printers take that, but it is heavy to e-mail.
