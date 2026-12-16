"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { NoticeBar } from "./SiteContent";
import { locales, localeInfo, testimonials, type Locale } from "@/lib/data";
import { t } from "@/lib/i18n";

export default function Header({ locale }: { locale: Locale }) {
  const d = t(locale).nav;
  const pathname = usePathname() || `/${locale}/`;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  const swap = (l: Locale) => pathname.replace(/^\/(es|en|ca|gl)(?=\/|$)/, `/${l}`);
  const home = `/${locale}/`;
  const links = [
    { href: `${home}#servicios`, label: d.services },
    { href: `${home}#sobre-mi`, label: d.about },
    ...(testimonials.length ? [{ href: `${home}#opiniones`, label: d.reviews }] : []),
    { href: `${home}#visitanos`, label: d.visit },
  ];
  const Lang = () => (
    <div className="lang" role="group" aria-label={d.language}>
      {locales.map((l) => (
        <Link key={l} href={swap(l)} aria-current={l === locale ? "true" : undefined} hrefLang={l} title={localeInfo[l].name} onClick={() => setOpen(false)}>
          {localeInfo[l].label}
        </Link>
      ))}
    </div>
  );

  return (
    <>
      <header className={`header${scrolled ? " is-scrolled" : ""}`}>
        <NoticeBar locale={locale} closeLabel={{ es: "Cerrar aviso", en: "Close notice", ca: "Tanca l'avís", gl: "Pechar aviso" }[locale]} />
        <div className="container header__inner">
          <Link href={home} className="header__logo" aria-label="Sonia Beauty Studio">
            <Logo />
          </Link>
          <nav className="nav" aria-label="Principal">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="nav__link link-underline">{l.label}</a>
            ))}
          </nav>
          <div className="header__actions">
            <Lang />
            <Link href={`/${locale}/reservar/`} className="btn btn--primary btn--sm">{d.book}</Link>
            <button className="burger" aria-label={d.menu} aria-expanded={open} onClick={() => setOpen(true)}><span /></button>
          </div>
        </div>
      </header>
      <div className={`mobile-menu${open ? " is-open" : ""}`} aria-hidden={!open}>
        <div className="mobile-menu__top">
          <span className="header__logo"><Logo /></span>
          <button className="mobile-menu__close" aria-label={d.close} onClick={() => setOpen(false)}>×</button>
        </div>
        <nav aria-label="Móvil">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>{l.label}</a>
          ))}
          <a href={`${home}#preguntas`} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>{d.faq}</a>
        </nav>
        <div className="mobile-menu__foot">
          <Lang />
          <Link href={`/${locale}/reservar/`} className="btn btn--gold" onClick={() => setOpen(false)}>{d.book}</Link>
        </div>
      </div>
    </>
  );
}
