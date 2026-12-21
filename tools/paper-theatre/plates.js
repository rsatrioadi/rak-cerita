// Bake a paper-theatre book's pictures into small images, so the book opens fast.
//
//   node plates.js <book.html> <pages.js> [--width 1600] [--quality 80]
//
// The drawings are still made from kit.js, chars.js, scene.js and <pages.js>. This script runs them once,
// at build time, and splits every page into layers, in drawing order:
//   - still scenery: rendered (with all its paper shadows and glows) into a WebP "plate";
//   - characters (anything tappable with character lighting): rendered into their own WebP "sprite",
//     inside a group that keeps its tap label, so a tap still names them;
//   - anything that moves or that the page script changes (twinkling stars, a flickering fire, the paper
//     grain, tap reveals): kept as SVG, as before.
// Pictures go to site/gambar/<id>/ and load only when their page is near the screen.
// It writes tools/paper-theatre/build/<id>.raster.js; build.py --raster puts that into the book.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const { JSDOM } = require('jsdom');
const { Resvg } = require('@resvg/resvg-js');
const sharp = require('sharp');
const crypto = require('crypto');

const HERE = __dirname, ROOT = path.resolve(HERE, '..', '..');
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args.splice(i, 2)[1] : d; };
const WIDTH = +opt('--width', 1600), QUALITY = +opt('--quality', 80);
const [bookFile, pagesFile] = args;
if (!bookFile || !pagesFile) { console.log(fs.readFileSync(__filename, 'utf8').split('\n').slice(0, 14).join('\n')); process.exit(1); }
const id = path.basename(bookFile, '.html');
const html = fs.readFileSync(bookFile, 'utf8');

// Classes the book animates (".on .tw{...}") or that the page script toggles: their elements stay SVG.
const LIVE = new Set(['tapshow', 'rip', 'pop']);
for (const m of html.matchAll(/\.on \.([a-zA-Z][\w-]*)/g)) LIVE.add(m[1]);
for (const c of ['shd', 'nod', 'flick']) LIVE.add(c);   // added to every book by build.py
// Ambient sparkle (twinkling stars, pulsing glows) is baked still: it is decoration, not story, and each
// one would split a plate in two. Fireflies drift on top of everything, where they can't be hidden.
const BAKE = new Set(['tw', 'pulse', 'glint']), HOIST = new Set(['drift']);
for (const c of BAKE) LIVE.delete(c);

// Run the art once.
const src = ['kit.js', 'chars.js', 'scene.js'].map(f => fs.readFileSync(path.join(HERE, f), 'utf8'))
  .concat(fs.readFileSync(pagesFile, 'utf8')).join('\n') + '\n;globalThis.__out={S,DEFS,REG};';
const ctx = { Math, console, document: { querySelectorAll: () => [] } }; vm.createContext(ctx); vm.runInContext(src, ctx);
const { S, DEFS, REG } = ctx.__out;
const pagesSvg = S.map(f => f());               // run every page first, so REG holds every shared gradient
const SHARED = DEFS + [...REG.values()].join('');

const outImg = path.join(ROOT, 'site', 'gambar', id);
fs.rmSync(outImg, { recursive: true, force: true }); fs.mkdirSync(outImg, { recursive: true });
const urlOf = f => `../gambar/${id}/${f}`;

const dom = new JSDOM('<!doctype html><body></body>');
const doc = dom.window.document;
const parse = s => { const d = doc.createElement('div'); d.innerHTML = `<svg>${s}</svg>`; return d.firstChild; };

const cls = el => (el.getAttribute('class') || '').split(/\s+/).filter(Boolean);
const isHoist = el => cls(el).some(c => HOIST.has(c));
const isLive = el => cls(el).some(c => LIVE.has(c)) || (el.id && el.tagName !== 'linearGradient' && el.tagName !== 'radialGradient' && el.tagName !== 'clipPath' && el.tagName !== 'filter' && el.tagName !== 'pattern' && el.tagName !== 'mask')
  || el.tagName === 'text' || /url\(#grain\)/.test(el.getAttribute('fill') || '') || el.tagName === 'image';
const f1 = n => Math.round(n * 10) / 10;
const isSprite = el => el.hasAttribute('data-w') && /url\(#(chr|silh)/.test(el.getAttribute('filter') || '');
const hasLiveAncestor = (x, top) => { for (let p = x.parentElement; p && p !== top; p = p.parentElement) if (isLive(p)) return true; return false; };
const hasInside = (el, f) => [...el.querySelectorAll('*')].some(f);
const shallow = el => { const c = el.cloneNode(false); return c; };
const wrap = (chain, inner, stripFilter) => chain.reduceRight((acc, w) => {
  const c = w.cloneNode(false); if (stripFilter) c.removeAttribute('filter'); c.innerHTML = ''; return c.outerHTML.replace(/><\/(\w+)>$/, `>${acc}</$1>`);
}, inner);

// Duplicate attributes are fine for browsers but not for the renderer: keep the first, as browsers do.
const dedupe = x => x.replace(/<([a-zA-Z][\w:-]*)((?:\s+[\w:-]+="[^"]*")*)\s*(\/?)>/g, (m, n, a, sl) => {
  const seen = new Set(), at = [];
  a.replace(/\s+([\w:-]+)="([^"]*)"/g, (q, k, v) => { if (!seen.has(k)) { seen.add(k); at.push(` ${k}="${v}"`); } return ''; });
  return `<${n}${at.join('')}${sl}>`;
});
const svgDoc = (defs, body) => dedupe(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 800 500" width="800" height="500"><defs>${SHARED}</defs>${defs}${body}</svg>`);

const K = WIDTH / 800;
async function bake(defs, body, file, full) {
  const r = new Resvg(svgDoc(defs, body), { fitTo: { mode: 'width', value: WIDTH }, font: { loadSystemFonts: false } });
  let box = { x: 0, y: 0, w: 800, h: 500 };
  const png = r.render().asPng();
  let img = sharp(png);
  if (!full) {
    // Crop to what was actually drawn (alpha > 0), so soft glows that reach past the shapes' box are kept.
    const { data, info } = await sharp(png).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    let x0 = info.width, y0 = info.height, x1 = -1, y1 = -1;
    for (let y = 0; y < info.height; y++) {
      const row = y * info.width * 4;
      for (let x = 0; x < info.width; x++) if (data[row + x * 4 + 3] > 1) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    }
    if (x1 < 0) return null;
    const bx0 = Math.max(0, Math.floor(x0 / K) - 1), by0 = Math.max(0, Math.floor(y0 / K) - 1);
    const bx1 = Math.min(800, Math.ceil((x1 + 1) / K) + 1), by1 = Math.min(500, Math.ceil((y1 + 1) / K) + 1);
    box = { x: bx0, y: by0, w: bx1 - bx0, h: by1 - by0 };
    img = img.extract({ left: Math.round(box.x * K), top: Math.round(box.y * K), width: Math.min(info.width - Math.round(box.x * K), Math.round(box.w * K)), height: Math.min(info.height - Math.round(box.y * K), Math.round(box.h * K)) });
  }
  const buf = await img.webp({ quality: QUALITY, alphaQuality: 90, effort: 6, smartSubsample: true }).toBuffer();
  // a short content hash in the name, so a changed picture never comes stale out of a cache
  const name = file.replace(/\.webp$/, `-${crypto.createHash('sha1').update(buf).digest('hex').slice(0, 8)}.webp`);
  fs.writeFileSync(path.join(outImg, name), buf);
  const sb = full ? null : r.getBBox();
  return { box, bytes: buf.length, name, shape: sb && { x: sb.x, y: sb.y, w: sb.width, h: sb.height } };
}
const imageTag = (file, b) => `<image data-src="${urlOf(file)}" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" preserveAspectRatio="none"/>`;

async function page(i) {
  const root = parse(pagesSvg[i]);
  // Page-level <defs> (gradients made while drawing) go to both the renderer and the page.
  let defs = ''; root.querySelectorAll('defs').forEach(d => { defs += d.outerHTML; d.remove(); });
  const items = [], hoisted = []; let pending = [];
  const flush = () => { if (pending.length) { items.push({ t: 'still', body: pending.join('') }); pending = []; } };
  const ancestors = (t, top) => { const a = []; for (let p = t.parentElement; p && p !== top; p = p.parentElement) a.unshift(p); return [top, ...a]; };
  const walk = (node, chain) => {
    for (const el of [...node.children]) {
      if (isHoist(el)) { hoisted.push(wrap(chain, el.outerHTML, true)); continue; }
      if (isLive(el)) { flush(); items.push({ t: 'live', body: wrap(chain, el.outerHTML, true) }); continue; }
      if (isSprite(el) && !hasInside(el, isLive)) { flush(); items.push({ t: 'sprite', w: el.getAttribute('data-w'), body: wrap(chain, el.outerHTML) }); continue; }
      if (isSprite(el)) {
        // A character with a moving part inside (a beating heart): bake the character whole without it, so its
        // filter sees one shape, and put the moving part on top. Draw such parts last in the character.
        const copy = el.cloneNode(true); copy.querySelectorAll('*').forEach(x => { if (isLive(x) && !hasLiveAncestor(x, copy)) x.remove(); });
        flush(); items.push({ t: 'sprite', w: el.getAttribute('data-w'), body: wrap(chain, copy.outerHTML) });
        for (const x of [...el.querySelectorAll('*')].filter(x => isLive(x) && !hasLiveAncestor(x, el))) items.push({ t: 'live', body: wrap(chain.concat(ancestors(x, el)), x.outerHTML, true) });
        continue;
      }
      if (el.hasAttribute('filter') && hasInside(el, isLive) && !hasInside(el, x => isSprite(x) || isHoist(x))) {
        // A filtered layer (paper shadow) with text or a moving part inside: bake the layer whole without
        // those parts, so it casts one shadow as in the browser, and put the parts on top.
        const copy = el.cloneNode(true); copy.querySelectorAll('*').forEach(x => { if (isLive(x) && !hasLiveAncestor(x, copy)) x.remove(); });
        still(copy, chain);
        flush();
        for (const x of [...el.querySelectorAll('*')].filter(x => isLive(x) && !hasLiveAncestor(x, el))) items.push({ t: 'live', body: wrap(chain.concat(ancestors(x, el)), x.outerHTML, true) });
        continue;
      }
      if (hasInside(el, x => isLive(x) || isSprite(x) || isHoist(x))) { walk(el, chain.concat(el)); continue; }
      still(el, chain);
    }
  };
  const still = (el, chain) => {
      pending.push(wrap(chain, el.outerHTML));
      // a still thing with a tap label gets an invisible box on top, so a tap still names it
      for (const t of [el, ...el.querySelectorAll('[data-w]')].filter(x => x.hasAttribute('data-w'))) {
        const r = new Resvg(svgDoc(defs, wrap(chain.concat(t === el ? [] : ancestors(t, el)), t.outerHTML)), { fitTo: { mode: 'width', value: 200 } });
        const b = r.getBBox(); if (!b || b.width * b.height > 800 * 500 * .6) continue;   // skip big scenery
        items.push({ t: 'hit', body: `<rect data-w="${t.getAttribute('data-w')}" x="${f1(b.x)}" y="${f1(b.y)}" width="${f1(b.width)}" height="${f1(b.height)}" fill="#000" opacity="0"/>` });
      }
  };
  walk(root, []);
  flush();
  // Hit shapes were pushed before the plate they belong to was flushed: move each after its plate.
  const ordered = []; const hits = [];
  for (const it of items) { if (it.t === 'hit') hits.push(it); else { ordered.push(it); if (it.t === 'still') { ordered.push(...hits); hits.length = 0; } } }
  ordered.push(...hits);

  let out = defs, n = 0, bytes = 0, first = true;
  for (const it of ordered) {
    if (it.t === 'still' || it.t === 'sprite') {
      const file = `p${i}-${n++}.webp`;
      const r = await bake(defs, it.body, file, first && it.t === 'still');
      first = false;
      if (!r) { n--; continue; }
      bytes += r.bytes;
      out += it.t === 'sprite' ? `<g data-w="${it.w}">${imageTag(r.name, r.box).replace('<image ', '<image pointer-events="none" ')}${r.shape ? `<rect x="${f1(r.shape.x)}" y="${f1(r.shape.y)}" width="${f1(r.shape.w)}" height="${f1(r.shape.h)}" fill="#000" opacity="0"/>` : ''}</g>` : imageTag(r.name, r.box);
    } else out += it.body;
  }
  if (hoisted.length) { const k = out.lastIndexOf('<image '), e = k < 0 ? out.length : out.indexOf('>', k) + 1; out = out.slice(0, e) + hoisted.join('') + out.slice(e); }
  return { out, n, bytes };
}

(async () => {
  const res = [];
  for (let i = 0; i < pagesSvg.length; i++) {
    const r = await page(i); res.push(r.out);
    console.log(`p${i}: ${r.n} pictures, ${(r.bytes / 1024).toFixed(0)} KB; SVG left ${(r.out.length / 1024).toFixed(1)} KB (was ${(pagesSvg[i].length / 1024).toFixed(1)} KB)`);
  }
  const js = `/* ---------- pictures, baked by plates.js from ${path.basename(pagesFile)}: do not edit, rebuild ---------- */
const REG=new Map(${JSON.stringify([...REG.entries()])});
const S=${JSON.stringify(res)}.map(s=>()=>s);
/* Pictures load when their page comes near the screen; the rest follow quietly, for reading offline. */
function rkPics(){
 const book=document.getElementById('book');if(!book)return;
 const load=pg=>pg.querySelectorAll('image[data-src]').forEach(im=>{const u=im.getAttribute('data-src');im.removeAttribute('data-src');im.setAttribute('href',u);im.setAttributeNS('http://www.w3.org/1999/xlink','href',u)});
 const all=()=>book.querySelectorAll('.pg').forEach(load);
 window.rkLoadAll=all;addEventListener('beforeprint',all);
 if(!('IntersectionObserver' in window))return all();
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){load(e.target);io.unobserve(e.target)}}),{root:book,rootMargin:'0px 100% 0px 100%'});
 book.querySelectorAll('.pg').forEach(p=>io.observe(p));
 addEventListener('load',()=>setTimeout(()=>{const rest=[...book.querySelectorAll('image[data-src]')].map(i=>i.getAttribute('data-src'));
  (function next(){const u=rest.shift();if(u)fetch(u).then(next,next)})()},4000));
}
`;
  const outJs = path.join(HERE, 'build', `${id}.raster.js`);
  fs.mkdirSync(path.dirname(outJs), { recursive: true }); fs.writeFileSync(outJs, js);
  const total = fs.readdirSync(outImg).reduce((a, f) => a + fs.statSync(path.join(outImg, f)).size, 0);
  console.log(`${id}: ${fs.readdirSync(outImg).length} pictures, ${(total / 1024).toFixed(0)} KB in site/gambar/${id}/; ${path.relative(process.cwd(), outJs)} ${(js.length / 1024).toFixed(0)} KB`);
})().catch(e => { console.error(e); process.exit(1); });
