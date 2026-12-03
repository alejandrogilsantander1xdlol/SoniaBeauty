"use client";
import { useEffect } from "react";

// Animación suave al entrar en pantalla para los elementos con la clase .reveal.
// Si el elemento está dentro de una fila que se desliza de lado (testimonios en el móvil),
// se observa la fila entera: así las tarjetas que aún no se ven no quedan en blanco al deslizar.
export default function Reveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal:not(.is-in)"));
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("is-in")); return; }
    const groups = new Map<Element, HTMLElement[]>();
    els.forEach((e) => {
      const p = e.parentElement;
      const key = p && getComputedStyle(p).overflowX !== "visible" ? p : e;
      groups.set(key, [...(groups.get(key) || []), e]);
    });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (!en.isIntersecting) return;
        (groups.get(en.target) || []).forEach((e) => e.classList.add("is-in"));
        io.unobserve(en.target);
      }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    groups.forEach((_, key) => io.observe(key));
    return () => io.disconnect();
  }, []);
  return null;
}
