"use client";
import { useEffect } from "react";

// Comportamiento de enlaces pensado para iPhone:
// 1) Saltos dentro de la página (#servicios, #sobre-mi…): se hacen con JavaScript.
//    El salto nativo de Safari falla a menudo, sobre todo al cerrar el menú móvil.
// 2) Enlaces externos (WhatsApp, redes, Google Maps): en el HTML van SIN target="_blank",
//    así funcionan en el iPhone y dentro de WhatsApp, Instagram o TikTok, que ignoran
//    las pestañas nuevas. Solo en ordenador (ratón) se abren en pestaña nueva.
const scrollToId = (id: string, behavior: ScrollBehavior) => {
  const el = document.getElementById(id);
  if (!el) return false;
  document.body.style.overflow = ""; // por si el menú móvil acababa de bloquear el scroll
  el.scrollIntoView({ behavior, block: "start" });
  return true;
};

export default function LinkBehavior() {
  useEffect(() => {
    const desktop = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const url = new URL(a.href, location.href);
      if (url.origin === location.origin) {
        const id = decodeURIComponent(url.hash.slice(1));
        if (id && url.pathname === location.pathname && !id.startsWith("precios-") && scrollToId(id, "smooth")) {
          e.preventDefault();
          history.pushState(null, "", url.hash);
        }
        return;
      }
      if (desktop && /^https?:$/.test(url.protocol)) {
        e.preventDefault();
        window.open(url.href, "_blank", "noopener");
      }
    };
    document.addEventListener("click", onClick);
    // Llegada desde otra página con ancla (p. ej. de la reserva a /es/#servicios)
    const id = decodeURIComponent(location.hash.slice(1));
    const timer = id && !id.startsWith("precios-") ? window.setTimeout(() => scrollToId(id, "auto"), 120) : 0;
    return () => { document.removeEventListener("click", onClick); window.clearTimeout(timer); };
  }, []);
  return null;
}
