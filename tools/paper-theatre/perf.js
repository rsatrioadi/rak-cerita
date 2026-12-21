// Frame times while a page animates, with the CPU slowed down (default 4x), to catch pages that would
// stutter on an older iPad. A page should stay at ~16.7 ms (60 fps).
//   node perf.js ../../site/cerita/<id>.html [cpu-slowdown]        PAGES=0,3,9 node perf.js ...
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const [file, throttle = '4'] = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1180, height: 820 }, deviceScaleFactor: 2 });
  const cdp = await p.context().newCDPSession(p);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: +throttle });
  await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1500);
  const out = [];
  for (const i of (process.env.PAGES||"0,4,9,12,13").split(",").map(Number)) {
    await p.evaluate(i => document.getElementById('p' + i).scrollIntoView({ inline: 'start', block: 'nearest' }), i);
    await p.waitForTimeout(800);
    const r = await p.evaluate(() => new Promise(res => { const t = []; let last = performance.now(); const end = last + 2500;
      const f = now => { t.push(now - last); last = now; if (now < end) requestAnimationFrame(f); else { t.sort((a, b) => a - b); res({ n: t.length, med: t[t.length >> 1].toFixed(1), p90: t[Math.floor(t.length * .9)].toFixed(1) }); } };
      requestAnimationFrame(f); }));
    out.push(`p${i}: frames ${r.n} med ${r.med}ms p90 ${r.p90}ms`);
  }
  console.log(path.basename(file), 'throttle', throttle, '\n ' + out.join('\n '));
  await b.close();
})();
