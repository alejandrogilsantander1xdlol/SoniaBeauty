const { chromium, devices } = require('playwright');
const fs = require('fs');
const OUT = process.argv[2];
const B = 'http://localhost:4329';
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ ...devices['iPhone 13'], deviceScaleFactor: 2, locale: 'es-ES', timezoneId: 'Europe/Madrid' });
  await ctx.route(/^https?:\/\/(?!localhost)/, (r) => r.abort());
  await ctx.route(/script\.google\.com\/macros\//, (r) => {
    const q = r.request();
    if (q.method() === 'POST') return r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"ok":true,"id":"demo"}' });
    if (q.url().includes('action=content')) return r.abort();
    return r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"ok":true,"busy":{}}' });
  });
  const p = await ctx.newPage();
  const meta = {};
  const shot = async (name, extra = {}) => { await p.waitForTimeout(500); await p.screenshot({ path: `${OUT}/${name}.png`, ...extra }); };
  const box = async (loc) => { const bb = await loc.boundingBox(); return { x: bb.x + bb.width / 2, y: bb.y + bb.height / 2, w: bb.width, h: bb.height }; };
  const center = async (loc) => { await loc.evaluate((e) => e.scrollIntoView({ block: 'center' })); await p.waitForTimeout(400); };
  const tap = async (name, loc) => { await center(loc); await p.waitForTimeout(300); meta[name] = await box(loc); await shot('pre_' + name); await loc.tap(); await p.waitForTimeout(700); };

  // Portada
  await p.goto(B + '/es/'); await p.waitForTimeout(1500);
  await shot('home_top');
  // recorrer para activar animaciones y hacer captura completa
  const H = await p.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < H; y += 300) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(120); }
  await p.waitForTimeout(800);
  await p.evaluate(() => scrollTo(0, 900)); await p.waitForTimeout(500);
  await shot('home_scrolled_view');
  meta.headerH = await p.evaluate(() => document.querySelector('.header').getBoundingClientRect().height);
  meta.sections = await p.evaluate(() => Object.fromEntries(['servicios','precios','preguntas','visitanos','sobre-mi'].map(id => { const e = document.getElementById(id); return [id, e ? e.getBoundingClientRect().top + scrollY : null]; })));
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(600);
  await p.screenshot({ path: `${OUT}/home_full.png`, fullPage: true });
  meta.fullH = H;

  // Idioma: tocar CA
  await p.goto(B + '/es/'); await p.waitForTimeout(1200);
  await tap('tap_ca', p.locator('.header .lang a', { hasText: 'CA' }));
  await p.waitForTimeout(800); await shot('home_ca');

  // Carta de precios: tarjeta de servicio
  await p.goto(B + '/es/'); await p.waitForTimeout(1000);
  await p.locator('#servicios').scrollIntoViewIfNeeded(); await p.evaluate(() => scrollBy(0, -40)); await p.waitForTimeout(800);
  await shot('services_cards');
  await tap('tap_card', p.locator('#servicios a.cat').nth(1)); await p.waitForTimeout(1000);
  await shot('price_menu');
  meta.tap_reservar_menu = await box(p.locator('#menu-panel .menu__item a').nth(1));

  // Reserva
  await p.goto(B + '/es/'); await p.waitForTimeout(1000);
  meta.tap_hero_reservar = await box(p.locator('.hero .btn--primary')); await shot('pre_tap_hero_reservar');
  await p.locator('.hero .btn--primary').tap(); await p.waitForTimeout(1200);
  await shot('book_1');
  // abrir categorías y marcar 2 servicios
  const opt = (t) => p.locator('.svc-option', { hasText: t }).first();
  const ensureVisible = async (t) => { if (!(await opt(t).isVisible())) { const g = p.locator('.svc-group', { has: p.locator('.svc-option', { hasText: t }) }).locator('summary'); await g.tap(); await p.waitForTimeout(500); } };
  await ensureVisible('Manicura semipermanente');
  await center(opt('Manicura semipermanente')); await p.waitForTimeout(300);
  await shot('book_1b');
  await tap('tap_svc1', opt('Manicura semipermanente'));
  await shot('book_2');
  await ensureVisible('Pedicura completa');
  await center(opt('Pedicura completa')); await p.waitForTimeout(300);
  await shot('book_2b');
  await tap('tap_svc2', opt('Pedicura completa'));
  await shot('book_3');
  await tap('tap_continuar', p.locator('.svc-bar .btn'));
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(500);
  await shot('book_day');
  await tap('tap_day', p.locator('.day:not([disabled])').nth(1));
  await shot('book_day2');
  await tap('tap_slot', p.locator('.slot:not([disabled])', { hasText: '11:00' }).first());
  await shot('book_slot');
  await p.locator('.summary').scrollIntoViewIfNeeded(); await p.waitForTimeout(400);
  await shot('book_summary');
  await tap('tap_next', p.locator('.booking__nav .btn--primary'));
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(400);
  await shot('book_form_empty');
  await p.locator('input[autocomplete=name]').fill('Ana García');
  await p.locator('input[autocomplete=tel]').fill('600 123 456');
  await p.locator('input[autocomplete=email]').fill('ana@correo.es');
  await shot('book_form');
  await tap('tap_check', p.locator('.check input'));
  await shot('book_form_ok');
  await tap('tap_confirm', p.locator('.booking__nav .btn--primary'));
  await p.waitForTimeout(800); await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(400);
  await shot('book_done');

  // Dudas
  await p.goto(B + '/es/'); await p.waitForTimeout(1000);
  await p.evaluate(() => scrollTo(0, 1600)); await p.waitForTimeout(800);
  await shot('faq_0');
  await tap('tap_fab', p.locator('.assistant-fab'));
  await shot('faq_1');
  await tap('tap_topic', p.locator('.chip', { hasText: 'Pedicura' }).first());
  await shot('faq_2');
  await tap('tap_q', p.locator('.chip--q').first());
  await p.waitForTimeout(600); await shot('faq_3');
  await tap('tap_more', p.locator('.chips--next .chip', { hasText: 'Necesito más información' }));
  await p.waitForTimeout(600); await shot('faq_4');
  meta.tap_wa = await box(p.locator('.chip--wa'));

  // Visita / cómo llegar / redes
  await p.goto(B + '/es/'); await p.waitForTimeout(1000);
  await p.locator('#visitanos').scrollIntoViewIfNeeded(); await p.evaluate(() => scrollBy(0, -60)); await p.waitForTimeout(900);
  await shot('visit');
  const maps = p.locator('a[href*="maps"]').first(); if (await maps.count()) meta.tap_maps = await box(maps);
  await p.locator('footer').scrollIntoViewIfNeeded(); await p.waitForTimeout(800);
  await shot('footer');
  fs.writeFileSync(`${OUT}/meta.json`, JSON.stringify(meta, null, 1));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
