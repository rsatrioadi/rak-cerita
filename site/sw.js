/* Rak cerita service worker: makes the app installable and readable offline.
   When you add a book, add its page to PAGES and bump VERSION. */
const VERSION = 'v17';
const CACHE = 'rak-cerita-' + VERSION;
const FONTS = 'rak-cerita-fonts';
const PAGES = [
  './',
  'cerita/giliran-kiki.html',
  'cerita/layangan-miring.html',
  'cerita/biru-langit.html',
  'cerita/batu-bersinar.html',
  'cerita/ke-mana-bulan-pergi.html',
  'cerita/gajah-petak-umpet.html',
  'cerita/topi-ungu-nenek.html',
  'cerita/hujan-kerupuk.html',
  'cerita/es-lilin-belum-beku.html'
];
const ASSETS = [
  'manifest.webmanifest',
  'icons/icon.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/apple-touch-icon.png',
  'apple-touch-icon.png',
  'sampul/ke-mana-bulan-pergi.webp',
  'sampul/batu-bersinar.webp',
  'sampul/biru-langit.webp',
  'sampul/giliran-kiki.webp',
  'sampul/gajah-petak-umpet.webp',
  'sampul/topi-ungu-nenek.webp',
  'sampul/hujan-kerupuk.webp',
  'sampul/layangan-miring.webp',
  'sampul/es-lilin-belum-beku.webp'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PAGES.concat(ASSETS))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(k => k.startsWith('rak-cerita-') && k !== CACHE && k !== FONTS).map(k => caches.delete(k))
  )).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Google Fonts: serve from cache, refresh in the background.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(FONTS).then(c => c.match(req).then(hit => {
      const net = fetch(req).then(res => { if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    })));
    return;
  }
  if (url.origin !== location.origin) return;

  // Pages: network first so new books and fixes show up, cache when offline.
  if (req.mode === 'navigate' || req.destination === 'document') {
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, {ignoreSearch: true}).then(hit => hit || caches.match('./'))));
    return;
  }

  // Everything else (icons, manifest): cache first.
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
