"use client";
import { useEffect } from "react";
import { locales } from "@/lib/data";

// Elige el idioma según el navegador (catalán, gallego, inglés…); si no coincide ninguno, español.
export default function LangRedirect() {
  useEffect(() => {
    const prefs = (navigator.languages?.length ? navigator.languages : [navigator.language || "es"]).map((x) => x.toLowerCase());
    const match = prefs.map((p) => locales.find((l) => p === l || p.startsWith(`${l}-`))).find(Boolean) ?? "es";
    window.location.replace(`/${match}/`);
  }, []);
  return null;
}
