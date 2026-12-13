/* Sonia Beauty Studio – versión HTML (sin servidor).
   Reproduce la interacción de la web Next.js con JavaScript simple.
   window.SBS = { site, categories, services, dict, locales, glDates, assistant } se inyecta al exportar. */
window.SBSInit = function () {
  "use strict";
  var ac = new AbortController(), sig = { signal: ac.signal };
  var D = window.SBS;
  var lang = D.locales.indexOf(document.documentElement.lang) >= 0 ? document.documentElement.lang : "es";
  var T = D.dict[lang];
  var site = D.site;
  var pre = lang === "es" ? "" : lang + "-";
  var homeHref = lang === "es" ? "index.html" : lang + ".html";
  var bookHref = pre + "reservar.html";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var euro = function (n) {
    return new Intl.NumberFormat({ es: "es-ES", en: "en-IE", ca: "ca-ES", gl: "es-ES" }[lang], { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
  };

  /* ---------- Cabecera y menú móvil ---------- */
  var header = $(".header");
  function onScroll() { if (header) header.classList.toggle("is-scrolled", window.scrollY > 24); }
  window.addEventListener("scroll", onScroll, { passive: true, signal: ac.signal });
  onScroll();
  var menu = $(".mobile-menu");
  function setMenu(open) {
    if (!menu) return;
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", open ? "false" : "true");
    document.body.style.overflow = open ? "hidden" : "";
    $$("nav a", menu).forEach(function (a) { a.tabIndex = open ? 0 : -1; });
  }
  var burger = $(".burger");
  if (burger) burger.addEventListener("click", function () { setMenu(true); });
  var closeBtn = $(".mobile-menu__close");
  if (closeBtn) closeBtn.addEventListener("click", function () { setMenu(false); });
  $$(".mobile-menu a").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });

  /* ---------- Animación al hacer scroll ---------- */
  function reveal() {
    var els = $$(".reveal:not(.is-in)");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("is-in"); }); return; }
    // Filas que se deslizan de lado (testimonios en el móvil): se observa la fila entera
    var keys = [], groups = [];
    els.forEach(function (e) {
      var p = e.parentElement, key = p && getComputedStyle(p).overflowX !== "visible" ? p : e, i = keys.indexOf(key);
      if (i < 0) { keys.push(key); groups.push([e]); } else groups[i].push(e);
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        groups[keys.indexOf(en.target)].forEach(function (e) { e.classList.add("is-in"); });
        io.unobserve(en.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    keys.forEach(function (k) { io.observe(k); });
  }
  reveal();

  /* ---------- Carta de precios ---------- */
  var panel = $("#menu-panel");
  function renderMenu(id) {
    if (!panel) return;
    var cat = D.categories.filter(function (c) { return c.id === id; })[0];
    if (!cat) return;
    $$(".menu__tab").forEach(function (b) { b.setAttribute("aria-selected", b.id === "tab-" + id ? "true" : "false"); });
    panel.setAttribute("aria-labelledby", "tab-" + id);
    var items = D.services.filter(function (s) { return s.cat === id; }).map(function (s) {
      return '<li class="menu__item"><div><span class="menu__name">' + esc(s.name[lang]) + '</span><span class="menu__meta">' + s.minutes + " " + T.catalog.min +
        '</span></div><div class="menu__price">' + euro(s.price) + '</div><a class="btn btn--ghost btn--sm" href="' + bookHref + "?s=" + s.id + '">' + T.catalog.book + "</a></li>";
    }).join("");
    panel.innerHTML = '<div class="menu__panel-head"><div><h3>' + esc(cat.name[lang]) + "</h3><p>" + esc(cat.description[lang]) +
      '</p></div><div class="arch menu__thumb"><img src="' + cat.image + '" alt=""></div></div><ul class="menu__list">' + items +
      '</ul><p class="menu__note">' + T.catalog.note + "</p>";
    panel.style.animation = "none"; void panel.offsetWidth; panel.style.animation = "fadeUp .5s var(--ease) both";
  }
  $$(".menu__tab").forEach(function (b) { b.addEventListener("click", function () { renderMenu(b.id.replace("tab-", "")); }); });
  function syncHash() { var m = location.hash.match(/^#precios-(.+)$/); if (m) renderMenu(m[1]); }
  window.addEventListener("hashchange", syncHash, sig);
  // Tarjetas de "Nuestros servicios": abrir la categoría y bajar a precios sin depender del ancla
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#precios-"]');
    if (!a || !panel) return;
    var id = a.getAttribute("href").slice(9);
    if (!D.categories.some(function (c) { return c.id === id; })) return;
    e.preventDefault();
    renderMenu(id);
    try { history.replaceState(null, "", "#precios-" + id); } catch (err) {}
    var sec = document.getElementById("precios");
    if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
  }, sig);
  syncHash();

  /* ---------- Enlaces: saltos internos con JS (iPhone) y externos sin pestaña nueva en móvil ---------- */
  var desktop = !!(window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var href = a.getAttribute("href");
    if (/^https?:/i.test(href)) {
      if (desktop) { e.preventDefault(); window.open(a.href, "_blank", "noopener"); }
      return;
    }
    var hash = a.hash, id = hash ? decodeURIComponent(hash.slice(1)) : "";
    if (!id || id.indexOf("precios-") === 0 || a.pathname !== location.pathname) return;
    var el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    document.body.style.overflow = "";
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, sig);

  /* ---------- «Resuelve tus dudas»: solo botones (igual que components/Assistant.tsx) ---------- */
  var A = T.assistant;
  var topics = D.assistant[lang];
  var fab = $(".assistant-fab");
  var msgs = [{ from: "bot", text: A.hello }];
  var topicId = null, cur = null, stage = "topics", typing = false;
  var chat = null;
  var waIcon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.7-.3-1.4-.7-2-1.3-.5-.5-1-1.1-1.3-1.7-.1-.2 0-.4.1-.5l.4-.5.2-.4v-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.6.6-.9 1.3-.9 2.1 0 .9.4 1.8.9 2.5 1 1.5 2.4 2.7 4 3.4.5.2 1 .4 1.5.5.6.2 1.1.1 1.6.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>';
  function topicOf() { return topics.filter(function (x) { return x.id === topicId; })[0] || null; }
  function waHref() {
    var tp = topicOf();
    return site.whatsapp + "?text=" + encodeURIComponent(A.waText.replace("{topic}", tp ? tp.label : "").replace("{q}", cur ? cur.q : ""));
  }
  function waBtn() { return '<a class="chip chip--wa" rel="noopener noreferrer" href="' + esc(waHref()) + '">' + waIcon + " " + esc(A.waAsk) + "</a>"; }
  function renderChat() {
    if (!chat) return;
    var body = $(".assistant-panel__body", chat), tp = topicOf(), h = "";
    if (!typing) {
      if (stage === "topics") h = '<div class="chips">' + topics.map(function (x) { return '<button class="chip" type="button" data-topic="' + x.id + '">' + esc(x.label) + "</button>"; }).join("") + "</div>";
      else if (stage === "questions" && tp) h = '<div class="chips chips--questions">' + tp.qa.map(function (qa, i) { return '<button class="chip chip--q" type="button" data-q="' + i + '">' + esc(qa.q) + "</button>"; }).join("") +
        '<button class="chip chip--back" type="button" data-stage="topics">' + esc(A.back) + "</button></div>";
      else if (stage === "answer" && cur) h = '<div class="chips chips--next">' + (cur.w ? waBtn() : "") + '<button class="chip chip--ok" type="button" data-ok>' + esc(A.understood) + "</button>" +
        (cur.w ? "" : '<button class="chip" type="button" data-more>' + esc(A.more) + "</button>") + "</div>";
      else if (stage === "more") h = '<div class="chips chips--next">' + waBtn() + '<button class="chip chip--back" type="button" data-stage="questions">' + esc(A.otherQuestions) + "</button></div>";
    }
    body.innerHTML = msgs.map(function (m) { return '<div class="bubble bubble--' + m.from + '">' + esc(m.text) + "</div>"; }).join("") + h;
    $$("[data-topic]", body).forEach(function (b) { b.addEventListener("click", function () { pickTopic(b.getAttribute("data-topic")); }); });
    $$("[data-q]", body).forEach(function (b) { b.addEventListener("click", function () { cur = topicOf().qa[+b.getAttribute("data-q")]; say(cur.q, cur.a, "answer"); }); });
    $$("[data-stage]", body).forEach(function (b) { b.addEventListener("click", function () { stage = b.getAttribute("data-stage"); renderChat(); }); });
    $$("[data-ok]", body).forEach(function (b) { b.addEventListener("click", function () { say(A.understood, A.otherDoubt, "questions"); }); });
    $$("[data-more]", body).forEach(function (b) { b.addEventListener("click", function () { say(A.more, A.moreReply, "more"); }); });
    body.scrollTop = body.scrollHeight;
  }
  function say(me, bot, next) {
    msgs.push({ from: "me", text: me }); typing = true; renderChat();
    setTimeout(function () { msgs.push({ from: "bot", text: bot }); stage = next; typing = false; renderChat(); }, 400);
  }
  function pickTopic(id) {
    var tp = topics.filter(function (x) { return x.id === id; })[0];
    if (!tp) return;
    topicId = id;
    say(tp.label, A.topicIntro.replace("{topic}", tp.label.toLowerCase()), "questions");
  }
  function openChat() {
    if (chat) return;
    var icon = fab ? $(".assistant-fab__icon", fab).innerHTML : "";
    chat = document.createElement("div");
    chat.className = "assistant-panel"; chat.setAttribute("role", "dialog"); chat.setAttribute("aria-label", A.title);
    chat.innerHTML = '<div class="assistant-panel__head"><span class="assistant-fab__icon">' + icon + "</span><div><strong>" + esc(A.title) +
      "</strong><small>● " + esc(A.status) + '</small></div><button class="assistant-panel__close" type="button" aria-label="×">×</button></div>' +
      '<div class="assistant-panel__body" aria-live="polite"></div>' +
      '<div class="assistant-panel__actions"><a class="btn btn--primary" href="' + bookHref + '">' + esc(A.book) + '</a><a class="btn btn--ghost" rel="noopener noreferrer" aria-label="' + esc(A.whatsapp) + '" href="' + site.whatsapp + '">' + waIcon + " WhatsApp</a></div>";
    document.body.appendChild(chat);
    if (fab) fab.style.display = "none";
    $(".assistant-panel__close", chat).addEventListener("click", closeChat);
    renderChat();
  }
  function closeChat() { if (!chat) return; chat.remove(); chat = null; if (fab) fab.style.display = ""; }
  if (fab) fab.addEventListener("click", openChat);
  window.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeChat(); setMenu(false); } }, sig);

  /* ---------- Reserva (maqueta: no envía nada) ---------- */
  var card = $(".booking__card");
  if (card) booking(card);

  function booking(root) {
    var B = T.booking, H = site.hours, K = site.booking;
    var pad = function (n) { return (n < 10 ? "0" : "") + n; };
    var ymd = function (d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); };
    var toMin = function (s) { var p = s.split(":"); return +p[0] * 60 + +p[1]; };
    var fmt = function (m) { return pad(Math.floor(m / 60)) + ":" + pad(m % 60); };
    var dur = function (m) { return m < 60 ? m + " min" : Math.floor(m / 60) + " h" + (m % 60 ? " " + (m % 60) + " min" : ""); };
    var checkIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var busy = function (date, minute) { var h = 0, s = date + minute; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h % 4 === 0; };
    var parse = function (key) { var p = key.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); };
    // Gallego con nombres escritos a mano: algunos navegadores no lo traen
    var label = function (key, o) {
      var d = parse(key), G = D.glDates;
      if (lang !== "gl") return new Intl.DateTimeFormat({ es: "es-ES", en: "en-GB", ca: "ca-ES" }[lang], o).format(d);
      if (o.weekday) return (o.weekday === "long" ? G.wl : G.ws)[d.getDay()];
      if (o.day) return d.getDate() + " de " + G.ml[d.getMonth()];
      return G.ms[d.getMonth()];
    };
    var now = new Date();
    // Varios servicios: sel = ids elegidos; open = categorías desplegadas en el paso 1
    var st = { step: 0, sel: [], open: [D.categories[0].id], day: null, time: null, form: { name: "", phone: "", email: "", notes: "", consent: false }, err: {} };
    var q = new URLSearchParams(window.SBS_QUERY != null ? window.SBS_QUERY : location.search).get("s");
    var preSvc = D.services.filter(function (s) { return s.id === q; })[0];
    if (preSvc) { st.sel = [preSvc.id]; st.open = [preSvc.cat]; }

    var days = [];
    for (var i = 0; i < K.daysAhead; i++) {
      var dt = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
      if (H.days.indexOf(dt.getDay()) < 0) continue;
      days.push({ date: dt, key: ymd(dt), open: K.closedDates.indexOf(ymd(dt)) < 0 });
    }
    var selOf = function () { return D.services.filter(function (s) { return st.sel.indexOf(s.id) >= 0; }); };
    var totals = function () { return selOf().reduce(function (a, s) { a.min += s.minutes; a.price += s.price; return a; }, { min: 0, price: 0 }); };
    // Todas las horas del día; se puede elegir una si desde ella cabe la duración total sin pisar horas ocupadas
    var slots = function () {
      var t = totals(); if (!t.min || !st.day) return [];
      var open = toMin(H.open), close = toMin(H.close), out = [], step = K.slotStepMinutes, need = t.min + K.bufferMinutes;
      var earliest = now.getHours() * 60 + now.getMinutes() + K.minAdvanceMinutes;
      for (var m = open; m < close; m += step) {
        if (st.day === ymd(now) && m < earliest) continue;
        var ok = m + need <= close;
        for (var x = m; ok && x < m + need; x += step) if (busy(st.day, x)) ok = false;
        out.push({ m: m, ok: ok });
      }
      return out;
    };
    function barHtml() {
      var n = st.sel.length, t = totals();
      return '<span class="svc-bar__info">' + (n ? "<strong>" + n + " " + esc(n === 1 ? B.service1 : B.serviceN) + "</strong><small>" + dur(t.min) + " · " + euro(t.price) + "</small>" : esc(B.pickHint)) +
        '</span><button type="button" class="btn btn--primary btn--sm" data-go="1"' + (n ? "" : " disabled") + ">" + esc(B.next) + " →</button>";
    }
    function asideHtml() {
      var list = selOf(), t = totals(), h = '<aside class="booking__aside summary"><h3>' + esc(B.summary) + "</h3>";
      if (!list.length) return h + '<p style="color:var(--ink-soft);font-size:15px">—</p></aside>';
      list.forEach(function (s) {
        var c = D.categories.filter(function (x) { return x.id === s.cat; })[0];
        h += '<div class="summary__row summary__svc"><small>' + esc(c ? c.name[lang] : "") + "</small><strong>" + esc(s.name[lang]) + '</strong><div class="summary__meta"><span>' + dur(s.minutes) + " · " + euro(s.price) + "</span>" +
          (st.step < 3 && list.length > 1 ? '<button type="button" class="summary__remove" data-remove="' + s.id + '">' + esc(B.remove) + "</button>" : "") + "</div></div>";
      });
      h += '<div class="summary__row"><small>' + esc(B.totalTime) + "</small><strong>" + dur(t.min) + "</strong>" + (st.step < 3 ? '<div class="summary__meta"><button type="button" class="summary__remove" data-go="0">' + esc(B.change) + "</button></div>" : "") + "</div>";
      if (st.day && st.time !== null) h += '<div class="summary__row"><small>' + label(st.day, { weekday: "long" }) + "</small><strong>" + label(st.day, { day: "numeric", month: "long" }) + " · " + fmt(st.time) + " – " + fmt(st.time + t.min) + "</strong></div>";
      return h + '<div class="summary__row"><small>' + esc(site.address.street) + "</small><strong>" + esc(site.address.city) + '</strong></div><div class="summary__total"><span style="font-size:13px">' + esc(B.total) + "</span><strong>" + euro(t.price) + "</strong></div></aside>";
    }

    function render() {
      var t = totals();
      if (st.step === 1 && !st.sel.length) st.step = 0;
      if (st.step === 1 && !st.day) { var f = days.filter(function (x) { return x.open; })[0]; st.day = f ? f.key : null; }
      var home = homeHref;
      var h = '<a class="booking__close" href="' + home + '" aria-label="' + esc(B.close) + '" title="' + esc(B.close) + '"><span aria-hidden="true">×</span></a>' +
        '<div class="booking__main"><a class="booking__back" href="' + home + '">← ' + esc(B.home) + '</a><span class="eyebrow">' + esc(site.name) + '</span><div><span class="booking__demo">' + esc(B.demo) + "</span></div>";
      h += '<ol class="progress" style="list-style:none;padding:0">' + B.steps.map(function (l, i) {
        return '<li class="progress__step' + (i < st.step ? " is-done" : "") + (i === st.step ? " is-current" : "") + '"><div class="progress__bar"><i></i></div><div class="progress__label">' + esc(l) + "</div></li>";
      }).join("") + "</ol>";
      h += '<section style="animation:fadeUp .5s var(--ease) both">';
      if (st.step === 0) {
        h += "<h2>" + esc(B.chooseService) + '</h2><p class="svc-hint">' + esc(B.pickHint) + "</p>";
        D.categories.forEach(function (c) {
          var open = st.open.indexOf(c.id) >= 0;
          h += '<details class="svc-group" data-cat="' + c.id + '"' + (open ? " open" : "") + '><summary><img src="' + c.image + '" alt="">' + esc(c.name[lang]) + '</summary><div class="svc-options">' +
            D.services.filter(function (x) { return x.cat === c.id; }).map(function (x) {
              return '<button type="button" class="svc-option" data-svc="' + x.id + '" aria-pressed="' + (st.sel.indexOf(x.id) >= 0) + '"><i class="svc-option__check" aria-hidden="true">' + checkIcon + "</i><span>" + esc(x.name[lang]) + "<small>" + dur(x.minutes) + "</small></span><b>" + euro(x.price) + "</b></button>";
            }).join("") + "</div></details>";
        });
        h += '<div class="svc-bar' + (st.sel.length ? " is-on" : "") + '">' + barHtml() + "</div>";
      } else if (st.step === 1) {
        h += "<h2>" + esc(B.chooseDate) + '</h2><div class="days" role="group">' + days.map(function (x) {
          return '<button type="button" class="day" data-day="' + x.key + '"' + (x.open ? "" : " disabled") + ' aria-pressed="' + (st.day === x.key) + '"><small>' + label(x.key, { weekday: "short" }) +
            "</small><b>" + x.date.getDate() + "</b><small>" + (x.open ? label(x.key, { month: "short" }) : esc(B.closed)) + "</small></button>";
        }).join("") + '</div><h3 class="sub">' + esc(B.chooseTime) + "</h3>";
        var sl = slots();
        h += '<p class="svc-hint">' + esc(B.totalTime) + ": <strong>" + dur(t.min) + "</strong></p>";
        h += sl.some(function (x) { return x.ok; }) ? '<div class="slots" role="group">' + sl.map(function (x) {
            var inRange = st.time !== null && x.m >= st.time && x.m < st.time + t.min;
            return '<button type="button" class="slot' + (inRange ? " is-range" : "") + '" data-time="' + x.m + '"' + (x.ok || inRange ? "" : " disabled") + (x.ok ? "" : ' data-nostart="1"') + ' aria-pressed="' + (st.time === x.m) + '">' + fmt(x.m) + "</button>";
          }).join("") + "</div>"
          : '<p class="lead">' + esc(B.noSlots) + "</p>";
        h += '<div class="booking__nav"><button type="button" class="btn btn--ghost" data-go="0">' + esc(B.back) + '</button><button type="button" class="btn btn--primary" data-go="2"' +
          (st.time === null ? ' disabled style="opacity:.45"' : "") + ">" + esc(B.next) + "</button></div>";
      } else if (st.step === 2) {
        h += "<h2>" + esc(B.yourData) + "</h2>";
        [["name", "text", "name"], ["phone", "tel", "tel"], ["email", "email", "email"]].forEach(function (f) {
          h += '<label class="field' + (st.err[f[0]] ? " is-error" : "") + '"><span>' + esc(B[f[0]]) + '</span><input data-f="' + f[0] + '" type="' + f[1] + '" autocomplete="' + f[2] + '" value="' + esc(st.form[f[0]]) + '"></label>';
        });
        h += '<label class="field"><span>' + esc(B.notes) + '</span><textarea data-f="notes">' + esc(st.form.notes) + "</textarea></label>";
        h += '<label class="check"><input type="checkbox" data-f="consent"' + (st.form.consent ? " checked" : "") + "><span>" + esc(B.consent) + ' <a href="' + pre + 'privacidad.html" target="_blank">→</a></span></label>';
        if (Object.keys(st.err).some(function (k) { return st.err[k]; })) h += '<p class="form-error">' + esc(B.required) + "</p>";
        h += '<div class="booking__nav"><button type="button" class="btn btn--ghost" data-go="1">' + esc(B.back) + '</button><button type="button" class="btn btn--primary" data-submit>' + esc(B.confirm) + "</button></div>";
      } else {
        h += '<div class="done"><div class="done__icon"><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 12.5l4.5 4.5L19 7.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><h2>' +
          esc(B.doneTitle) + '</h2><p class="lead" style="margin:0 auto">' + esc(B.doneText) + '</p><div class="booking__nav" style="justify-content:center"><a class="btn btn--primary" href="' + homeHref + '">' + esc(B.home) + "</a></div></div>";
      }
      h += "</section></div>";
      h += asideHtml();
      root.innerHTML = h;
      bind();
    }
    function go(step) { st.step = step; render(); window.scrollTo({ top: 0, behavior: "smooth" }); }
    function toggle(id) {
      var i = st.sel.indexOf(id);
      if (i >= 0) st.sel.splice(i, 1); else st.sel.push(id);
      st.time = null;
      if (st.step !== 0) { render(); return; }
      $$("[data-svc]", root).forEach(function (b) { b.setAttribute("aria-pressed", String(st.sel.indexOf(b.getAttribute("data-svc")) >= 0)); });
      var bar = $(".svc-bar", root); bar.className = "svc-bar" + (st.sel.length ? " is-on" : ""); bar.innerHTML = barHtml();
      var aside = $(".booking__aside", root); aside.outerHTML = asideHtml();
      $$(".svc-bar [data-go], .booking__aside [data-go]", root).forEach(function (b) { b.addEventListener("click", function () { if (!b.disabled) go(+b.getAttribute("data-go")); }); });
      $$(".booking__aside [data-remove]", root).forEach(function (b) { b.addEventListener("click", function () { toggle(b.getAttribute("data-remove")); }); });
    }
    function bind() {
      // Marcar o quitar un servicio: solo se actualizan la casilla, la barra y el resumen
      $$("[data-svc]", root).forEach(function (b) { b.addEventListener("click", function () { toggle(b.getAttribute("data-svc")); }); });
      $$("[data-remove]", root).forEach(function (b) { b.addEventListener("click", function () { toggle(b.getAttribute("data-remove")); }); });
      $$("details[data-cat]", root).forEach(function (el) {
        el.addEventListener("toggle", function () { var id = el.getAttribute("data-cat"), i = st.open.indexOf(id); if (el.open && i < 0) st.open.push(id); if (!el.open && i >= 0) st.open.splice(i, 1); });
      });
      $$("[data-day]", root).forEach(function (b) { b.addEventListener("click", function () { st.day = b.getAttribute("data-day"); st.time = null; render(); }); });
      $$("[data-time]", root).forEach(function (b) { b.addEventListener("click", function () { if (b.getAttribute("data-nostart")) return; st.time = +b.getAttribute("data-time"); render(); }); });
      $$("[data-go]", root).forEach(function (b) { b.addEventListener("click", function () { if (!b.disabled) go(+b.getAttribute("data-go")); }); });
      $$("[data-f]", root).forEach(function (el) {
        el.addEventListener("input", function () { var k = el.getAttribute("data-f"); st.form[k] = el.type === "checkbox" ? el.checked : el.value; });
        el.addEventListener("change", function () { var k = el.getAttribute("data-f"); st.form[k] = el.type === "checkbox" ? el.checked : el.value; });
      });
      var sub = $("[data-submit]", root);
      if (sub) sub.addEventListener("click", function () {
        var f = st.form;
        st.err = { name: f.name.trim().length < 2, phone: f.phone.replace(/\D/g, "").length < 9, email: !/^\S+@\S+\.\S+$/.test(f.email), consent: !f.consent };
        if (Object.keys(st.err).some(function (k) { return st.err[k]; })) render(); else go(3);
      });
    }
    render();
  }
  return ac;
};
if (!window.SBS_SINGLE) window.SBSInit();
