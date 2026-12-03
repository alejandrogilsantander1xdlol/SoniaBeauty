"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site, type Locale } from "@/lib/data";
import { t } from "@/lib/i18n";
import { IconChat, IconSend, IconWhatsApp } from "./Icons";

type Msg = { from: "bot" | "me"; text: string };

// Maqueta del asistente: respuestas fijas. En la versión final se conecta a la IA (plan Profesional).
export default function Assistant({ locale }: { locale: Locale }) {
  const d = t(locale).assistant;
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: d.hello }]);
  const [input, setInput] = useState("");
  const body = useRef<HTMLDivElement>(null);

  useEffect(() => { body.current?.scrollTo({ top: body.current.scrollHeight, behavior: "smooth" }); }, [msgs, open]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const ask = (q: string) => {
    if (!q.trim()) return;
    const a = d.answers[q] ?? d.fallback;
    setMsgs((m) => [...m, { from: "me", text: q }]);
    setTimeout(() => setMsgs((m) => [...m, { from: "bot", text: a }]), 450);
    setInput("");
  };

  if (!open)
    return (
      <button className="assistant-fab" onClick={() => setOpen(true)} aria-label={d.open}>
        <span className="assistant-fab__pulse" />
        <span className="assistant-fab__icon"><IconChat /></span>
        <span className="assistant-fab__label">{d.open}</span>
      </button>
    );

  return (
    <div className="assistant-panel" role="dialog" aria-label={d.title}>
      <div className="assistant-panel__head">
        <span className="assistant-fab__icon"><IconChat /></span>
        <div>
          <strong>{d.title}</strong>
          <small>● {d.status}</small>
        </div>
        <button className="assistant-panel__close" onClick={() => setOpen(false)} aria-label="×">×</button>
      </div>
      <div className="assistant-panel__body" ref={body} aria-live="polite">
        <div className="assistant-panel__demo">{d.demo}</div>
        {msgs.map((m, i) => (
          <div key={i} className={`bubble bubble--${m.from}`}>{m.text}</div>
        ))}
        <div className="chips">
          {d.chips.map((c) => (
            <button key={c} className="chip" onClick={() => ask(c)}>{c}</button>
          ))}
        </div>
      </div>
      <div className="assistant-panel__actions">
        <Link href={`/${locale}/reservar/`} className="btn btn--primary">{d.book}</Link>
        <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn--ghost"><IconWhatsApp size={15} /> WhatsApp</a>
      </div>
      <form className="assistant-panel__form" onSubmit={(e) => { e.preventDefault(); ask(input); }}>
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder={d.placeholder} aria-label={d.placeholder} />
        <button type="submit" aria-label={d.send}><IconSend /></button>
      </form>
    </div>
  );
}
