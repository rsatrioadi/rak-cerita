# Rak cerita

Buku cerita anak berbahasa Indonesia: interaktif di layar, dan bisa dicetak.

Interactive Indonesian picture books for children, grouped by reading level (jenjang A to E),
with small animated illustrations, read-along narration and printable pages.

**Live site:** https://satrio.rukmono.id/rak-cerita/

## Books

| Book | Level | Strand |
|---|---|---|
| [Giliran Kiki](https://satrio.rukmono.id/rak-cerita/cerita/giliran-kiki.html) | A (Pembaca Dini) | Adil dan tidak adil |
| [Biru Langit](https://satrio.rukmono.id/rak-cerita/cerita/biru-langit.html) | B1 (Pembaca Awal) | Jujur |
| [Batu Bersinar](https://satrio.rukmono.id/rak-cerita/cerita/batu-bersinar.html) | A (Pembaca Dini) | Jujur |
| [Layangan Miring](https://satrio.rukmono.id/rak-cerita/cerita/layangan-miring.html) | B2 (Pembaca Awal) | Adil dan tidak adil |
| [Ke Mana Bulan Pergi?](https://satrio.rukmono.id/rak-cerita/cerita/ke-mana-bulan-pergi.html) | B2 (Pembaca Awal) | Rasa ingin tahu |
| [Es Lilin Belum Beku](https://satrio.rukmono.id/rak-cerita/cerita/es-lilin-belum-beku.html) | B2 (Pembaca Awal) | Sabar |

## Repository layout

```
site/            Everything that is published to GitHub Pages
  index.html     The shelf (home screen)
  cerita/        One self-contained HTML file per book
naskah/          Manuscripts and design notes for stories
tools/           Helper scripts (cover thumbnails, PDF export, empty shelf template)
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
- To make a printable PDF of a book: `cd tools && npm install && node pdf.js <id>` (details in [tools/README.md](tools/README.md)).
