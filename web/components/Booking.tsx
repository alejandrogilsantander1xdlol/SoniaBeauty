"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { categories, site, euro, dateLabel, isClosedDate, type Locale } from "@/lib/data";
import { useSiteContent } from "./SiteContent";
import { t } from "@/lib/i18n";
import { IconCheck } from "./Icons";
import { assign, type StaffBusy } from "@/lib/staff";

const pad = (n: number) => String(n).padStart(2, "0");
const ymd = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const toMin = (hhmm: string) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
const fmt = (m: number) => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
// Duración legible: 45 min · 1 h · 1 h 30 min
const dur = (m: number) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}`);

// Conexión con el Google Calendar de Sonia (Google Apps Script, ver docs/google-calendar/).
// Sin dirección configurada, la reserva funciona como maqueta: todas las horas libres y no se envía nada.
const calendarUrl = site.booking.calendarUrl;

export default function Booking({ locale }: { locale: Locale }) {
  const d = t(locale).booking;
  // Servicios, horario y días cerrados: los de la hoja de Sonia (o los de la web mientras llegan)
  const { services, hours, closed } = useSiteContent();
  const cats = categories.filter((c) => services.some((s) => s.cat === c.id));
  const [step, setStep] = useState(0);
  const [selIds, setSelIds] = useState<string[]>([]);
  // Categorías desplegadas en el paso 1 (se guardan para no cerrarlas al marcar servicios)
  const [openCats, setOpenCats] = useState<string[]>([categories[0].id]);
  const [day, setDay] = useState<string | null>(null);
  const [time, setTime] = useState<number | null>(null);
  const [form, setForm] = useState({ name: "", phone: "", email: "", notes: "", consent: false });
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [now, setNow] = useState<Date | null>(null);
  const [staffBusy, setStaffBusy] = useState<StaffBusy>({});
  const [load, setLoad] = useState<"idle" | "loading" | "ok" | "error">(calendarUrl ? "idle" : "ok");
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [hp, setHp] = useState(""); // campo trampa contra robots (oculto)

  useEffect(() => {
    setNow(new Date());
    const s = new URLSearchParams(window.location.search).get("s");
    // Desde la carta: el servicio llega ya marcado y se pueden añadir más
    const pre = services.find((x) => x.id === s);
    if (pre) { setSelIds([pre.id]); setOpenCats([pre.cat]); }
  }, []);
  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, [step]);

  // Servicios elegidos (en el orden de la carta), duración y precio sumados
  const sel = services.filter((s) => selIds.includes(s.id));
  const totalMin = sel.reduce((a, s) => a + s.minutes, 0);
  const totalPrice = sel.reduce((a, s) => a + s.price, 0);
  const items = useMemo(() => sel.map((s) => ({ cat: s.cat, nameEs: s.name.es, minutes: s.minutes })), [selIds, services]); // eslint-disable-line react-hooks/exhaustive-deps
  const toggle = (id: string) => { setSelIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id])); setTime(null); };

  const days = useMemo(() => {
    if (!now) return [];
    const out: { date: Date; key: string; open: boolean }[] = [];
    for (let i = 0; i < site.booking.daysAhead; i++) {
      const dt = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
      const key = ymd(dt);
      if (!hours[dt.getDay()]) continue; // día que no abre (domingo): no se muestra
      out.push({ date: dt, key, open: !isClosedDate(key, closed) });
    }
    return out;
  }, [now, hours, closed]);

  // Horas ocupadas del calendario de Sonia para los próximos días
  const loadBusy = async () => {
    if (!calendarUrl || !days.length) return;
    setLoad("loading");
    try {
      const r = await fetch(`${calendarUrl}?action=busy&from=${days[0].key}&to=${days[days.length - 1].key}`);
      const j = await r.json();
      if (!j.ok) throw new Error(j.error);
      // Script nuevo: horas ocupadas de cada profesional. Script antiguo: un solo calendario (Sonia).
      setStaffBusy(j.staff && typeof j.staff === "object" ? j.staff : { sonia: j.busy || {} });
      setLoad("ok");
    } catch {
      setLoad("error");
    }
  };
  useEffect(() => { if (step === 1 && load === "idle") loadBusy(); }, [step, load, days]); // eslint-disable-line react-hooks/exhaustive-deps

  // Todas las horas del día. Una hora se puede elegir si desde ella cabe la duración total
  // sin pisar ningún tramo ocupado del calendario ni pasar del cierre.
  const step_ = site.booking.slotStepMinutes;
  const slots = useMemo(() => {
    if (!totalMin || !day || !now || load !== "ok") return [];
    const h = hours[days.find((x) => x.key === day)?.date.getDay() ?? -1];
    if (!h) return [];
    const open = toMin(h.open), close = toMin(h.close);
    const isToday = day === ymd(now);
    const earliest = now.getHours() * 60 + now.getMinutes() + site.booking.minAdvanceMinutes;
    const need = totalMin + site.booking.bufferMinutes;
    const out: { m: number; ok: boolean }[] = [];
    for (let m = open; m < close; m += step_) {
      if (isToday && m < earliest) continue;
      const ok = m + need <= close && assign(items, m, site.booking.bufferMinutes, day, staffBusy) !== null;
      out.push({ m, ok });
    }
    return out;
  }, [totalMin, day, now, step_, staffBusy, load, hours, days, items]);
  const anyFree = slots.some((x) => x.ok);

  useEffect(() => {
    if (step === 1 && !day && days.length) setDay(days.find((x) => x.open)?.key ?? null);
  }, [step, day, days]);

  const dayLabel = (key: string, opts: Intl.DateTimeFormatOptions) => {
    const [y, m, dd] = key.split("-").map(Number);
    return dateLabel(new Date(y, m - 1, dd), opts, locale);
  };

  const submit = async () => {
    const e: Record<string, boolean> = {
      name: form.name.trim().length < 2,
      phone: form.phone.replace(/\D/g, "").length < 9,
      email: !/^\S+@\S+\.\S+$/.test(form.email),
      consent: !form.consent,
    };
    setErrors(e);
    setSendError(null);
    if (Object.values(e).some(Boolean) || sending) return;
    if (!calendarUrl) { setStep(3); return; } // maqueta
    setSending(true);
    try {
      // Texto plano: así el navegador no hace la consulta previa que Google no admite
      const r = await fetch(calendarUrl, {
        method: "POST",
        body: JSON.stringify({ ...form, services: sel.map((s) => s.id), date: day, time: time === null ? "" : fmt(time), lang: locale, website: hp }),
      });
      const j = await r.json();
      if (j.ok) setStep(3);
      else if (j.error === "busy") { setSendError(d.conflict); setTime(null); setLoad("idle"); setStep(1); }
      else setSendError(d.sendError);
    } catch {
      setSendError(d.sendError);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="booking__card">
      <Link href={`/${locale}/`} className="booking__close" aria-label={d.close} title={d.close}>
        <span aria-hidden="true">×</span>
      </Link>
      <div className="booking__main">
        <Link href={`/${locale}/`} className="booking__back">← {d.home}</Link>
        <span className="eyebrow">{site.name}</span>
        {!calendarUrl && <div><span className="booking__demo">{d.demo}</span></div>}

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
            <p className="svc-hint">{d.pickHint}</p>
            {cats.map((c) => (
              <details key={c.id} className="svc-group" open={openCats.includes(c.id)}
                onToggle={(e) => { const o = (e.currentTarget as HTMLDetailsElement).open; setOpenCats((v) => (o ? (v.includes(c.id) ? v : [...v, c.id]) : v.filter((x) => x !== c.id))); }}>
                <summary><img src={c.image} alt="" />{c.name[locale]}</summary>
                <div className="svc-options">
                  {services.filter((s) => s.cat === c.id).map((s) => (
                    <button key={s.id} className="svc-option" aria-pressed={selIds.includes(s.id)} onClick={() => toggle(s.id)}>
                      <i className="svc-option__check" aria-hidden="true"><IconCheck /></i>
                      <span>{s.name[locale]}<small>{dur(s.minutes)}</small></span>
                      <b>{euro(s.price, locale)}</b>
                    </button>
                  ))}
                </div>
              </details>
            ))}
            <div className={`svc-bar${sel.length ? " is-on" : ""}`}>
              <span className="svc-bar__info">
                {sel.length ? <><strong>{sel.length} {sel.length === 1 ? d.service1 : d.serviceN}</strong><small>{dur(totalMin)} · {euro(totalPrice, locale)}</small></> : d.pickHint}
              </span>
              <button className="btn btn--primary btn--sm" disabled={!sel.length} onClick={() => setStep(1)}>{d.next} →</button>
            </div>
          </section>
        )}

        {step === 1 && sel.length > 0 && (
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
            <p className="svc-hint">{d.totalTime}: <strong>{dur(totalMin)}</strong></p>
            {sendError && <p className="form-error">{sendError}</p>}
            {load === "loading" || load === "idle" ? (
              <p className="lead">{d.loadingSlots}</p>
            ) : load === "error" ? (
              <p className="form-error">{d.slotsError} <a href={site.whatsapp} rel="noopener noreferrer">WhatsApp</a> · <button className="summary__remove" onClick={loadBusy}>{d.retry}</button></p>
            ) : anyFree ? (
              <div className="slots" role="group" aria-label={d.chooseTime}>
                {slots.map(({ m, ok }) => {
                  // Horas que ocupa la cita elegida (desde la hora de inicio hasta completar la duración)
                  const inRange = time !== null && m >= time && m < time + totalMin;
                  return (
                    <button key={m} className={`slot${inRange ? " is-range" : ""}`} disabled={!ok && !inRange} aria-pressed={time === m}
                      onClick={() => ok && setTime(m)}>{fmt(m)}</button>
                  );
                })}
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
            <label className="hp" aria-hidden="true">Web<input tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} /></label>
            <label className="field">
              <span>{d.notes}</span>
              <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
            </label>
            <label className="check">
              <input type="checkbox" checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} aria-invalid={errors.consent || undefined} />
              <span>{d.consent} <Link href={`/${locale}/legal/privacidad/`} target="_blank">→</Link></span>
            </label>
            {Object.values(errors).some(Boolean) && <p className="form-error">{d.required}</p>}
            {sendError && <p className="form-error">{sendError} <a href={site.whatsapp} rel="noopener noreferrer">WhatsApp</a></p>}
            <div className="booking__nav">
              <button className="btn btn--ghost" onClick={() => setStep(1)} disabled={sending}>{d.back}</button>
              <button className="btn btn--primary" onClick={submit} disabled={sending} style={{ opacity: sending ? 0.6 : 1 }}>{sending ? d.sending : d.confirm}</button>
            </div>
          </section>
        )}

        {step === 3 && (
          <section key="s3" className="done" style={{ animation: "fadeUp .5s var(--ease) both" }}>
            <div className="done__icon"><IconCheck /></div>
            <h2>{d.doneTitle}</h2>
            <p className="lead" style={{ margin: "0 auto" }}>{calendarUrl ? d.doneTextLive : d.doneText}</p>
            <div className="booking__nav" style={{ justifyContent: "center" }}>
              <Link href={`/${locale}/`} className="btn btn--primary">{d.home}</Link>
            </div>
          </section>
        )}
      </div>

      <aside className="booking__aside summary" aria-label={d.summary}>
        <h3>{d.summary}</h3>
        {sel.length ? (
          <>
            {sel.map((s) => (
              <div key={s.id} className="summary__row summary__svc">
                <small>{categories.find((c) => c.id === s.cat)?.name[locale]}</small>
                <strong>{s.name[locale]}</strong>
                <div className="summary__meta">
                  <span>{dur(s.minutes)} · {euro(s.price, locale)}</span>
                  {step < 3 && sel.length > 1 && <button className="summary__remove" onClick={() => toggle(s.id)}>{d.remove}</button>}
                </div>
              </div>
            ))}
            <div className="summary__row">
              <small>{d.totalTime}</small>
              <strong>{dur(totalMin)}</strong>
              {step < 3 && <div className="summary__meta"><button className="summary__remove" onClick={() => setStep(0)}>{d.change}</button></div>}
            </div>
            {day && time !== null && (
              <div className="summary__row">
                <small>{dayLabel(day, { weekday: "long" })}</small>
                <strong>{dayLabel(day, { day: "numeric", month: "long" })} · {fmt(time)} – {fmt(time + totalMin)}</strong>
              </div>
            )}
            <div className="summary__row">
              <small>{site.address.street}</small>
              <strong>{site.address.city}</strong>
            </div>
            <div className="summary__total">
              <span style={{ fontSize: 13 }}>{d.total}</span>
              <strong>{euro(totalPrice, locale)}</strong>
            </div>
          </>
        ) : (
          <p style={{ color: "var(--ink-soft)", fontSize: 15 }}>—</p>
        )}
      </aside>
    </div>
  );
}
