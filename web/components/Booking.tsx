"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { categories, services, site, euro, type Locale } from "@/lib/data";
import { t } from "@/lib/i18n";
import { IconCheck } from "./Icons";

const pad = (n: number) => String(n).padStart(2, "0");
const ymd = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const toMin = (hhmm: string) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
const fmt = (m: number) => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;

// Maqueta: simula algunas horas ocupadas para que el calendario se vea real.
const busy = (date: string, minute: number) => {
  let h = 0; for (const c of date + minute) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h % 4 === 0;
};

export default function Booking({ locale }: { locale: Locale }) {
  const d = t(locale).booking;
  const dl = locale === "es" ? "es-ES" : "en-GB";
  const [step, setStep] = useState(0);
  const [svcId, setSvcId] = useState<string | null>(null);
  const [day, setDay] = useState<string | null>(null);
  const [time, setTime] = useState<number | null>(null);
  const [form, setForm] = useState({ name: "", phone: "", email: "", notes: "", consent: false });
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const s = new URLSearchParams(window.location.search).get("s");
    if (s && services.some((x) => x.id === s)) { setSvcId(s); setStep(1); }
  }, []);
  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, [step]);

  const svc = services.find((s) => s.id === svcId) || null;
  const cat = svc ? categories.find((c) => c.id === svc.cat) : null;

  const days = useMemo(() => {
    if (!now) return [];
    const out: { date: Date; key: string; open: boolean }[] = [];
    for (let i = 0; i < site.booking.daysAhead; i++) {
      const dt = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
      const key = ymd(dt);
      if (!site.hours.days.includes(dt.getDay())) continue; // domingo: no se muestra
      out.push({ date: dt, key, open: !site.booking.closedDates.includes(key) });
    }
    return out;
  }, [now]);

  const slots = useMemo(() => {
    if (!svc || !day || !now) return [];
    const open = toMin(site.hours.open), close = toMin(site.hours.close);
    const isToday = day === ymd(now);
    const earliest = now.getHours() * 60 + now.getMinutes() + site.booking.minAdvanceMinutes;
    const out: number[] = [];
    for (let m = open; m + svc.minutes + site.booking.bufferMinutes <= close; m += site.booking.slotStepMinutes) {
      if (isToday && m < earliest) continue;
      if (busy(day, m)) continue;
      out.push(m);
    }
    return out;
  }, [svc, day, now]);

  useEffect(() => {
    if (step === 1 && !day && days.length) setDay(days.find((x) => x.open)?.key ?? null);
  }, [step, day, days]);

  const dayLabel = (key: string, opts: Intl.DateTimeFormatOptions) => {
    const [y, m, dd] = key.split("-").map(Number);
    return new Intl.DateTimeFormat(dl, opts).format(new Date(y, m - 1, dd));
  };

  const submit = () => {
    const e: Record<string, boolean> = {
      name: form.name.trim().length < 2,
      phone: form.phone.replace(/\D/g, "").length < 9,
      email: !/^\S+@\S+\.\S+$/.test(form.email),
      consent: !form.consent,
    };
    setErrors(e);
    if (!Object.values(e).some(Boolean)) setStep(3);
  };

  return (
    <div className="booking__card">
      <Link href={`/${locale}/`} className="booking__close" aria-label={d.close} title={d.close}>
        <span aria-hidden="true">×</span>
      </Link>
      <div className="booking__main">
        <Link href={`/${locale}/`} className="booking__back">← {d.home}</Link>
        <span className="eyebrow">{site.name}</span>
        <div><span className="booking__demo">{d.demo}</span></div>

        <ol className="progress" aria-label="Progreso" style={{ listStyle: "none", padding: 0 }}>
          {d.steps.map((label, i) => (
            <li key={label} className={`progress__step${i < step ? " is-done" : ""}${i === step ? " is-current" : ""}`} aria-current={i === step ? "step" : undefined}>
              <div className="progress__bar"><i /></div>
              <div className="progress__label">{label}</div>
            </li>
          ))}
        </ol>

        {step === 0 && (
          <section key="s0" style={{ animation: "fadeUp .5s var(--ease) both" }}>
            <h2>{d.chooseService}</h2>
            {categories.map((c, ci) => (
              <details key={c.id} className="svc-group" open={svc ? svc.cat === c.id : ci === 0}>
                <summary><img src={c.image} alt="" />{c.name[locale]}</summary>
                <div className="svc-options">
                  {services.filter((s) => s.cat === c.id).map((s) => (
                    <button key={s.id} className="svc-option" aria-pressed={svcId === s.id}
                      onClick={() => { setSvcId(s.id); setTime(null); setStep(1); }}>
                      <span>{s.name[locale]}<small>{s.minutes} min</small></span>
                      <b>{euro(s.price, locale)}</b>
                    </button>
                  ))}
                </div>
              </details>
            ))}
          </section>
        )}

        {step === 1 && svc && (
          <section key="s1" style={{ animation: "fadeUp .5s var(--ease) both" }}>
            <h2>{d.chooseDate}</h2>
            <div className="days" role="group" aria-label={d.chooseDate}>
              {days.map((x) => (
                <button key={x.key} className="day" disabled={!x.open} aria-pressed={day === x.key}
                  onClick={() => { setDay(x.key); setTime(null); }}>
                  <small>{dayLabel(x.key, { weekday: "short" })}</small>
                  <b>{x.date.getDate()}</b>
                  <small>{x.open ? dayLabel(x.key, { month: "short" }) : d.closed}</small>
                </button>
              ))}
            </div>
            <h3 className="sub">{d.chooseTime}</h3>
            {slots.length ? (
              <div className="slots" role="group" aria-label={d.chooseTime}>
                {slots.map((m) => (
                  <button key={m} className="slot" aria-pressed={time === m} onClick={() => setTime(m)}>{fmt(m)}</button>
                ))}
              </div>
            ) : (
              <p className="lead">{d.noSlots}</p>
            )}
            <div className="booking__nav">
              <button className="btn btn--ghost" onClick={() => setStep(0)}>{d.back}</button>
              <button className="btn btn--primary" disabled={time === null} style={{ opacity: time === null ? 0.45 : 1 }} onClick={() => setStep(2)}>{d.next}</button>
            </div>
          </section>
        )}

        {step === 2 && (
          <section key="s2" style={{ animation: "fadeUp .5s var(--ease) both" }}>
            <h2>{d.yourData}</h2>
            {(["name", "phone", "email"] as const).map((k) => (
              <label key={k} className={`field${errors[k] ? " is-error" : ""}`}>
                <span>{d[k]}</span>
                <input
                  type={k === "email" ? "email" : k === "phone" ? "tel" : "text"}
                  autoComplete={k === "name" ? "name" : k === "phone" ? "tel" : "email"}
                  value={form[k]}
                  onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                  aria-invalid={errors[k] || undefined}
                />
              </label>
            ))}
            <label className="field">
              <span>{d.notes}</span>
              <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
            </label>
            <label className="check">
              <input type="checkbox" checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} aria-invalid={errors.consent || undefined} />
              <span>{d.consent} <Link href={`/${locale}/legal/privacidad/`} target="_blank">→</Link></span>
            </label>
            {Object.values(errors).some(Boolean) && <p className="form-error">{d.required}</p>}
            <div className="booking__nav">
              <button className="btn btn--ghost" onClick={() => setStep(1)}>{d.back}</button>
              <button className="btn btn--primary" onClick={submit}>{d.confirm}</button>
            </div>
          </section>
        )}

        {step === 3 && (
          <section key="s3" className="done" style={{ animation: "fadeUp .5s var(--ease) both" }}>
            <div className="done__icon"><IconCheck /></div>
            <h2>{d.doneTitle}</h2>
            <p className="lead" style={{ margin: "0 auto" }}>{d.doneText}</p>
            <div className="booking__nav" style={{ justifyContent: "center" }}>
              <Link href={`/${locale}/`} className="btn btn--primary">{d.home}</Link>
            </div>
          </section>
        )}
      </div>

      <aside className="booking__aside summary" aria-label={d.summary}>
        <h3>{d.summary}</h3>
        {svc && cat ? (
          <>
            <div className="summary__row">
              <small>{cat.name[locale]}</small>
              <strong>{svc.name[locale]}</strong>
              <div style={{ fontSize: 14, color: "var(--ink-soft)" }}>{svc.minutes} min {step < 3 && <button onClick={() => setStep(0)} style={{ background: "none", border: 0, textDecoration: "underline", padding: 0, marginLeft: 8, fontSize: 13 }}>{d.change}</button>}</div>
            </div>
            {day && time !== null && (
              <div className="summary__row">
                <small>{dayLabel(day, { weekday: "long" })}</small>
                <strong>{dayLabel(day, { day: "numeric", month: "long" })} · {fmt(time)}</strong>
              </div>
            )}
            <div className="summary__row">
              <small>{site.address.street}</small>
              <strong>{site.address.city}</strong>
            </div>
            <div className="summary__total">
              <span style={{ fontSize: 13 }}>{d.total}</span>
              <strong>{euro(svc.price, locale)}</strong>
            </div>
          </>
        ) : (
          <p style={{ color: "var(--ink-soft)", fontSize: 15 }}>—</p>
        )}
      </aside>
    </div>
  );
}
