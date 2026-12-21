#!/usr/bin/env python3
"""Put paper-theatre art into a book page.

usage: python3 build.py <book.html> <pages.js> [out.html]     (out defaults to the book itself)

The book keeps its text, narration and taps. The code between the markers
  /* ---------- drawing helpers ---------- */   and   /* ---------- story ---------- */
is replaced by kit.js + chars.js + scene.js + <pages.js> (which must define the array S of page
drawings). Running it again on a book that was built before just swaps the art.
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
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    book, pages = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
    out = pathlib.Path(sys.argv[3]) if len(sys.argv) > 3 else book
    html = book.read_text(encoding='utf-8')
    art = '\n'.join((HERE / f).read_text(encoding='utf-8') for f in ('kit.js', 'chars.js', 'scene.js'))
    art += '\n' + pages.read_text(encoding='utf-8')

    a, b = html.index(HELPERS), html.index(STORY)
    html = html[:a] + HELPERS + '\n' + art + '\n' + html[b:]

    # The hidden <defs> is filled at start-up with the kit's filters and gradients.
    html = re.sub(r'(<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">)<defs.*?</defs>(</svg>)',
                  r'\1<defs id="artdefs"></defs>\2', html, count=1, flags=re.S)
    if '/* paper-theatre */' not in html:
        html = html.replace('</style>', EXTRA_CSS + '\n</style>', 1)
    if INJECT.strip() not in html:
        html = html.replace(NAV, INJECT + NAV, 1)
    out.write_text(html, encoding='utf-8')
    print(out, len(html.encode()), 'bytes')


if __name__ == '__main__':
    main()
