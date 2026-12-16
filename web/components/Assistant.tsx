"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site, type Locale } from "@/lib/data";
import { t } from "@/lib/i18n";
import { assistantTopics, fillAnswer, type QA } from "@/lib/assistant";
import { IconChat, IconWhatsApp } from "./Icons";
import { useSiteContent } from "./SiteContent";

type Msg = { from: "bot" | "me"; text: string };
// topics: lista de servicios · questions: dudas del servicio · answer: tras una respuesta · more: pidió más información
type Stage = "topics" | "questions" | "answer" | "more";

// «Resuelve tus dudas»: solo botones (servicio → pregunta → respuesta).
// Tras cada respuesta: «Entendido» o «Necesito más información», que lleva a WhatsApp con la duda ya escrita.
// En los casos delicados (w: true) el botón de WhatsApp sale directamente.
export default function Assistant({ locale }: { locale: Locale }) {
  const content = useSiteContent();
  const d = t(locale).assistant;
  const topics = assistantTopics[locale];
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: d.hello }]);
  const [topicId, setTopicId] = useState<string | null>(null);
  const [current, setCurrent] = useState<QA | null>(null);
  const [stage, setStage] = useState<Stage>("topics");
  const [typing, setTyping] = useState(false);
  const body = useRef<HTMLDivElement>(null);
  const topic = topics.find((x) => x.id === topicId) ?? null;

  useEffect(() => { body.current?.scrollTo({ top: body.current.scrollHeight, behavior: "smooth" }); }, [msgs, open, stage, typing]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Mensaje de la clienta y, un instante después, la respuesta y los botones siguientes.
  const say = (me: string, bot: string, next: Stage) => {
    setMsgs((m) => [...m, { from: "me", text: me }]);
    setTyping(true);
    setTimeout(() => { setMsgs((m) => [...m, { from: "bot", text: bot }]); setStage(next); setTyping(false); }, 400);
  };

  const pickTopic = (id: string) => {
    const tp = topics.find((x) => x.id === id);
    if (!tp) return;
    setTopicId(id);
    say(tp.label, d.topicIntro.replace("{topic}", tp.label.toLowerCase()), "questions");
  };
  const pickQuestion = (qa: QA) => { setCurrent(qa); say(qa.q, fillAnswer(qa.a, locale, content), "answer"); };

  const waHref = () =>
    `${site.whatsapp}?text=${encodeURIComponent(d.waText.replace("{topic}", topic?.label ?? "").replace("{q}", current?.q ?? ""))}`;
  const WaButton = () => (
    <a href={waHref()} rel="noopener noreferrer" className="chip chip--wa"><IconWhatsApp size={16} /> {d.waAsk}</a>
  );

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
        {!typing && stage === "topics" && (
          <div className="chips">
            {topics.map((tp) => (
              <button key={tp.id} className="chip" onClick={() => pickTopic(tp.id)}>{tp.label}</button>
            ))}
          </div>
        )}
        {!typing && stage === "questions" && topic && (
          <div className="chips chips--questions">
            {topic.qa.map((qa) => (
              <button key={qa.q} className="chip chip--q" onClick={() => pickQuestion(qa)}>{qa.q}</button>
            ))}
            <button className="chip chip--back" onClick={() => setStage("topics")}>{d.back}</button>
          </div>
        )}
        {!typing && stage === "answer" && current && (
          <div className="chips chips--next">
            {current.w && <WaButton />}
            <button className="chip chip--ok" onClick={() => say(d.understood, d.otherDoubt, "questions")}>{d.understood}</button>
            {!current.w && <button className="chip" onClick={() => say(d.more, d.moreReply, "more")}>{d.more}</button>}
          </div>
        )}
        {!typing && stage === "more" && (
          <div className="chips chips--next">
            <WaButton />
            <button className="chip chip--back" onClick={() => setStage("questions")}>{d.otherQuestions}</button>
          </div>
        )}
      </div>
      <div className="assistant-panel__actions">
        <Link href={`/${locale}/reservar/`} className="btn btn--primary">{d.book}</Link>
        <a href={site.whatsapp} rel="noopener noreferrer" className="btn btn--ghost" aria-label={d.whatsapp}><IconWhatsApp size={15} /> WhatsApp</a>
      </div>
    </div>
  );
}
