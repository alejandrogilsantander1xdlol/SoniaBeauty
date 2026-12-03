"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { categories, services, euro, type Locale } from "@/lib/data";
import { t } from "@/lib/i18n";

export default function PriceMenu({ locale }: { locale: Locale }) {
  const d = t(locale).catalog;
  const [active, setActive] = useState(categories[0].id);

  // Permite abrir una categoría desde las tarjetas (#precios-manicura)
  useEffect(() => {
    const sync = () => {
      const m = window.location.hash.match(/^#precios-(.+)$/);
      if (m && categories.some((c) => c.id === m[1])) setActive(m[1]);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const cat = categories.find((c) => c.id === active)!;
  const list = services.filter((s) => s.cat === active);

  return (
    <div className="menu">
      <div className="menu__tabs" role="tablist" aria-label={d.title}>
        {categories.map((c) => (
          <button key={c.id} role="tab" id={`tab-${c.id}`} aria-selected={c.id === active} aria-controls="menu-panel" className="menu__tab" onClick={() => setActive(c.id)}>
            {c.name[locale]}
          </button>
        ))}
      </div>
      <div className="menu__panel" id="menu-panel" role="tabpanel" aria-labelledby={`tab-${active}`} key={active} style={{ animation: "fadeUp .5s var(--ease) both" }}>
        <div className="menu__panel-head">
          <div>
            <h3>{cat.name[locale]}</h3>
            <p>{cat.description[locale]}</p>
          </div>
          <div className="arch menu__thumb"><img src={cat.image} alt="" loading="lazy" /></div>
        </div>
        <ul className="menu__list">
          {list.map((s) => (
            <li key={s.id} className="menu__item">
              <div>
                <span className="menu__name">{s.name[locale]}</span>
                <span className="menu__meta">{s.minutes} {d.min}</span>
              </div>
              <div className="menu__price">
                {s.before ? <s aria-label={`${d.before} ${euro(s.before, locale)}`}>{euro(s.before, locale)}</s> : null}
                {euro(s.price, locale)}
              </div>
              <Link href={`/${locale}/reservar/?s=${s.id}`} className="btn btn--ghost btn--sm">{d.book}</Link>
            </li>
          ))}
        </ul>
        <p className="menu__note">{d.note}</p>
      </div>
    </div>
  );
}
