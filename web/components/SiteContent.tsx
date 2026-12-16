"use client";
// Contenido que Sonia edita en su hoja de Google: servicios, precios, duraciones, horario,
// días cerrados y aviso de portada. La web se publica con los valores de lib/data.ts y,
// al abrirse, pide la versión actual al script de Google y la aplica.
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import {
  categories, defaultContent, euro, fillHours, hoursInfo, site,
  type ClosedRange, type Hours, type Locale, type Notice, type Service, type SiteContent,
} from "@/lib/data";

const KEY = "sbs-content-v1";
const Ctx = createContext<SiteContent>(defaultContent);
export const useSiteContent = () => useContext(Ctx);

const isDay = (s: unknown) => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s);
const isTime = (s: unknown) => typeof s === "string" && /^\d{2}:\d{2}$/.test(s);
const catIds = new Set(categories.map((c) => c.id));

// Comprueba y limpia lo que llega del script: cualquier dato raro se descarta y queda el valor por defecto.
function normalize(raw: unknown): SiteContent | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  if (!Array.isArray(r.services)) return null;
  const services: Service[] = [];
  for (const x of r.services as Record<string, unknown>[]) {
    if (!x || typeof x.id !== "string" || !catIds.has(String(x.cat)) || x.visible === false) continue;
    const price = Number(x.price), minutes = Number(x.minutes);
    const n = (x.name || {}) as Record<string, unknown>;
    const es = typeof n.es === "string" ? n.es.trim() : "";
    if (!es || !(price >= 0) || !(minutes > 0)) continue;
    const name = { es } as Record<Locale, string>;
    for (const l of ["en", "ca", "gl"] as const) name[l] = typeof n[l] === "string" && (n[l] as string).trim() ? (n[l] as string).trim() : es;
    services.push({ id: x.id, cat: String(x.cat), name, price, minutes: Math.round(minutes) });
  }
  if (!services.length) return null;
  const hours: Hours = {};
  for (const [k, v] of Object.entries((r.hours || {}) as Record<string, { open?: unknown; close?: unknown }>)) {
    const d = Number(k);
    if (d >= 0 && d <= 6 && v && isTime(v.open) && isTime(v.close) && (v.open as string) < (v.close as string)) hours[d] = { open: v.open as string, close: v.close as string };
  }
  const closed: ClosedRange[] = Array.isArray(r.closed)
    ? (r.closed as unknown[][]).filter((c) => Array.isArray(c) && isDay(c[0]) && isDay(c[1])).map((c) => [c[0] as string, c[1] as string, String(c[2] || "")])
    : defaultContent.closed;
  let notice: Notice = null;
  const no = r.notice as Record<string, unknown> | null;
  if (no && no.text && typeof (no.text as Record<string, unknown>).es === "string" && (no.text as Record<string, string>).es.trim()) {
    const t = no.text as Record<string, unknown>, es = (t.es as string).trim();
    const text = { es } as Record<Locale, string>;
    for (const l of ["en", "ca", "gl"] as const) text[l] = typeof t[l] === "string" && (t[l] as string).trim() ? (t[l] as string).trim() : es;
    notice = { text, from: isDay(no.from) ? (no.from as string) : "", to: isDay(no.to) ? (no.to as string) : "" };
  }
  return { services, hours, closed, notice };
}

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(defaultContent);
  useEffect(() => {
    // 1) Lo último que vio este navegador (para no esperar), 2) lo actual de la hoja.
    try {
      const saved = normalize(JSON.parse(localStorage.getItem(KEY) || "null"));
      if (saved) setContent(saved);
    } catch {}
    const url = site.booking.calendarUrl;
    if (!url) return;
    let alive = true;
    fetch(`${url}?action=content`)
      .then((r) => r.json())
      .then((d) => {
        const c = d && d.ok ? normalize(d) : null;
        if (!c || !alive) return;
        setContent(c);
        try { localStorage.setItem(KEY, JSON.stringify(d)); } catch {}
      })
      .catch(() => {});
    return () => { alive = false; };
  }, []);
  return <Ctx.Provider value={content}>{children}</Ctx.Provider>;
}

// ---------- Piezas pequeñas que muestran datos de la hoja ----------

export function HeroHours({ locale }: { locale: Locale }) {
  const { hours } = useSiteContent();
  return <>{hoursInfo(hours, locale).hero}</>;
}

export function HoursLines({ locale }: { locale: Locale }) {
  const { hours } = useSiteContent();
  return <>{hoursInfo(hours, locale).lines.map((l) => <span key={l} style={{ display: "block" }}>{l}</span>)}</>;
}

export function HoursText({ text, locale }: { text: string; locale: Locale }) {
  const { hours } = useSiteContent();
  return <>{fillHours(text, hours, locale)}</>;
}

export function FromPrice({ cat, label, locale }: { cat: string; label: string; locale: Locale }) {
  const { services } = useSiteContent();
  const prices = services.filter((s) => s.cat === cat).map((s) => s.price);
  if (!prices.length) return null;
  return <span className="cat__from">{label} {euro(Math.min(...prices), locale)}</span>;
}

const todayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

// Franja de aviso arriba de la web («Cerrado del 24 al 26», «−20 % en pedicura»…). Se puede cerrar.
export function NoticeBar({ locale, closeLabel }: { locale: Locale; closeLabel: string }) {
  const { notice } = useSiteContent();
  const [hidden, setHidden] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const today = todayKey();
  const text = notice && (!notice.from || notice.from <= today) && (!notice.to || notice.to >= today) ? notice.text[locale] : "";
  useEffect(() => {
    try { setHidden(sessionStorage.getItem("sbs-notice-hidden")); } catch {}
  }, []);
  const show = !!text && hidden !== text;
  // La altura de la franja se guarda en --notice-h para que el resto de la página la tenga en cuenta.
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (!show || !ref.current) { root.style.removeProperty("--notice-h"); return; }
    const el = ref.current;
    const set = () => root.style.setProperty("--notice-h", `${el.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => { ro.disconnect(); root.style.removeProperty("--notice-h"); };
  }, [show]);
  if (!show) return null;
  return (
    <div className="notice" ref={ref} role="status">
      <p>{text}</p>
      <button type="button" className="notice__close" aria-label={closeLabel} onClick={() => {
        setHidden(text);
        try { sessionStorage.setItem("sbs-notice-hidden", text); } catch {}
      }}>×</button>
    </div>
  );
}
