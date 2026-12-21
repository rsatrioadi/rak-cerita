#!/usr/bin/env python3
"""Put paper-theatre art into a book page.

usage: python3 build.py <book.html> <pages.js> [out.html]            vector art, drawn in the browser
       python3 build.py --raster <book.html> <pages.js> [out.html]   pictures baked by plates.js (run it first)
(out defaults to the book itself)

The book keeps its text, narration and taps. The code between the markers
  /* ---------- drawing helpers ---------- */   and   /* ---------- story ---------- */
is replaced by kit.js + chars.js + scene.js + <pages.js> (which must define the array S of page
drawings). Running it again on a book that was built before just swaps the art.

With --raster, the art block is kit.js + build/<id>.raster.js, which plates.js writes: each page is a few
WebP pictures (site/gambar/<id>/) plus the small SVG bits that move, and pictures load page by page.
Use the vector build for print PDFs (build to a temporary file and give pdf.js that path).
"""
import pathlib
import re
import sys

HERE = pathlib.Path(__file__).resolve().parent
HELPERS = '/* ---------- drawing helpers ---------- */'
STORY = '/* ---------- story ---------- */'
NAV = '/* ---------- navigation ---------- */'
INJECT = "document.getElementById('artdefs').innerHTML=DEFS+[...REG.values()].join('');\nmakeGrain();\n\n"
# Animations the art uses that the book page may not have yet.
EXTRA_CSS = ('/* paper-theatre */.on .shd{animation:shd 1.7s ease-in-out infinite alternate}'
             '@keyframes shd{from{transform:scale(1,1)}to{transform:scale(1.03,1.05)}}'
             '.on .nod{animation:nod 2.6s ease-in-out infinite;transform-origin:30% 80%}'
             '@keyframes nod{0%,100%{transform:rotate(0)}45%{transform:rotate(7deg)}60%{transform:rotate(2deg)}}')


def main():
    argv = sys.argv[1:]
    raster = '--raster' in argv
    argv = [a for a in argv if a != '--raster']
    if len(argv) < 2:
        sys.exit(__doc__)
    book, pages = pathlib.Path(argv[0]), pathlib.Path(argv[1])
    out = pathlib.Path(argv[2]) if len(argv) > 2 else book
    html = book.read_text(encoding='utf-8')
    if raster:
        baked = HERE / 'build' / (book.stem + '.raster.js')
        if not baked.exists():
            sys.exit(f'{baked} is missing: run  node plates.js {book} {pages}  first')
        art = (HERE / 'kit.js').read_text(encoding='utf-8') + '\n' + baked.read_text(encoding='utf-8')
    else:
        art = '\n'.join((HERE / f).read_text(encoding='utf-8') for f in ('kit.js', 'chars.js', 'scene.js'))
        art += '\n' + pages.read_text(encoding='utf-8')

    a, b = html.index(HELPERS), html.index(STORY)
    html = html[:a] + HELPERS + '\n' + art + '\n' + html[b:]

    # The hidden <defs> is filled at start-up with the kit's filters and gradients.
    html = re.sub(r'(<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">)<defs.*?</defs>(</svg>)',
                  r'\1<defs id="artdefs"></defs>\2', html, count=1, flags=re.S)
    if '/* paper-theatre */' not in html:
        html = html.replace('</style>', EXTRA_CSS + '\n</style>', 1)
    # The start-up line (defs, grain, and for baked books the picture loader) sits just before navigation.
    html = re.sub(r"document\.getElementById\('artdefs'\)\.innerHTML=DEFS\+\[\.\.\.REG\.values\(\)\]\.join\(''\);\nmakeGrain\(\);\n(?:rkPics\(\);\n)?\n", '', html)
    html = html.replace(NAV, (INJECT.replace('makeGrain();\n', 'makeGrain();\nrkPics();\n') if raster else INJECT) + NAV, 1)
    out.write_text(html, encoding='utf-8')
    print(out, len(html.encode()), 'bytes')


if __name__ == '__main__':
    main()
