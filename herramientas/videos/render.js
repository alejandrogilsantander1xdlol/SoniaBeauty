// Uso: node render.js <html> <carpeta_salida> [fps] [workers] [t1,t2,... para fotos sueltas]
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const [, , html, out, fpsArg = '30', wArg = '4', stills] = process.argv;
const fps = +fpsArg, workers = +wArg;
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--disable-gpu-vsync'] });
  const open = async () => {
    const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
    p.on('pageerror', (e) => console.error('ERR', e.message));
    await p.goto('file://' + path.resolve(html));
    const info = await p.evaluate(() => window.ready());
    return { p, info };
  };
  if (stills) {
    const { p, info } = await open();
    for (const t of stills.split(',').map(Number)) {
      await p.evaluate((t) => window.render(t), t);
      await p.screenshot({ path: `${out}/still_${t.toFixed(2)}.jpg`, type: 'jpeg', quality: 85 });
    }
    console.log('total', info.total);
    await b.close(); return;
  }
  const first = await open();
  const total = first.info.total, N = Math.ceil(total * fps);
  fs.writeFileSync(`${out}/cues.json`, JSON.stringify({ total, cues: first.info.cues }));
  const pages = [first.p];
  for (let i = 1; i < workers; i++) pages.push((await open()).p);
  let next = 0, done = 0; const t0 = Date.now();
  await Promise.all(pages.map(async (p) => {
    while (true) {
      const f = next++; if (f >= N) break;
      await p.evaluate((t) => window.render(t), f / fps);
      await p.screenshot({ path: `${out}/f${String(f).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 92 });
      if (++done % 150 === 0) console.log(`${done}/${N} ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    }
  }));
  console.log('frames', N, 'total', total);
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
