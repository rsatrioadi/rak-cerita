#!/usr/bin/env node
// Turn a book from site/cerita/ into print-ready PDFs: the inside pages and a separate cover.
//
//   node pdf.js <id | path/to/book.html> [options]
//   node pdf.js --all [options]          # every book in site/cerita/
//
// Options:
//   --trim a4|a5|10x8|8x8|8.5x8.5|<W>x<H>mm   trim size, landscape or square (default a4 = 297x210 mm)
//   --bleed <mm>        bleed past the trim on every side (default 3; 0 = print-at-home file)
//   --spine <mm>        spine width for the cover (default 0, saddle stitch; ask the printer)
//   --marks             add crop marks in a 10 mm slug (local print shops; KDP/IngramSpark want none)
//   --pad 4|2|1         round the inside page count up to a multiple of this (default 4)
//   --no-cover          skip the cover file
//   --out <dir>         output folder (default ../pdf)
//   --penulis "Nama"    credit line (default from penulis.json)
//
// Writes <id>.pdf (inside pages) and <id>-sampul.pdf (back | spine | front, one sheet).
// Each page carries TrimBox and BleedBox; fonts are embedded; the art stays vector.

const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

let chromium, PDFDocument, rgb;
try { ({ chromium } = require('playwright')); ({ PDFDocument, rgb } = require('pdf-lib')); }
catch { console.error('Missing packages. Run: cd tools && npm install && npx playwright install chromium'); process.exit(1); }

const ROOT = path.resolve(__dirname, '..');
const BOOKS = path.join(ROOT, 'site', 'cerita');
const CONFIG = JSON.parse(fs.readFileSync(path.join(__dirname, 'penulis.json'), 'utf8'));
const MM = 72 / 25.4; // PDF points per millimetre

const TRIMS = { a4: [297, 210], a5: [210, 148], '10x8': [254, 203.2], '8x8': [203.2, 203.2], '8.5x8.5': [215.9, 215.9] };

function parseArgs(argv) {
  const o = { books: [], trim: 'a4', bleed: 3, spine: 0, marks: false, pad: 4, cover: true };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--out') o.out = argv[++i];
    else if (a === '--penulis') o.penulis = argv[++i];
    else if (a === '--trim') o.trim = argv[++i];
    else if (a === '--bleed') o.bleed = +argv[++i];
    else if (a === '--spine') o.spine = +argv[++i];
    else if (a === '--pad') o.pad = +argv[++i];
    else if (a === '--marks') o.marks = true;
    else if (a === '--cmyk') throw new Error('--cmyk was dropped: a plain Ghostscript conversion flattens the see-through layers and shifts colours. Send RGB and let the printer convert with their own profile.');
    else if (a === '--no-cover') o.cover = false;
    else if (a === '--no-colophon') {} // old flag; the imprint page is now part of the book
    else if (a === '--all') o.all = true;
    else if (a === '-h' || a === '--help') o.help = true;
    else if (a.startsWith('--')) throw new Error(`Unknown option ${a}`);
    else o.books.push(a);
  }
  const t = TRIMS[o.trim.toLowerCase()] || (o.trim.match(/^(\d+(?:\.\d+)?)x(\d+(?:\.\d+)?)(mm)?$/) || []).slice(1, 3).map(Number);
  if (!t || t.length !== 2 || !t[0]) throw new Error(`Unknown trim "${o.trim}". Use ${Object.keys(TRIMS).join(', ')} or WxHmm.`);
  if (t[1] > t[0]) throw new Error('Portrait trims are not supported: the books are landscape or square.');
  o.W = t[0]; o.H = t[1];
  for (const k of ['bleed', 'spine', 'pad']) if (!(o[k] >= 0)) throw new Error(`--${k} needs a number`);
  o.pad = Math.max(1, Math.round(o.pad));
  return o;
}

function resolveBook(arg) {
  if (fs.existsSync(arg)) return path.resolve(arg);
  const p = path.join(BOOKS, arg.replace(/\.html$/, '') + '.html');
  if (fs.existsSync(p)) return p;
  const have = fs.readdirSync(BOOKS).filter(f => f.endsWith('.html')).map(f => f.slice(0, -5));
  throw new Error(`No book "${arg}". Available: ${have.join(', ')}`);
}

// Blurb, level and theme from the shelf's BOOKS list, for the back cover and imprint page.
function shelfInfo(id) {
  try {
    const src = fs.readFileSync(path.join(ROOT, 'site', 'index.html'), 'utf8');
    const m = src.match(new RegExp(`\\{id:'${id}'[^}]*\\}`));
    if (!m) return {};
    const get = k => (m[0].match(new RegExp(`${k}:'((?:[^'\\\\]|\\\\.)*)'`)) || [])[1]?.replace(/\\'/g, "'");
    return { blurb: get('blurb'), level: get('level'), strand: get('strand') };
  } catch { return {}; }
}

// ---------------------------------------------------------------------------
// In the page: rebuild the book as fixed-size print pages and fit each one.
// Runs inside Chromium, so it must not use anything from this file's scope.
function buildPrintBook(cfg) {
  const { W, H, b, safe, penulis, year, shelf, pad, mode, spine } = cfg;
  const px = mm => mm * 96 / 25.4;
  const root = document.documentElement;
  const acc = (getComputedStyle(root).getPropertyValue('--acc') || '#e63946').trim();

  // Readable text colour on the accent (WCAG relative luminance; the cover title is large text).
  const lum = hex => {
    const c = hex.replace('#', '');
    const v = (c.length === 3 ? c.split('').map(x => x + x) : c.match(/../g)).map(h => parseInt(h, 16) / 255)
      .map(x => x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
    return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
  };
  const onAcc = (1.05 / (lum(acc) + 0.05)) >= 3 ? '#fff' : '#1d1d1b'; // 3:1 is enough for large bold type

  // Pull the story out of the screen layout.
  const pages = [...document.querySelectorAll('.pg')];
  pages.forEach(p => p.classList.remove('on'));
  const svgOf = pg => {
    const s = pg.querySelector('.pic svg');
    if (!s) return '';
    const c = s.cloneNode(true);
    c.removeAttribute('style'); c.removeAttribute('width'); c.removeAttribute('height');
    c.setAttribute('preserveAspectRatio', 'xMidYMid slice');
    return c.outerHTML;
  };
  const cover = pages[0], end = pages[pages.length - 1];
  const title = cover.querySelector('h1')?.textContent.trim() || document.title;
  const levelLine = ((cover.querySelector('.sub')?.textContent || '').match(/^[^.]*/) || [''])[0].trim();
  const level = shelf.level || (levelLine.match(/jenjang\s+(\w+)/i) || [])[1] || 'B1';
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // Body type by reading level, scaled a little with the page (fonts.com: 14-24 pt for beginning readers).
  const scale = Math.min(1.1, Math.max(0.75, H / 203.2));
  const basePt = { A: 28, B1: 24, B2: 20, C: 16 }[level] || 19;
  const fs0 = basePt * scale, fsMin = Math.max(14, basePt * scale * 0.82);

  const PW = W + 2 * b, PH = H + 2 * b;
  const css = `
  @page{size:${PW}mm ${PH}mm;margin:0}
  html,body{margin:0!important;padding:0!important;background:#fff!important;height:auto!important;overflow:visible!important;display:block!important}
  body>*:not(#rk){display:none!important}
  #rk{display:block!important}
  #rk *{animation:none!important;transition:none!important}
  .rk{position:relative;width:${PW}mm;height:${PH}mm;overflow:hidden;break-after:page;page-break-after:always;background:#fff;color:#1d1d1b;
      font-family:Andika,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
  .rk:last-child{break-after:auto;page-break-after:auto}
  .rk-pic{position:absolute;left:0;top:0;width:100%;overflow:hidden;background:#cfe9f7}
  .rk-pic svg{display:block;width:100%;height:100%}
  .rk-pic.inset{border-radius:4mm}
  .rk-txt{position:absolute;left:${b + safe}mm;right:${b + safe}mm;bottom:${b + safe}mm;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;overflow:hidden}
  .rk-txt p{margin:0;max-width:34em;line-height:1.35;text-wrap:balance;hyphens:manual;overflow-wrap:normal}
  .rk-txt .w{background:none!important;color:inherit!important}
  .rk-txt h1{margin:0;font-size:2.1em;line-height:1.05;color:${acc};text-wrap:balance}
  .rk-txt .lv{font-size:.55em;margin-top:.5em;color:#5a5048}
  .rk-txt .by{font-size:.6em;margin-top:.3em;font-weight:700}
  .rk-txt .tamat{font-size:1.4em;font-weight:700;margin-bottom:.15em}
  .rk-txt h2{font-size:.66em;margin:.4em 0 .2em;align-self:stretch;text-align:left;max-width:none}
  .rk-txt ul{font-size:.6em;margin:0;padding-left:1.2em;text-align:left;align-self:stretch;line-height:1.35}
  .rk-imp{position:absolute;left:${b + safe}mm;right:${b + safe}mm;bottom:${b + safe}mm;font-size:9.5pt;line-height:1.5;color:#3d3530}
  .rk-imp p{margin:0}
  .rk-imp .t{font-size:13pt;font-weight:700;margin-bottom:2mm}
  `;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);
  document.querySelectorAll('link[rel=stylesheet][media=print]').forEach(l => l.remove());

  const book = document.createElement('div');
  book.id = 'rk';
  // Keep the hidden <svg><defs> (gradients etc.) that the illustrations point to.
  // Moved, not copied: a gradient id that also lives in a hidden copy would not paint.
  document.querySelectorAll('body>svg').forEach(s => book.appendChild(s));

  const sec = (kind, inner) => {
    const s = document.createElement('section');
    s.className = 'rk'; s.dataset.kind = kind; s.innerHTML = inner;
    book.appendChild(s); return s;
  };

  if (mode === 'cover') {
    // One sheet: back | spine | front, bleed all round.
    const CW = 2 * W + spine + 2 * b;
    style.textContent += `.rk{width:${CW}mm} @page{size:${CW}mm ${PH}mm;margin:0}`;
    const blurb = shelf.blurb || '';
    const fx = b + W + spine; // front panel's left edge (spine fold)
    const frontPicH = (W + b) * 0.625;
    const s = sec('cover', `
      <div style="position:absolute;inset:0 auto 0 0;width:${b + W}mm;background:color-mix(in srgb, ${acc} 14%, #fff)"></div>
      <div style="position:absolute;top:0;bottom:0;left:${b + W}mm;width:${spine}mm;background:${acc}"></div>
      <div style="position:absolute;top:0;bottom:0;left:${fx}mm;right:0;background:${acc}"></div>
      <div class="rk-pic" data-front style="left:${fx}mm;width:${W + b}mm;height:${frontPicH}mm">${svgOf(cover)}</div>
      <div class="rk-txt" data-fit="front" style="left:${fx + safe}mm;right:${b + safe}mm;top:${frontPicH + 3}mm;color:${onAcc};font-size:${fs0}pt">
        <h1 style="color:${onAcc};font-size:2.6em">${esc(title)}</h1>
        <p class="by" style="font-size:.85em;margin-top:.2em">${esc(penulis)}</p>
      </div>
      <div class="rk-txt" data-fit="back" style="left:${b + safe}mm;right:auto;width:${W - 2 * safe}mm;top:${b + safe}mm;bottom:${b + safe}mm;font-size:${Math.max(14, fs0 * 0.62)}pt;justify-content:space-between">
        <p style="font-weight:700;color:${acc};font-size:.8em;letter-spacing:.08em">RAK CERITA</p>
        <div class="rk-pic inset" style="position:relative;width:70%;aspect-ratio:8/5;height:auto;margin:4mm auto">${svgOf(end)}</div>
        <p style="font-size:1.15em;line-height:1.4">${esc(blurb)}</p>
        <p style="font-size:.75em;margin-top:3mm;color:#5a5048">${esc(levelLine || ('Jenjang ' + level))}</p>
        <p style="font-size:.75em;font-weight:700">Cerita dan gambar: ${esc(penulis)}</p>
      </div>
      ${spine >= 6 ? `<div style="position:absolute;top:${b}mm;height:${H}mm;left:${b + W}mm;width:${spine}mm;display:flex;align-items:center;justify-content:center">
        <div style="transform:rotate(90deg);white-space:nowrap;color:${onAcc};font-weight:700;font-size:${Math.min(spine * 0.5, 7) * 2.83}pt">${esc(title)} · ${esc(penulis)}</div></div>` : ''}
    `);
    s.style.width = CW + 'mm';
  } else {
    // Page 1: title page.
    sec('title', `<div class="rk-pic">${svgOf(cover)}</div>
      <div class="rk-txt" style="font-size:${fs0}pt"><h1>${esc(title)}</h1>
      ${levelLine ? `<p class="lv">${esc(levelLine)}.</p>` : ''}<p class="by">Cerita dan gambar: ${esc(penulis)}</p></div>`);
    // Page 2: imprint (back of the title page).
    sec('imprint', `<div class="rk-imp">
      <p class="t">${esc(title)}</p>
      <p>Cerita dan gambar: ${esc(penulis)}</p>
      ${levelLine ? `<p>${esc(levelLine)}.</p>` : ''}
      ${shelf.strand ? `<p>Tema: ${esc(shelf.strand)}</p>` : ''}
      <p style="margin-top:3mm">© ${year} ${esc(penulis)}. Seri Rak Cerita.</p>
      <p>Buku ini juga bisa dibaca di layar, dengan gambar bergerak dan suara.</p></div>`);
    // Story pages.
    pages.slice(1).forEach(pg => {
      const isEnd = pg === end;
      const t = pg.querySelector('.txt').cloneNode(true);
      t.querySelectorAll('button,.hint,.start').forEach(x => x.remove());
      t.querySelectorAll('[style]').forEach(x => x.removeAttribute('style'));
      if (isEnd) { const first = t.querySelector('p'); if (first) first.className = 'tamat'; }
      sec(isEnd ? 'end' : 'story', `<div class="rk-pic">${svgOf(pg)}</div><div class="rk-txt" style="font-size:${fs0}pt">${t.innerHTML}</div>`);
    });
    // Blank pages so the count suits the binding; the last page stays blank.
    let n = book.querySelectorAll('.rk').length;
    while (n % pad) { sec('blank', ''); n++; }
  }

  // Drop the screen book entirely, so every id in the print copy is unique.
  [...document.body.children].forEach(el => { if (el.tagName !== 'SCRIPT') el.remove(); });
  document.body.appendChild(book);

  // Fit: full-bleed picture first (cropping at most 12% of its height), then a smaller inset
  // picture, then smaller type. Returns problems it could not solve.
  const problems = [];
  const boxW = PW;                       // the picture spans the page incl. bleed
  const phFull = boxW * 0.625, phMin = boxW * 0.55;
  const minBand = H * 0.18;              // always leave room for text below the picture
  const fits = el => el.scrollHeight <= el.clientHeight + 1 && el.scrollWidth <= el.clientWidth + 1;
  book.querySelectorAll('.rk').forEach((pg, idx) => {
    const kind = pg.dataset.kind;
    if (kind === 'cover') {
      const fp = pg.querySelector('[data-front]'), ft = pg.querySelector('[data-fit=front]');
      const full = parseFloat(fp.style.height);
      for (let h = full; h >= full * 0.8; h -= 1) {
        fp.style.height = h + 'mm'; ft.style.top = (h + 3) + 'mm';
        if (fits(ft) && (PH - h) >= H * 0.24) break;
      }
      pg.querySelectorAll('.rk-txt').forEach(t => {
        let f = parseFloat(t.style.fontSize);
        while (!fits(t) && f > 12) { f -= 0.5; t.style.fontSize = f + 'pt'; }
        if (!fits(t)) problems.push(`cover ${t.dataset.fit}: text does not fit`);
      });
      return;
    }
    const pic = pg.querySelector(':scope>.rk-pic'), txt = pg.querySelector(':scope>.rk-txt');
    if (!pic || !txt) return;
    const gap = 4;
    const setBleed = h => {
      pic.className = 'rk-pic'; pic.style.cssText = `height:${h}mm`;
      txt.style.top = (h + gap) + 'mm';
    };
    const setInset = h => {
      const w = Math.min(h * 1.6, W - 2 * safe);
      h = w / 1.6;
      pic.className = 'rk-pic inset';
      pic.style.cssText = `top:${b + safe}mm;left:${(PW - w) / 2}mm;width:${w}mm;height:${h}mm`;
      txt.style.top = (b + safe + h + gap) + 'mm';
    };
    const start = Math.min(phFull, PH - minBand);
    let done = false;
    // The title page always gets a framed picture, like a printed title page; story pages bleed.
    if (kind !== 'title') for (let h = start; h >= phMin - 0.01 && !done; h -= 1) { setBleed(h); done = fits(txt); }
    // Slightly smaller type at the smallest full-bleed crop, before giving up the bleed.
    const f0 = parseFloat(txt.style.fontSize);
    if (kind !== 'title') for (let f = f0 - 0.5; !done && f >= fsMin - 0.01; f -= 0.5) { txt.style.fontSize = f + 'pt'; done = fits(txt); }
    if (!done) {
      txt.style.fontSize = f0 + 'pt';
      for (let h = (PH - 2 * (b + safe)) * 0.6; h >= H * 0.3 && !done; h -= 1) { setInset(h); done = fits(txt); }
      for (let f = f0 - 0.5; !done && f >= fsMin - 0.01; f -= 0.5) { txt.style.fontSize = f + 'pt'; done = fits(txt); }
    }
    if (!done) problems.push(`page ${idx + 1}: text does not fit`);
  });

  // Report where every text sits, for the safe-area check.
  const pr = el => el.getBoundingClientRect();
  const report = [...book.querySelectorAll('.rk')].map((pg, i) => {
    const r0 = pr(pg);
    const ink = [...pg.querySelectorAll('.rk-txt,.rk-imp')].flatMap(t => [...t.querySelectorAll('p,h1,h2,li')]).map(e => {
      const r = pr(e); return { l: r.left - r0.left, t: r.top - r0.top, r: r.right - r0.left, btm: r.bottom - r0.top };
    });
    const txt = pg.querySelector('.rk-txt');
    return { i: i + 1, kind: pg.dataset.kind, fontPt: txt ? parseFloat(txt.style.fontSize) : null,
      pic: pg.querySelector(':scope>.rk-pic')?.className || null,
      picH: parseFloat(pg.querySelector(':scope>.rk-pic')?.style.height) || null,
      ink, w: r0.width, h: r0.height };
  });
  return { title, level, levelLine, problems, report, pxPerMm: px(1) };
}

// ---------------------------------------------------------------------------

async function renderPdf(browser, file, out, cfg) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
  await page.emulateMedia({ media: 'print', reducedMotion: 'reduce' });
  await page.addInitScript(() => { try { window.speechSynthesis.speak = () => {}; } catch {} });
  await page.goto(pathToFileURL(file).href, { waitUntil: 'networkidle' });
  await page.waitForSelector('.pg');
  // Books with baked pictures load them page by page; load them all before printing.
  if (await page.evaluate(() => { if (window.rkLoadAll) { window.rkLoadAll(); return true; } return false; })) await page.waitForLoadState('networkidle');
  await page.evaluate(() => document.fonts.ready);
  const fonts = await page.evaluate(() => [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family));
  if (!fonts.some(f => /Andika/.test(f))) throw new Error('The Andika font did not load (no internet?). Refusing to make a PDF with a fallback font.');
  const res = await page.evaluate(buildPrintBook, cfg);
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true, tagged: true, outline: false });
  await page.close();
  return res;
}

// Page boxes, optional crop marks, and metadata with the pen name only.
async function finish(file, { title, author, b, marks, spineAt }) {
  const src = await PDFDocument.load(fs.readFileSync(file));
  let doc = src;
  const slug = marks ? 10 * MM : 0;
  if (marks) {
    doc = await PDFDocument.create();
    const embedded = await doc.embedPages(src.getPages());
    for (const e of embedded) {
      const W = e.width + 2 * slug, H = e.height + 2 * slug;
      const p = doc.addPage([W, H]);
      p.drawPage(e, { x: slug, y: slug });
      const bb = b * MM, len = 5 * MM, off = Math.max(bb, 3 * MM), k = rgb(0, 0, 0), th = 0.25;
      const x0 = slug + bb, y0 = slug + bb, x1 = W - slug - bb, y1 = H - slug - bb;
      for (const x of [x0, x1]) for (const [ya, yb] of [[y0 - off - len, y0 - off], [y1 + off, y1 + off + len]])
        p.drawLine({ start: { x, y: ya }, end: { x, y: yb }, thickness: th, color: k });
      for (const y of [y0, y1]) for (const [xa, xb] of [[x0 - off - len, x0 - off], [x1 + off, x1 + off + len]])
        p.drawLine({ start: { x: xa, y }, end: { x: xb, y }, thickness: th, color: k });
      // Fold marks at the spine edges of a cover.
      for (const sx of spineAt || []) {
        const x = slug + sx * MM;
        p.drawLine({ start: { x, y: y0 - off - len }, end: { x, y: y0 - off }, thickness: th, color: k });
        p.drawLine({ start: { x, y: y1 + off }, end: { x, y: y1 + off + len }, thickness: th, color: k });
      }
    }
  }
  for (const p of doc.getPages()) {
    const { width, height } = p.getSize();
    const bb = b * MM;
    p.setMediaBox(0, 0, width, height);
    p.setBleedBox(slug, slug, width - 2 * slug, height - 2 * slug);
    p.setTrimBox(slug + bb, slug + bb, width - 2 * slug - 2 * bb, height - 2 * slug - 2 * bb);
    p.setCropBox(0, 0, width, height);
    p.setArtBox(slug + bb, slug + bb, width - 2 * slug - 2 * bb, height - 2 * slug - 2 * bb);
  }
  doc.setTitle(title);
  doc.setAuthor(author);
  doc.setCreator('Rak Cerita');
  doc.setProducer('Rak Cerita');
  doc.setSubject('');
  doc.setKeywords([]);
  doc.setLanguage('id-ID');
  fs.writeFileSync(file, await doc.save());
}

async function makeBook(browser, file, dir, o, penulis) {
  const id = path.basename(file, '.html');
  const shelf = shelfInfo(id);
  const base = { W: o.W, H: o.H, b: o.bleed, safe: 13, penulis, year: new Date().getFullYear(), shelf, pad: o.pad, spine: o.spine };
  const results = [];
  const jobs = [{ mode: 'inside', out: path.join(dir, id + '.pdf') }];
  if (o.cover) jobs.push({ mode: 'cover', out: path.join(dir, id + '-sampul.pdf') });
  for (const j of jobs) {
    const res = await renderPdf(browser, file, j.out, { ...base, mode: j.mode });
    if (res.problems.length) throw new Error(`${id} (${j.mode}): ${res.problems.join('; ')}`);
    const spineAt = j.mode === 'cover' ? [o.bleed + o.W, o.bleed + o.W + o.spine] : null;
    await finish(j.out, { title: res.title, author: penulis, b: o.bleed, marks: o.marks, spineAt });
    results.push({ ...j, ...res });
  }
  return results;
}

if (require.main === module) (async () => {
  const o = parseArgs(process.argv.slice(2));
  if (o.help || (!o.all && !o.books.length)) {
    console.log(fs.readFileSync(__filename, 'utf8').split('\n').slice(1, 20).map(l => l.replace(/^\/\/ ?/, '')).join('\n'));
    process.exit(o.help ? 0 : 1);
  }
  const penulis = o.penulis || CONFIG.penulis;
  const dir = path.resolve(o.out || path.join(ROOT, 'pdf'));
  fs.mkdirSync(dir, { recursive: true });
  const files = o.all
    ? fs.readdirSync(BOOKS).filter(f => f.endsWith('.html')).sort().map(f => path.join(BOOKS, f))
    : o.books.map(resolveBook);
  const browser = await chromium.launch();
  try {
    for (const f of files) {
      for (const r of await makeBook(browser, f, dir, o, penulis)) {
        const n = r.mode === 'inside' ? `${r.report.length} pages` : 'cover';
        console.log(`${r.title} (${n}) -> ${path.relative(process.cwd(), r.out)}`);
      }
    }
  } finally { await browser.close(); }
})().catch(e => { console.error(e.message || e); process.exit(1); });

module.exports = { parseArgs, makeBook, TRIMS };
