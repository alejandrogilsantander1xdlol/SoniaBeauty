const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const d = __dirname; const out = require('path').resolve(d, '../../docs/tarjeta-fidelidad');
  const p = await b.newPage({ viewport: { width: 344, height: 231 }, deviceScaleFactor: 8 });
  await p.goto('file://' + d + '/tarjeta.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
  await p.pdf({ path: out + '/Tarjeta_fidelidad_imprenta.pdf', width: '91mm', height: '61mm', printBackground: true, pageRanges: '1-2' });
  const cards = await p.locator('.card').all();
  // Vista previa recortada al tamaño final (85×55 mm): se quita el sangrado de 3 mm
  const mm = 96 / 25.4;
  for (const [i, n] of [[0, 'frente'], [1, 'dorso']]) {
    const bb = await cards[i].boundingBox();
    await p.screenshot({ fullPage: true, path: out + '/Tarjeta_' + n + '.jpg', quality: 92, clip: { x: bb.x + 3 * mm, y: bb.y + 3 * mm, width: 85 * mm, height: 55 * mm } });
  }
  await b.close();
})();
(async () => {
  const b = await chromium.launch(); const d = __dirname; const out = require('path').resolve(d, '../../docs/tarjeta-fidelidad'); const p = await b.newPage();
  await p.goto('file://' + d + '/tarjeta_a4.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(600);
  await p.pdf({ path: out + '/Tarjetas_A4_10_por_hoja.pdf', width: '210mm', height: '297mm', printBackground: true });
  await b.close();
})();
