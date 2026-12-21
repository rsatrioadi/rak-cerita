# Tools

## Adding a book to the shelf

1. Put the book at `site/cerita/<id>.html`.
2. Make its cover (renders the book's page 0 SVG plus its `<defs>`):
   ```sh
   cd tools && npm install
   node thumb.js ../site/cerita/<id>.html /tmp/<id>.svg
   ```
3. Prefix the SVG ids so covers on the shelf don't clash (replace `ID` with the book id):
   ```sh
   sed -E 's/id="([^"]+)"/id="ID-\1"/g; s/url\(#([^)]+)\)/url(#ID-\1)/g; s/ data-w="[^"]*"//g' /tmp/<id>.svg
   ```
4. In `site/index.html`, add `<template data-cover="<id>">…svg…</template>` and one entry in `BOOKS`
   (`id`, `title`, `level`, `url: 'cerita/<id>.html'`, `blurb`, `pages`, `words`, `strand`).

`template.html` is an empty copy of the shelf page (no books), for starting a new shelf.

## Paper-theatre art

Books drawn in the layered cut-paper style keep their art's source in `paper-theatre/` (kit, characters, scenery,
one file of pages per book) and are built into the book with `paper-theatre/build.py`. Their shelf cover is a WebP
picture instead of an inline SVG. See `paper-theatre/README.md`.

## Making print PDFs of a book

`pdf.js` lays each book out again as fixed-size print pages with headless Chromium and writes two files:

- `<id>.pdf`, the inside pages: a title page, an imprint page (title, credit, level, © pen name),
  one page per story page with the picture running off the top and side edges, the closing page,
  then blank pages to make the count a multiple of 4 (saddle stitch), so the last page is blank.
- `<id>-sampul.pdf`, the cover on one sheet: back (blurb, level, credit) | spine | front.

Every page has 3 mm bleed on all sides and carries a TrimBox and BleedBox. Text stays at least 13 mm
inside the trim (IngramSpark's safety margin; KDP asks for less). Body type is set by reading level
(A 28 pt, B1 24 pt, B2 20 pt on A4, scaled with the page). If a page's words don't fit, the script first crops
the picture a little (at most 12% of its height), then makes the type a little smaller, then shrinks the picture
into a framed box. It stops with an error rather than cut text off. Fonts are embedded, the art stays vector,
and the only name in the files and metadata is the pen name.

```sh
cd tools && npm install
npx playwright install chromium            # first time only
node pdf.js giliran-kiki                   # A4 landscape -> pdf/giliran-kiki.pdf + pdf/giliran-kiki-sampul.pdf
node pdf.js --all                          # every book in site/cerita/ -> pdf/
node pdf.js layangan-miring --trim 10x8 --spine 6   # 254 x 203 mm book, 6 mm spine (ask the printer for the spine width)
node pdf.js biru-langit --marks            # crop marks in a 10 mm margin, for a local print shop
node pdf.js biru-langit --bleed 0 --pad 2 --no-cover   # print at home on A4
```

Options: `--trim a4|a5|10x8|8x8|8.5x8.5|<W>x<H>mm`, `--bleed <mm>` (default 3), `--spine <mm>` (default 0),
`--marks`, `--pad 4|2|1`, `--no-cover`, `--out <dir>`, `--penulis "Nama"`.

Notes for the printer:
- KDP and IngramSpark want no crop marks; leave `--marks` off for them. KDP wants bleed only on the outside edge,
  so ask before uploading there; most printers take 3 mm on every side.
- Colours are RGB. Printers convert to CMYK with their own profile. A plain Ghostscript conversion was tried and
  dropped: it flattened the see-through layers (hills, glows) and shifted colours.
- Speech-bubble words drawn with an outline ("Wiii!") are embedded as Type 3 fonts. They print fine; a strict
  PDF/X preflight may flag them.

The pen name lives in `penulis.json` (`{ "penulis": "Tim Bapak Kumis" }`); `--penulis "Nama lain"` overrides it for one run.
Fonts load from Google Fonts, so the run needs internet; without the Andika font the script stops. `pdf/` is git-ignored.

## Checking on old Safari (iPadOS 16)

Older iPads run Safari 16. To check a change there, serve `site/` and run WebKit 16.0 from Playwright's 1.25 image:

```sh
cd site && python3 -m http.server 8766 &
docker run --rm --network host -v /tmp:/out -v "$PWD/../tools/safari16/check.py:/t.py" \
  mcr.microsoft.com/playwright/python:v1.25.0-focal \
  python3 /t.py http://localhost:8766/ dark / /cerita/giliran-kiki.html
```

It prints any script errors and saves screenshots to /tmp. Two things to avoid:
- Wrap page scripts in `(function(){ … })();`, not a bare `{ … }` block. Safari before 16.4 can't see the block's `const`/`let` from functions declared in it.
- `light-dark()` needs Safari 17.5. Every page keeps a `@supports not (color:light-dark(#000,#fff))` block with plain colours. Add a new colour there too.

## App install and offline (PWA)

`site/manifest.webmanifest`, `site/icons/` and `site/sw.js` make the shelf installable ("Add to Home Screen") and readable offline.
Every page links the manifest and registers `sw.js` near `</body>`. A new book copied from an existing one keeps those lines.
**When you add a book, add `cerita/<id>.html` to `PAGES` in `site/sw.js` and bump `VERSION`**, so installed apps download it for offline reading.
