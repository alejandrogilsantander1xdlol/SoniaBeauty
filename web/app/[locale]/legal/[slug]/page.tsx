import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { locales, site, type Locale } from "@/lib/data";
import { t } from "@/lib/i18n";

// Textos legales base (LSSI, RGPD/LOPDGDD). Revisar antes de publicar.
const slugs = ["aviso-legal", "privacidad", "cookies"] as const;
type Slug = (typeof slugs)[number];

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

const owner = `${site.owner.name} (NIF ${site.owner.nif})`;
const addr = `${site.address.street}, ${site.address.zip} ${site.address.city} (${site.address.province})`;

const content: Record<Slug, Record<Locale, { title: string; body: { h?: string; p: string }[] }>> = {
  "aviso-legal": {
    es: { title: "Aviso legal", body: [
      { p: `En cumplimiento de la Ley 34/2002 de Servicios de la Sociedad de la Información (LSSI), se informa de que este sitio web, ${site.domain}, es titularidad de ${owner}, con domicilio en ${addr}, correo ${site.email} y teléfono ${site.phoneDisplay}.` },
      { h: "Uso del sitio", p: "El acceso a esta web es gratuito. La persona usuaria se compromete a hacer un uso adecuado de los contenidos. Los precios publicados incluyen IVA y pueden cambiar; el precio aplicable es el vigente en el momento de la reserva." },
      { h: "Propiedad intelectual", p: "La marca, el logotipo, los textos y las imágenes de esta web pertenecen a su titular o se usan con licencia. No está permitida su reproducción sin autorización." },
    ]},
    en: { title: "Legal notice", body: [
      { p: `In accordance with Spanish Law 34/2002 (LSSI), this website, ${site.domain}, is owned by ${owner}, located at ${addr}, email ${site.email}, phone ${site.phoneDisplay}.` },
      { h: "Use of the site", p: "Access to this website is free. Users agree to make appropriate use of its content. Prices include VAT and may change; the applicable price is the one in force at the time of booking." },
      { h: "Intellectual property", p: "The brand, logo, texts and images on this website belong to their owner or are used under licence. They may not be reproduced without permission." },
    ]},
  },
  privacidad: {
    es: { title: "Política de privacidad", body: [
      { h: "Responsable", p: `${owner}. ${addr}. ${site.email}.` },
      { h: "Qué datos tratamos y para qué", p: "Nombre, teléfono, correo y, si nos las indicas, observaciones sobre tu cita. Los usamos para gestionar tu reserva, enviarte la confirmación y los recordatorios por correo y WhatsApp, y llevar tu tarjeta de fidelidad." },
      { h: "Base legal", p: "La ejecución del servicio que solicitas al reservar y tu consentimiento." },
      { h: "Conservación", p: "Mientras seas clienta y, después, durante los plazos legales aplicables." },
      { h: "Destinatarios", p: "Proveedores necesarios para prestar el servicio (alojamiento web en la UE, Google Calendar, correo y WhatsApp Business), con las garantías del RGPD. No vendemos tus datos." },
      { h: "Tus derechos", p: `Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a ${site.email}. También puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).` },
    ]},
    en: { title: "Privacy policy", body: [
      { h: "Data controller", p: `${owner}. ${addr}. ${site.email}.` },
      { h: "What data we process and why", p: "Name, phone, email and any notes you add about your appointment. We use them to manage your booking, send your confirmation and reminders by email and WhatsApp, and keep your loyalty card." },
      { h: "Legal basis", p: "Performance of the service you request when booking, and your consent." },
      { h: "Retention", p: "While you are a client and, afterwards, for the applicable legal periods." },
      { h: "Recipients", p: "Providers needed to deliver the service (EU web hosting, Google Calendar, email and WhatsApp Business), with GDPR safeguards. We never sell your data." },
      { h: "Your rights", p: `You can exercise your rights of access, rectification, erasure, objection, restriction and portability by writing to ${site.email}. You may also complain to the Spanish Data Protection Agency (aepd.es).` },
    ]},
  },
  cookies: {
    es: { title: "Política de cookies", body: [
      { p: "Esta web solo utiliza el almacenamiento técnico imprescindible para que funcione (por ejemplo, recordar el idioma o completar una reserva). No usamos cookies de publicidad ni de seguimiento, por lo que no es necesario un banner de consentimiento." },
      { p: "Si en el futuro se añaden herramientas de analítica o mapas incrustados, se actualizará esta política y se pedirá tu consentimiento antes de activarlas." },
    ]},
    en: { title: "Cookie policy", body: [
      { p: "This website only uses the technical storage strictly needed for it to work (for example, remembering your language or completing a booking). We use no advertising or tracking cookies, so no consent banner is needed." },
      { p: "If analytics tools or embedded maps are added in the future, this policy will be updated and your consent requested before they are activated." },
    ]},
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const c = content[slug as Slug]?.[locale as Locale];
  return c ? { title: c.title, robots: { index: false } } : {};
}

export default async function Legal({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const c = content[slug as Slug]?.[locale as Locale];
  if (!c) notFound();
  return (
    <section className="legal">
      <div className="container legal__body">
        <span className="eyebrow">{site.name}</span>
        <h1>{c.title}</h1>
        {c.body.map((b, i) => (
          <div key={i}>
            {b.h && <h2>{b.h}</h2>}
            <p>{b.p}</p>
          </div>
        ))}
        <p style={{ marginTop: 40 }}><Link className="btn btn--ghost btn--sm" href={`/${locale}/`}>{t(locale as Locale).legal.back}</Link></p>
      </div>
    </section>
  );
}
