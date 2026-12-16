// Motor de animación determinista: render(t) dibuja el fotograma del segundo t.
const stage = document.getElementById('stage');
const $ = (tag, cls, parent, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; (parent || stage).appendChild(e); return e; };
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, x) => a + (b - a) * x;
const P = (t, a, b) => clamp((t - a) / (b - a));
const E = {
  out: (x) => 1 - Math.pow(1 - x, 3),
  in: (x) => x * x * x,
  inOut: (x) => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
  back: (x) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); },
  expo: (x) => (x === 1 ? 1 : 1 - Math.pow(2, -10 * x)),
};
const CUES = []; window.CUES = CUES;
const cue = (t, name, vol = 1) => CUES.push([+t.toFixed(3), name, vol]);
const SEG = (k) => TL.segs[k];
// Momento (absoluto) en que se dice una palabra del segmento k
const W = (k, re, nth = 0) => { const ws = SEG(k).words.filter((w) => re.test(w.w.toLowerCase())); return ws[nth] ? ws[nth].s : SEG(k).start; };

// ---------- Fondo ----------
const BG = { glows: [] };
function buildBackground(light) {
  BG.el = $('div', 'bg bg--dark');
  const cfg = [[760, 'rgba(201,170,120,.20)', 220, 520, 0.11, 0], [620, 'rgba(185,150,104,.16)', 820, 1350, 0.08, 2], [520, 'rgba(255,230,190,.10)', 300, 1600, 0.13, 4]];
  for (const [s, c, x, y, sp, ph] of cfg) {
    const g = $('div', 'glow', BG.el); g.style.width = g.style.height = s + 'px';
    g.style.background = `radial-gradient(circle, ${c} 0%, transparent 68%)`;
    BG.glows.push({ g, s, x, y, sp, ph });
  }
  BG.rings = [1300, 1000, 720].map((d) => { const r = $('div', 'ring', BG.el); r.style.width = r.style.height = d + 'px'; r.style.left = (540 - d / 2) + 'px'; r.style.top = (980 - d / 2) + 'px'; return r; });
  $('div', 'grain');
}
function renderBackground(t) {
  for (const o of BG.glows) {
    const x = o.x + Math.sin(t * o.sp * 2 + o.ph) * 120, y = o.y + Math.cos(t * o.sp * 1.6 + o.ph) * 140;
    o.g.style.transform = `translate(${x - o.s / 2}px, ${y - o.s / 2}px)`;
  }
  BG.rings.forEach((r, i) => { r.style.transform = `scale(${1 + 0.03 * Math.sin(t * 0.7 + i)})`; r.style.opacity = 0.6 + 0.4 * Math.sin(t * 0.5 + i * 2); });
}

// ---------- Escenas ----------
const SC = [];
function scene(start, end, build, opts = {}) {
  const el = $('div', 'scene' + (opts.light ? ' light' : ''));
  if (opts.light) $('div', 'bg bg--light', el);
  const s = { start, end, el, opts };
  s.update = build(el, s) || (() => {});
  SC.push(s);
  if (start > 0.2 && !opts.noWhoosh) cue(start, 'whoosh', 0.55);
  return s;
}

// ---------- Título cinético ----------
function title(parent, { label, num, text, top = 170, size, delay = 0.1 }) {
  const box = $('div', 'title', parent); box.style.top = top + 'px';
  let lab = null;
  if (label) lab = $('div', 'label', box, (num ? `<span class="num">${num}</span>` : '') + label);
  const h = $('div', 'h', box); if (size) h.style.fontSize = size + 'px';
  // *palabra* => resaltada en dorado
  const parts = text.split(/(\*[^*]+\*|\n)/).filter(Boolean);
  const words = [];
  for (const part of parts) {
    if (part === '\n') { $('br', null, h); continue; }
    const em = part.startsWith('*');
    const txt = em ? part.slice(1, -1) : part;
    for (const w of txt.split(/(\s+)/).filter((x) => x.length)) {
      if (/^\s+$/.test(w)) { h.appendChild(document.createTextNode(' ')); continue; }
      const sp = $('span', 'w', h); if (em) { const e = $('em', null, sp, w); } else sp.textContent = w;
      words.push(sp);
    }
  }
  return (lt) => {
    if (lab) { const a = E.out(P(lt, delay - 0.1, delay + 0.35)); lab.style.opacity = a; lab.style.transform = `translateY(${(1 - a) * 24}px)`; }
    words.forEach((w, i) => {
      const a = E.out(P(lt, delay + 0.1 + i * 0.07, delay + 0.55 + i * 0.07));
      w.style.opacity = a; w.style.transform = `translateY(${(1 - a) * 70}px) rotate(${(1 - a) * 4}deg)`;
      w.style.filter = a < 0.98 ? `blur(${(1 - a) * 10}px)` : 'none';
    });
  };
}

// ---------- Teléfono ----------
function phone(parent, { cx = 540, cy = 1150, k = 1.5, t0 = 0 } = {}) {
  const wrap = $('div', 'phone-wrap', parent);
  wrap.style.top = cy + 'px';
  const ph = $('div', 'phone', wrap);
  const W0 = 390 * k, H0 = 664 * k;
  const scr = $('div', 'screen', ph); scr.style.width = W0 + 'px'; scr.style.height = H0 + 'px';
  ph.style.left = (-W0 / 2 - 20) + 'px'; ph.style.top = (-H0 / 2 - 20) + 'px';
  const vp = $('div', 'vp', scr); vp.style.transform = `scale(${k})`;
  $('div', 'island', scr);
  const P0 = { wrap, ph, vp, k, layers: {}, taps: [], hls: [], pose: { ry: -14, rx: 6, rz: 0 } };
  // Capas de imagen
  P0.img = (name, opts = {}) => { const i = $('img', 'shot', vp); i.src = `img/${name}.png`; i.style.opacity = 0; P0.layers[name] = { el: i, opts }; return i; };
  P0.el = (cls, html) => { const d = $('div', cls, vp, html); d.style.opacity = 0; return d; };
  // Secuencia de pantallas: [[t, nombre, {dy}]]
  P0.seq = [];
  P0.tap = (t, x, y, sfx = true) => { const d = $('div', 'tap', vp), r = $('div', 'ripple', vp); P0.taps.push({ t, x, y, d, r }); if (sfx) cue(t0 + t, 'tap', 0.8); };
  P0.hl = (t0, t1, b, pad = 6) => { const h = $('div', 'hl', vp); h.style.left = (b.x - b.w / 2 - pad) + 'px'; h.style.top = (b.y - b.h / 2 - pad) + 'px'; h.style.width = (b.w + pad * 2) + 'px'; h.style.height = (b.h + pad * 2) + 'px'; P0.hls.push({ t0, t1, h }); };
  P0.render = (lt, poseFn) => {
    // pantallas
    const seq = P0.seq;
    for (const L of Object.values(P0.layers)) L.el.style.opacity = 0;
    let i = 0; while (i + 1 < seq.length && lt >= seq[i + 1][0]) i++;
    const show = (j, op) => {
      const [t, name, o = {}] = seq[j]; const L = P0.layers[name]; if (!L) return;
      L.el.style.opacity = op; L.el.style.zIndex = j + 1;
      const u = Math.max(0, lt - t);
      if (o.on) o.on(L.el, u);
      else { const dy = o.dy ? (1 - E.out(P(u, 0, 0.45))) * o.dy : 0; L.el.style.transform = `translateY(${dy}px)`; }
    };
    if (seq.length) {
      const [t, , o = {}] = seq[i];
      const a = i === 0 ? 1 : E.inOut(P(lt, t, t + (o.fade || 0.3)));
      if (i > 0 && a < 1) show(i - 1, 1);
      show(i, a);
    }
    // toques
    for (const tp of P0.taps) {
      const u = lt - tp.t;
      const vis = u > -0.5 && u < 0.45;
      tp.d.style.display = tp.r.style.display = vis ? 'block' : 'none';
      if (!vis) continue;
      const appear = E.out(P(u, -0.5, -0.22)), press = u < 0 ? 1 - 0.18 * E.out(P(u, -0.12, 0)) : 0.82 + 0.18 * E.out(P(u, 0, 0.15)), fade = 1 - P(u, 0.2, 0.45);
      tp.d.style.left = tp.x + 'px'; tp.d.style.top = (tp.y + (1 - appear) * 40) + 'px';
      tp.d.style.opacity = appear * fade; tp.d.style.transform = `scale(${press * (1.25 - 0.25 * appear)})`;
      const ru = P(u, 0, 0.45);
      tp.r.style.left = tp.x + 'px'; tp.r.style.top = tp.y + 'px';
      tp.r.style.opacity = u >= 0 ? (1 - ru) : 0; tp.r.style.transform = `scale(${1 + ru * 1.6})`;
    }
    for (const h of P0.hls) { const a = E.out(P(lt, h.t0, h.t0 + 0.3)) * (1 - P(lt, h.t1, h.t1 + 0.3)); h.h.style.opacity = a; h.h.style.transform = `scale(${1.08 - 0.08 * a})`; }
    // pose 3D
    const pz = poseFn ? poseFn(lt) : {};
    const ry = pz.ry ?? P0.pose.ry, rx = pz.rx ?? P0.pose.rx, rz = pz.rz ?? 0, s = pz.s ?? 1, x = pz.x ?? 0, y = pz.y ?? 0, op = pz.op ?? 1;
    const fl = Math.sin(lt * 1.3) * 10;
    ph.style.transform = `translate(${x}px, ${y + fl}px) rotateY(${ry + Math.sin(lt * 0.8) * 2.5}deg) rotateX(${rx + Math.cos(lt * 0.9) * 1.5}deg) rotateZ(${rz}deg) scale(${s})`;
    wrap.style.opacity = op;
  };
  return P0;
}
// Entrada típica del teléfono
const enterPose = (lt, base = {}) => { const a = E.out(P(lt, 0, 0.75)); return { ry: lerp(-38, base.ry ?? -12, a), rx: lerp(22, base.rx ?? 5, a), y: lerp(520, base.y ?? 0, a), s: lerp(0.86, base.s ?? 1, a), x: base.x ?? 0, rz: lerp(-6, 0, a) }; };

// ---------- Tarjetas ----------
function card(parent, html, cls, x, y, opts = {}) {
  const c = $('div', cls || 'card', parent, html); c.style.left = x + 'px'; c.style.top = y + 'px';
  if (opts.center) c.style.transform = 'translateX(-50%)';
  c.style.opacity = 0;
  return (lt, t0, t1 = 1e9) => {
    const a = E.back(P(lt, t0, t0 + 0.5)), o = P(lt, t0, t0 + 0.2) * (1 - P(lt, t1, t1 + 0.3));
    const f = Math.sin((lt - t0) * 1.6) * 8;
    c.style.opacity = o;
    c.style.transform = `${opts.center ? 'translateX(-50%) ' : ''}translateY(${(1 - a) * 60 + f}px) scale(${0.7 + 0.3 * a}) rotate(${(opts.rot || 0) * a}deg)`;
  };
}

// ---------- Subtítulos ----------
const CAPS = { el: null, chunks: [] };
function buildCaptions(maxChars = 26) {
  CAPS.el = $('div', null); CAPS.el.id = 'caps';
  for (const seg of Object.values(TL.segs)) {
    let cur = [], len = 0;
    const flush = () => { if (cur.length) CAPS.chunks.push(cur); cur = []; len = 0; };
    seg.words.forEach((w, i) => {
      if (len + w.w.length > maxChars && cur.length) flush();
      cur.push(w); len += w.w.length + 1;
      if (/[.?!:;…]$/.test(w.w) || (/,$/.test(w.w) && len > maxChars * 0.55)) flush();
    });
    flush();
  }
  CAPS.chunks.forEach((c, i) => { c.s = c[0].s - 0.08; const n = CAPS.chunks[i + 1]; c.e = Math.min(c[c.length - 1].e + 0.35, n ? n[0].s - 0.08 : 1e9); });
  CAPS.line = $('div', 'line', CAPS.el);
  CAPS.cur = null;
}
function renderCaptions(t) {
  const c = CAPS.chunks.find((c) => t >= c.s && t < c.e);
  if (c !== CAPS.cur) {
    CAPS.cur = c; CAPS.line.innerHTML = '';
    if (c) c.forEach((w, i) => { const s = $('span', 'cw', CAPS.line); s.textContent = w.w; w.el = s; if (i < c.length - 1) CAPS.line.appendChild(document.createTextNode(' ')); });
  }
  CAPS.line.style.display = c ? 'inline-block' : 'none';
  if (!c) return;
  const a = E.out(P(t, c.s, c.s + 0.18));
  CAPS.line.style.opacity = a; CAPS.line.style.transform = `translateY(${(1 - a) * 20}px) scale(${0.94 + 0.06 * a})`;
  for (const w of c) w.el.className = 'cw ' + (t >= w.s && t < w.e + 0.04 ? 'on' : t >= w.e ? 'past' : 'fut');
}

// ---------- Render ----------
const HOOKS = [];
function render(t) {
  renderBackground(t);
  for (const s of SC) {
    const vis = t >= s.start && t < s.end;
    s.el.style.visibility = vis ? 'visible' : 'hidden';
    if (!vis) continue;
    const enter = s.opts.noEnter ? 1 : E.out(P(t, s.start, s.start + 0.42)), exit = s.opts.noExit ? 0 : E.in(P(t, s.end - 0.34, s.end));
    s.el.style.opacity = Math.min(enter, 1 - exit);
    const sc = 1 + 0.07 * (1 - enter) - 0.05 * exit;
    s.el.style.transform = `scale(${sc}) translateY(${-exit * 40}px)`;
    const bl = (1 - enter) * 18 + exit * 14;
    s.el.style.filter = bl > 0.4 ? `blur(${bl}px)` : 'none';
    s.update(t - s.start, t);
  }
  for (const h of HOOKS) h(t);
  renderCaptions(t);
}
window.render = render;
window.ready = async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); return { total: TL.total, cues: CUES }; };
