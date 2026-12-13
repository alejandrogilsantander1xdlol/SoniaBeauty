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
    ca: { title: "Avís legal", body: [
      { p: `En compliment de la Llei 34/2002 de serveis de la societat de la informació (LSSI), s'informa que aquest lloc web, ${site.domain}, és titularitat de ${owner}, amb domicili a ${addr}, correu ${site.email} i telèfon ${site.phoneDisplay}.` },
      { h: "Ús del lloc", p: "L'accés a aquest web és gratuït. La persona usuària es compromet a fer un ús adequat dels continguts. Els preus publicats inclouen l'IVA i poden canviar; el preu aplicable és el vigent en el moment de la reserva." },
      { h: "Propietat intel·lectual", p: "La marca, el logotip, els textos i les imatges d'aquest web pertanyen al seu titular o s'utilitzen amb llicència. No se'n permet la reproducció sense autorització." },
    ]},
    gl: { title: "Aviso legal", body: [
      { p: `En cumprimento da Lei 34/2002 de servizos da sociedade da información (LSSI), infórmase de que este sitio web, ${site.domain}, é titularidade de ${owner}, con domicilio en ${addr}, correo ${site.email} e teléfono ${site.phoneDisplay}.` },
      { h: "Uso do sitio", p: "O acceso a esta web é gratuíto. A persoa usuaria comprométese a facer un uso axeitado dos contidos. Os prezos publicados inclúen o IVE e poden cambiar; o prezo aplicable é o vixente no momento da reserva." },
      { h: "Propiedade intelectual", p: "A marca, o logotipo, os textos e as imaxes desta web pertencen ao seu titular ou úsanse con licenza. Non se permite a súa reprodución sen autorización." },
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
    ca: { title: "Política de privacitat", body: [
      { h: "Responsable", p: `${owner}. ${addr}. ${site.email}.` },
      { h: "Quines dades tractem i per a què", p: "Nom, telèfon, correu i, si ens les indiques, observacions sobre la teva cita. Les fem servir per gestionar la teva reserva, enviar-te la confirmació i els recordatoris per correu i WhatsApp, i portar la teva targeta de fidelitat." },
      { h: "Base legal", p: "L'execució del servei que sol·licites en reservar i el teu consentiment." },
      { h: "Conservació", p: "Mentre siguis clienta i, després, durant els terminis legals aplicables." },
      { h: "Destinataris", p: "Proveïdors necessaris per prestar el servei (allotjament web a la UE, Google Calendar, correu i WhatsApp Business), amb les garanties del RGPD. No venem les teves dades." },
      { h: "Els teus drets", p: `Pots exercir els teus drets d'accés, rectificació, supressió, oposició, limitació i portabilitat escrivint a ${site.email}. També pots reclamar davant l'Agència Espanyola de Protecció de Dades (aepd.es).` },
    ]},
    gl: { title: "Política de privacidade", body: [
      { h: "Responsable", p: `${owner}. ${addr}. ${site.email}.` },
      { h: "Que datos tratamos e para que", p: "Nome, teléfono, correo e, se nolas indicas, observacións sobre a túa cita. Usámolos para xestionar a túa reserva, enviarche a confirmación e os recordatorios por correo e WhatsApp, e levar a túa tarxeta de fidelidade." },
      { h: "Base legal", p: "A execución do servizo que solicitas ao reservar e o teu consentimento." },
      { h: "Conservación", p: "Mentres sexas clienta e, despois, durante os prazos legais aplicables." },
      { h: "Destinatarios", p: "Provedores necesarios para prestar o servizo (aloxamento web na UE, Google Calendar, correo e WhatsApp Business), coas garantías do RGPD. Non vendemos os teus datos." },
      { h: "Os teus dereitos", p: `Podes exercer os teus dereitos de acceso, rectificación, supresión, oposición, limitación e portabilidade escribindo a ${site.email}. Tamén podes reclamar ante a Axencia Española de Protección de Datos (aepd.es).` },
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
    ca: { title: "Política de galetes", body: [
      { p: "Aquest web només utilitza l'emmagatzematge tècnic imprescindible perquè funcioni (per exemple, recordar l'idioma o completar una reserva). No fem servir galetes de publicitat ni de seguiment, per la qual cosa no cal un bàner de consentiment." },
      { p: "Si en el futur s'hi afegeixen eines d'analítica o mapes incrustats, s'actualitzarà aquesta política i es demanarà el teu consentiment abans d'activar-les." },
    ]},
    gl: { title: "Política de cookies", body: [
      { p: "Esta web só utiliza o almacenamento técnico imprescindible para que funcione (por exemplo, lembrar o idioma ou completar unha reserva). Non usamos cookies de publicidade nin de seguimento, polo que non é necesario un aviso de consentimento." },
      { p: "Se no futuro se engaden ferramentas de analítica ou mapas incrustados, actualizarase esta política e pedirase o teu consentimento antes de activalas." },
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
