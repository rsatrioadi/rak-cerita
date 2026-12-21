# Paper theatre: the art kit

Publication-grade pictures for the books, drawn by code at start-up, in a "paper theatre" style: layered cut
paper lit from behind like a toy theatre or a *wayang kulit* screen. First used for *Ke Mana Bulan Pergi?*
(see `naskah/ke-mana-bulan-pergi.md`, section 6, for the art direction and the research behind it).

The book stays one self-contained HTML file. These files are the editable source of its pictures.

| File | What is in it |
|---|---|
| `kit.js` | Shared `<defs>`: layer shadows and back-glow (`lay1-3`, firelit `layF1-3`), character lighting (`chrNight`, `chrCaveL/R`, `chrFireL/R`, `chrDuskR`, `silh`), glows; paper grain (made on a canvas at start-up); shape helpers (`smooth`, `spline`, `tube`, `piece`); sky, stars, *truntum* stars, crescent moon with earthshine, ridges, grass. |
| `chars.js` | The cast as jointed paper puppets: `tika`, `kancil`, `owl`, `naga` (body, coil, head, shadow), `kukang`, `katak`, `landak`, `lala` (the hedgehog of *Batu Bersinar*). Options for pose, mood, gaze. Also `tinted()`/`flat()` for things that move (below). |
| `scene.js` | Scenery: night sky, *beringin*, cave hill, campfire, ferns, rocks, *mega mendung* clouds, kampung house, banana plant, puddle, the owl's notebook and moon-phase drawings. |
| `<book-id>.js` | That book's pages: `S[0]` (cover) … `S[n]`, one function per page returning SVG for an 800×500 view box. |
| `build.py` | Puts kit + pages into the book's HTML (between the `drawing helpers` and `story` markers). Safe to run again. |
| `perf.js` | Frame times per page with a slowed-down CPU. |
| `plates.js` | Bakes a book's pictures into WebP files (see "Baked pictures" below). |
| `cover.js` | Renders page 0 for the shelf cover. |

## Build

```sh
cd tools && npm install            # playwright, jsdom, pdf-lib, @resvg/resvg-js, sharp
cd paper-theatre
node plates.js ../../site/cerita/ke-mana-bulan-pergi.html ke-mana-bulan-pergi.js     # bake the pictures
python3 build.py --raster ../../site/cerita/ke-mana-bulan-pergi.html ke-mana-bulan-pergi.js
```

Without `--raster`, `build.py` puts the vector art in instead (the whole book drawn in the browser at start-up).

## Baked pictures (what the site uses)

Drawing every page's SVG at start-up, with all its soft shadows, made the pilot slow to open (about 1.1 MB of
SVG built in the browser). `plates.js` runs the same drawings once, at build time, and splits each page into
layers, keeping the drawing order:

- still scenery becomes a WebP plate (`site/gambar/<id>/p<page>-<n>-<hash>.webp`, the hash so a changed picture is never served stale from a cache; later plates are cropped and transparent);
- each character lit with a character filter (`chr…`, `silh`) becomes its own transparent WebP sprite, inside
  a `<g data-w>` group, so a tap still names it and it still pops;
- anything that moves for the story or that the page script changes (classes animated under `.on`, elements
  with an `id`, `tapshow`, text, the paper grain) stays SVG;
- still things with a tap label get an invisible outline with the same label, placed where they are drawn;
- ambient sparkle (`tw`, `pulse`, `glint`) is baked still; fireflies (`drift`) are lifted to the top layer.

**Taps.** A browser hit-tests an `<image>` by its whole box, transparent corners included, so a plate drawn
over a page (a foreground leaf, a frame) would swallow every tap under it. So every picture gets
`pointer-events="none"`, and taps land on invisible outlines traced from each thing's solid pixels (alpha above
64, so soft glows and paper shadows don't count): a loose outline for a character (3 units of padding, for small
fingers), the same for labelled scenery, and a tight one for a labelled thing a character holds (the owl's
notebook), which goes on top of the character's outline inside its group. To check a change, compare the baked
book with a vector build (`build.py` without `--raster`) tap by tap: Ke Mana Bulan Pergi? matches on about 93%
of sample points and Batu Bersinar on about 95%; most of the rest is the soft glow around the moon, which the
vector book counts as the moon.

Pictures load when their page comes near the screen (IntersectionObserver), and the rest are fetched quietly a
few seconds after load so the book still reads offline. Ke Mana Bulan Pergi?: 18 pages → 97 pictures, 1.5 MB in
all (about 85 KB a page), and about 7 KB of SVG per page instead of about 60 KB.

**Print:** the baked pictures are 1600 px wide, too coarse for print. Print from a vector build:

```sh
python3 build.py ../../site/cerita/<id>.html <id>.js /tmp/<id>.html && node ../pdf.js /tmp/<id>.html
```

## The cast

**Connected bodies.** Puppets look broken when every part has its own outline and shadow. As in cut-out animation
(Toon Boom Harmony's *patch articulation*), a limb starts inside the part it hangs from, there is no shadow or
edge across a joint, and the joint is covered by the parent's colour. `limb()` draws an arm or leg as one smooth
tube through shoulder, elbow and wrist; only the part past the elbow casts a shadow. Tika has a neck and mitten
hands (`mitten()`); Kancil has a neck and haunches, and its forelegs end in a hoof cut from the same tube.

**The naga in one piece.** `naga()` carries the body's centre line on into the head (`nagaJoin()` to the
nape that `nagaNape()` works out from the head's placement), so the neck always runs into the head; a head
drawn elsewhere (for example one that nods) passes `nape:` instead. In a `coil()`, the neck starts inside the
top coil with a rounded end. End a coil where it already heads towards the head, or the neck folds back on
itself (see page 10).

**One size lineup.** `CAST` in `chars.js` fixes each character's size relative to Tika (Kancil 0.72 of her
height, owl 0.5, slow loris 0.4, porcupine 0.22, frog 0.2). A page's `s` is only the camera scale: characters
standing at the same depth get the same `s`. Don't make a character bigger by raising its `s` alone.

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
