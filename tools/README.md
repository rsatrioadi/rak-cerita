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
