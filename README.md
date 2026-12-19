# Rak cerita

Buku cerita anak berbahasa Indonesia: interaktif di layar, dan bisa dicetak.

Interactive Indonesian picture books for children, grouped by reading level (jenjang A to E),
with small animated illustrations, read-along narration and printable pages.

**Live site:** https://rsatrioadi.github.io/rak-cerita/

## Books

| Book | Level | Strand |
|---|---|---|
| [Giliran Kiki](https://rsatrioadi.github.io/rak-cerita/cerita/giliran-kiki.html) | A (Pembaca Dini) | Adil dan tidak adil |
| [Layangan Miring](https://rsatrioadi.github.io/rak-cerita/cerita/layangan-miring.html) | B2 (Pembaca Awal) | Adil dan tidak adil |

## Repository layout

```
site/            Everything that is published to GitHub Pages
  index.html     The shelf (home screen)
  cerita/        One self-contained HTML file per book
naskah/          Manuscripts and design notes for stories
tools/           Helper scripts (cover thumbnails, empty shelf template)
.github/         GitHub Actions workflow that deploys site/ to Pages
```

Each book is a single HTML file with inline SVG art, CSS and JS, and no build step.
Fonts (Andika, Patrick Hand) load from Google Fonts.

## Run locally

```sh
cd site && python3 -m http.server 8000
# open http://localhost:8000
```

## Making changes

- Work on a branch (`git switch -c cerita/<id>` or `fix/<topic>`), commit, and open a pull request to `main`.
- Every push to `main` deploys `site/` to GitHub Pages through `.github/workflows/pages.yml`.
- To add a book, see [tools/README.md](tools/README.md).
