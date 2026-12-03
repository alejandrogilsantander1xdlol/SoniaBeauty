import Link from "next/link";
import Logo from "./Logo";
import { site, type Locale } from "@/lib/data";
import { t } from "@/lib/i18n";

export default function Footer({ locale }: { locale: Locale }) {
  const d = t(locale);
  const home = `/${locale}/`;
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <div className="footer__logo"><Logo /></div>
            <p>{d.footer.tagline}</p>
          </div>
          <div>
            <h4>{d.visit.address}</h4>
            <ul>
              <li>{site.address.street}</li>
              <li>{site.address.zip} {site.address.city} ({site.address.province})</li>
              <li><a className="link-underline" href={site.mapsUrl} target="_blank" rel="noopener noreferrer">{d.visit.directions} →</a></li>
            </ul>
          </div>
          <div>
            <h4>{d.visit.contact}</h4>
            <ul>
              <li><a className="link-underline" href={`tel:${site.phoneE164}`}>{site.phoneDisplay}</a></li>
              <li><a className="link-underline" href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              <li><a className="link-underline" href={`mailto:${site.email}`}>{site.email}</a></li>
            </ul>
          </div>
          <div>
            <h4>Social</h4>
            <ul>
              {site.social.map((s) => (
                <li key={s.name}><a className="link-underline" href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} {site.name}. {d.footer.rights}</span>
          <nav aria-label="Legal">
            <Link className="link-underline" href={`${home}legal/aviso-legal/`}>{d.footer.legal}</Link>
            <Link className="link-underline" href={`${home}legal/privacidad/`}>{d.footer.privacy}</Link>
            <Link className="link-underline" href={`${home}legal/cookies/`}>{d.footer.cookies}</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
