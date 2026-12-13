"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site, type Locale } from "@/lib/data";
import { t } from "@/lib/i18n";
import { assistantTopics, fillAnswer, findAnswer } from "@/lib/assistant";
import { IconChat, IconSend, IconWhatsApp } from "./Icons";

type Msg = { from: "bot" | "me"; text: string };

// Asistente con respuestas preparadas: primero se elige el servicio, luego la duda.
// También entiende preguntas escritas buscando palabras clave (lib/assistant.ts).
export default function Assistant({ locale }: { locale: Locale }) {
  const d = t(locale).assistant;
  const topics = assistantTopics[locale];
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: d.hello }]);
  const [topicId, setTopicId] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const body = useRef<HTMLDivElement>(null);
  const topic = topics.find((x) => x.id === topicId) ?? null;

  useEffect(() => { body.current?.scrollTo({ top: body.current.scrollHeight, behavior: "smooth" }); }, [msgs, open, topicId]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const say = (me: string, bot: string) => {
    setMsgs((m) => [...m, { from: "me", text: me }]);
    setTimeout(() => setMsgs((m) => [...m, { from: "bot", text: bot }]), 400);
  };

  const pickTopic = (id: string) => {
    const tp = topics.find((x) => x.id === id);
    if (!tp) return;
    setTopicId(id);
    say(tp.label, d.topicIntro.replace("{topic}", tp.label.toLowerCase()));
  };

  const ask = (q: string) => {
    if (!q.trim()) return;
    const hit = findAnswer(q, topics, topicId ?? undefined);
    if (hit) setTopicId(hit.topic.id);
    say(q, hit ? fillAnswer(hit.qa.a, locale) : d.fallback);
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
        {msgs.map((m, i) => (
          <div key={i} className={`bubble bubble--${m.from}`}>{m.text}</div>
        ))}
        {topic ? (
          <div className="chips chips--questions">
            {topic.qa.map((qa) => (
              <button key={qa.q} className="chip chip--q" onClick={() => say(qa.q, fillAnswer(qa.a, locale))}>{qa.q}</button>
            ))}
            <button className="chip chip--back" onClick={() => setTopicId(null)}>{d.back}</button>
          </div>
        ) : (
          <div className="chips">
            {topics.map((tp) => (
              <button key={tp.id} className="chip" onClick={() => pickTopic(tp.id)}>{tp.label}</button>
            ))}
          </div>
        )}
      </div>
      <div className="assistant-panel__actions">
        <Link href={`/${locale}/reservar/`} className="btn btn--primary">{d.book}</Link>
        <a href={site.whatsapp} rel="noopener noreferrer" className="btn btn--ghost" aria-label={d.whatsapp}><IconWhatsApp size={15} /> WhatsApp</a>
      </div>
      <form className="assistant-panel__form" onSubmit={(e) => { e.preventDefault(); ask(input); }}>
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder={d.placeholder} aria-label={d.placeholder} />
        <button type="submit" aria-label={d.send}><IconSend /></button>
      </form>
    </div>
  );
}
