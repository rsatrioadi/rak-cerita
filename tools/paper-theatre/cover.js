// Render a book's page-0 picture as a PNG for the shelf (convert to WebP afterwards, see README):
//   node cover.js ../../site/cerita/<id>.html /tmp/<id>.png [scale=1.2 -> 960x600]
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const [file, out, scale = '1.2'] = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 800, height: 500 }, deviceScaleFactor: +scale });
  await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(800);
  await p.evaluate(() => { const s = document.querySelector('#p0 .pic svg'); s.setAttribute('style', 'position:fixed;left:0;top:0;width:800px;height:500px;z-index:99999'); document.querySelectorAll('.hint,.bar,nav,header').forEach(e => e.style.display = 'none'); });
  await p.waitForTimeout(200);
  await p.screenshot({ path: out, clip: { x: 0, y: 0, width: 800, height: 500 }, animations: 'disabled' });
  await b.close();
})();
