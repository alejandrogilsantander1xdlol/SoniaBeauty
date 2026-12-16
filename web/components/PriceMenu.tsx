"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { categories, euro, type Locale } from "@/lib/data";
import { useSiteContent } from "./SiteContent";
import { t } from "@/lib/i18n";

export default function PriceMenu({ locale }: { locale: Locale }) {
  const d = t(locale).catalog;
  const { services } = useSiteContent();
  // Solo las categorías que tienen algún servicio visible
  const cats = categories.filter((c) => services.some((s) => s.cat === c.id));
  const [active, setActive] = useState(categories[0].id);

  // Permite abrir una categoría desde las tarjetas (#precios-manicura)
  useEffect(() => {
    const sync = () => {
      const m = window.location.hash.match(/^#precios-(.+)$/);
      if (m && categories.some((c) => c.id === m[1])) setActive(m[1]);
    };
    sync();
    window.addEventListener("hashchange", sync);
    // Clic en una tarjeta de "Nuestros servicios": se gestiona aquí para no depender
    // del salto a ancla del navegador (en Safari de iPhone no siempre funciona).
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a[href^="#precios-"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute("href")!.slice("#precios-".length);
      if (!categories.some((c) => c.id === id)) return;
      e.preventDefault();
      setActive(id);
      history.replaceState(null, "", `#precios-${id}`);
      document.getElementById("precios")?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", sync);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const cat = cats.find((c) => c.id === active) || cats[0] || categories[0];
  const list = services.filter((s) => s.cat === cat.id);

  return (
    <div className="menu">
      <div className="menu__tabs" role="tablist" aria-label={d.title}>
        {cats.map((c) => (
          <button key={c.id} role="tab" id={`tab-${c.id}`} aria-selected={c.id === cat.id} aria-controls="menu-panel" className="menu__tab" onClick={() => setActive(c.id)}>
            {c.name[locale]}
          </button>
        ))}
      </div>
      <div className="menu__panel" id="menu-panel" role="tabpanel" aria-labelledby={`tab-${cat.id}`} key={cat.id} style={{ animation: "fadeUp .5s var(--ease) both" }}>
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
