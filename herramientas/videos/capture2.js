const { chromium, devices } = require('playwright');
const fs = require('fs');
const OUT = process.argv[2], B = 'http://localhost:4329';
const content = fs.readFileSync(__dirname + '/content_mock.json', 'utf8');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ ...devices['iPhone 13'], deviceScaleFactor: 2, locale: 'es-ES', timezoneId: 'Europe/Madrid' });
  await ctx.route(/^https?:\/\/(?!localhost)/, (r) => r.abort());
  await ctx.route(/script\.google\.com\/macros\//, (r) => {
    const u = r.request().url(), h = { 'access-control-allow-origin': '*' };
    if (u.includes('action=content')) return r.fulfill({ contentType: 'application/json', headers: h, body: content });
    return r.fulfill({ contentType: 'application/json', headers: h, body: JSON.stringify({ ok: true, busy: { '2026-12-17': [[960, 1080]] } }) });
  });
  const p = await ctx.newPage(); const meta = {};
  const shot = async (n) => { await p.waitForTimeout(600); await p.screenshot({ path: `${OUT}/${n}.png` }); };
  await p.goto(B + '/es/'); await p.waitForTimeout(2000); await shot('s2_notice');
  await p.locator('#servicios a.cat').first().evaluate((e) => e.scrollIntoView({ block: 'center' })); await p.locator('#servicios a.cat').first().tap(); await p.waitForTimeout(1500);
  await p.evaluate(() => scrollBy(0, 120)); await shot('s2_menu');
  await p.goto(B + '/es/reservar/'); await p.waitForTimeout(1200);
  const o = p.locator('.svc-option', { hasText: 'Manicura semipermanente' }).first();
  if (!(await o.isVisible())) { await p.locator('.svc-group', { has: o }).locator('summary').tap(); await p.waitForTimeout(400); }
  await o.evaluate((e) => e.scrollIntoView({ block: 'center' })); await o.tap(); await p.waitForTimeout(400);
  await p.locator('.svc-bar .btn').tap(); await p.waitForTimeout(800);
  await p.locator('.day:not([disabled])').nth(1).tap(); await p.waitForTimeout(800);
  await p.locator('.slot', { hasText: '16:00' }).first().evaluate((e) => e.scrollIntoView({ block: 'center' })); await shot('s2_busy');
  meta.busyBox = await p.locator('.slot', { hasText: '16:00' }).first().boundingBox();
  fs.writeFileSync(`${OUT}/meta2.json`, JSON.stringify(meta));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
