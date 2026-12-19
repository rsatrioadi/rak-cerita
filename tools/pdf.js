#!/usr/bin/env node
// Turn one book from site/cerita/ into a printable PDF.
//
//   node pdf.js <id | path/to/book.html> [--out file.pdf] [--penulis "Nama"] [--no-colophon]
//   node pdf.js --all            # every book in site/cerita/, into ../pdf/
//
// The PDF uses the book's own print layout (A4 landscape, one page per sheet),
// swaps the on-screen instructions on the cover for a byline, adds a small
// colophon page at the end, and sets the PDF author to the pen name only.
// The pen name comes from penulis.json unless --penulis is given.

const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

let chromium;
try { ({ chromium } = require('playwright')); }
catch { console.error('Playwright is missing. Run: cd tools && npm install && npx playwright install chromium'); process.exit(1); }

const ROOT = path.resolve(__dirname, '..');
const BOOKS = path.join(ROOT, 'site', 'cerita');
const CONFIG = JSON.parse(fs.readFileSync(path.join(__dirname, 'penulis.json'), 'utf8'));

function parseArgs(argv) {
  const o = { books: [], colophon: true };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--out') o.out = argv[++i];
    else if (a === '--penulis') o.penulis = argv[++i];
    else if (a === '--no-colophon') o.colophon = false;
    else if (a === '--all') o.all = true;
    else if (a === '-h' || a === '--help') o.help = true;
    else o.books.push(a);
  }
  return o;
}

function resolveBook(arg) {
  if (fs.existsSync(arg)) return path.resolve(arg);
  const p = path.join(BOOKS, arg.replace(/\.html$/, '') + '.html');
  if (fs.existsSync(p)) return p;
  const have = fs.readdirSync(BOOKS).filter(f => f.endsWith('.html')).map(f => f.slice(0, -5));
  throw new Error(`No book "${arg}". Available: ${have.join(', ')}`);
}

async function render(browser, file, out, { penulis, colophon }) {
  // Viewport = printable area of A4 landscape with 12mm margins, so measurements match the PDF.
  const page = await browser.newPage({ viewport: { width: 1032, height: 703 } });
  await page.emulateMedia({ media: 'print', reducedMotion: 'reduce' });
  // Keep the book from speaking or calling home while it renders.
  await page.addInitScript(() => { try { window.speechSynthesis.speak = () => {}; } catch {} });
  await page.goto(pathToFileURL(file).href, { waitUntil: 'networkidle' });
  await page.waitForSelector('.pg');
  await page.evaluate(() => document.fonts.ready);

  const title = await page.evaluate(({ penulis, colophon, year }) => {
    const title = document.querySelector('.txt h1')?.textContent.trim() || document.title;
    // Cover: keep "Cerita untuk ... (jenjang X)." and replace the tap/swipe instructions with a byline.
    const sub = document.querySelector('#p0 .sub');
    if (sub) {
      const level = (sub.textContent.match(/^[^.]*\./) || [''])[0];
      sub.textContent = level;
      const by = document.createElement('p');
      by.className = 'sub';
      by.style.cssText = 'margin-top:14px;font-size:22px!important';
      by.style.fontWeight = '700';
      by.textContent = `Cerita dan gambar: ${penulis}`;
      sub.after(by);
    }
    // Every illustration shows its first frame, with nothing paused mid-animation.
    document.querySelectorAll('.pg').forEach(p => p.classList.remove('on'));
    document.querySelectorAll('.hint').forEach(h => h.remove());
    if (colophon) {
      const s = document.createElement('section');
      s.className = 'pg';
      s.style.cssText = 'display:flex;flex-direction:column;justify-content:center;align-items:center;min-height:170mm;text-align:center;font-size:16px;color:#444';
      s.innerHTML = '<p style="font-size:22px;font-weight:700;margin:0 0 6px"></p><p style="margin:0"></p><p style="margin:18px 0 0"></p>';
      const [a, b, c] = s.querySelectorAll('p');
      a.textContent = title;
      b.textContent = `Cerita dan gambar: ${penulis}`;
      c.textContent = `Rak Cerita · ${year}`;
      document.getElementById('book').appendChild(s);
    }
    // A page whose text runs long (e.g. the closing page with discussion questions)
    // would spill onto a second sheet: shrink its picture until it fits on one.
    const probe = document.createElement('div');
    probe.style.cssText = 'position:absolute;visibility:hidden;height:186mm;width:273mm';
    document.body.appendChild(probe);
    const maxH = probe.getBoundingClientRect().height - 4, maxW = probe.getBoundingClientRect().width;
    probe.remove();
    document.querySelectorAll('.pg').forEach(pg => {
      const pic = pg.querySelector('.pic');
      if (!pic) return;
      const over = pg.scrollHeight - maxH;
      if (over <= 0) return;
      const h = Math.max(pic.getBoundingClientRect().height - over, maxH * 0.35);
      pic.style.maxHeight = 'none';
      pic.style.height = h + 'px';
      pic.style.width = Math.min(h * 1.6, maxW) + 'px';
      pic.style.margin = '0 auto';
    });
    return title;
  }, { penulis, colophon, year: new Date().getFullYear() });

  await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true, tagged: true, outline: false });
  await page.close();
  await setMetadata(out, { title, author: penulis });
  return title;
}

// Chromium writes Title only; set Author/Creator so the file carries the pen name and nothing else.
async function setMetadata(file, { title, author }) {
  let PDFDocument;
  try { ({ PDFDocument } = require('pdf-lib')); } catch { return; }
  const doc = await PDFDocument.load(fs.readFileSync(file));
  doc.setTitle(title);
  doc.setAuthor(author);
  doc.setCreator('Rak Cerita');
  doc.setProducer('Rak Cerita');
  doc.setSubject('');
  doc.setKeywords([]);
  fs.writeFileSync(file, await doc.save());
}

(async () => {
  const o = parseArgs(process.argv.slice(2));
  if (o.help || (!o.all && !o.books.length)) {
    console.log(fs.readFileSync(__filename, 'utf8').split('\n').slice(1, 11).map(l => l.replace(/^\/\/ ?/, '')).join('\n'));
    process.exit(o.help ? 0 : 1);
  }
  const penulis = o.penulis || CONFIG.penulis;
  let jobs;
  if (o.all) {
    const dir = o.out || path.join(ROOT, 'pdf');
    fs.mkdirSync(dir, { recursive: true });
    jobs = fs.readdirSync(BOOKS).filter(f => f.endsWith('.html'))
      .map(f => ({ file: path.join(BOOKS, f), out: path.join(dir, f.replace(/\.html$/, '.pdf')) }));
  } else {
    jobs = o.books.map(b => {
      const file = resolveBook(b);
      const out = o.out && o.books.length === 1 ? o.out : path.join(ROOT, 'pdf', path.basename(file, '.html') + '.pdf');
      fs.mkdirSync(path.dirname(out), { recursive: true });
      return { file, out };
    });
  }
  const browser = await chromium.launch();
  try {
    for (const j of jobs) {
      const title = await render(browser, j.file, j.out, { penulis, colophon: o.colophon });
      console.log(`${title} -> ${path.relative(process.cwd(), j.out)}`);
    }
  } finally { await browser.close(); }
})().catch(e => { console.error(e.message || e); process.exit(1); });
