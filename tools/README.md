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

## Making a PDF of a book

`pdf.js` prints a book with its own print layout (A4 landscape, one story page per sheet) using headless Chromium.
It swaps the cover's tap/swipe instructions for a byline, adds a small colophon page at the end,
and sets the PDF's Author to the pen name only (no personal names or tool details in the metadata).

```sh
cd tools && npm install
npx playwright install chromium            # first time only
node pdf.js giliran-kiki                   # -> pdf/giliran-kiki.pdf
node pdf.js layangan-miring --out ~/Desktop/layangan.pdf
node pdf.js --all                          # every book in site/cerita/ -> pdf/
node pdf.js biru-langit --no-colophon      # skip the last credits page
```

The pen name lives in `penulis.json` (`{ "penulis": "Tim Bapak Kumis" }`); `--penulis "Nama lain"` overrides it for one run.
Fonts load from Google Fonts, so the first run needs internet. `pdf/` is git-ignored.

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
