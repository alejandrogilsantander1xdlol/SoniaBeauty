"use client";
import { useEffect } from "react";

export default function LangRedirect() {
  useEffect(() => {
    const en = (navigator.language || "es").toLowerCase().startsWith("en");
    window.location.replace(en ? "/en/" : "/es/");
  }, []);
  return null;
}
