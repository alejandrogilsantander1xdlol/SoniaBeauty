import Logo from "@/components/Logo";
import { locales, localeInfo } from "@/lib/data";
import LangRedirect from "./LangRedirect";

// Portada sin idioma: envía al idioma del navegador (es, en, ca o gl).
export default function Root() {
  return (
    <div className="splash">
      <div>
        <div className="splash__logo"><Logo /></div>
        <div className="splash__links">
          {locales.map((l, i) => (
            <a key={l} className={`btn btn--sm ${i === 0 ? "btn--primary" : "btn--ghost"}`} href={`/${l}/`} hrefLang={l}>{localeInfo[l].name}</a>
          ))}
        </div>
        <LangRedirect />
      </div>
    </div>
  );
}
