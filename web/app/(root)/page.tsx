import Logo from "@/components/Logo";
import LangRedirect from "./LangRedirect";

// Portada sin idioma: envía a /es/ o /en/ según el idioma del navegador.
export default function Root() {
  return (
    <div className="splash">
      <div>
        <div className="splash__logo"><Logo /></div>
        <div className="splash__links">
          <a className="btn btn--primary btn--sm" href="/es/">Español</a>
          <a className="btn btn--ghost btn--sm" href="/en/">English</a>
        </div>
        <LangRedirect />
      </div>
    </div>
  );
}
