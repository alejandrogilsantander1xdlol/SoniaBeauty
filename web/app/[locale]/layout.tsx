import { SiteContentProvider } from "@/components/SiteContent";
import "../globals.css";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Assistant from "@/components/Assistant";
import LinkBehavior from "@/components/LinkBehavior";
import { hideFromSearch, locales, localeInfo, site, type Locale } from "@/lib/data";
import { t } from "@/lib/i18n";

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = { themeColor: "#f7f3e8", width: "device-width", initialScale: 1 };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const d = t(locale as Locale).meta;
  return {
    metadataBase: new URL(`https://${site.domain}`),
    title: { default: d.title, template: `%s · ${site.name}` },
    description: d.description,
    alternates: { canonical: `/${locale}/`, languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}/`])), "x-default": "/es/" } },
    openGraph: { type: "website", siteName: site.name, title: d.title, description: d.description, locale: localeInfo[locale as Locale].og, alternateLocale: locales.filter((l) => l !== locale).map((l) => localeInfo[l].og), images: ["/img/hero.webp"] },
    icons: { icon: "/favicon.svg" },
    robots: hideFromSearch ? { index: false, follow: false } : undefined,
  };
}

// Datos estructurados para Google y buscadores con IA (SEO + GEO)
function jsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: site.name,
    url: `https://${site.domain}/${locale}/`,
    image: `https://${site.domain}/img/hero.webp`,
    telephone: site.phoneE164,
    email: site.email,
    priceRange: "€€",
    address: { "@type": "PostalAddress", streetAddress: site.address.street, addressLocality: site.address.city, addressRegion: site.address.province, postalCode: site.address.zip, addressCountry: site.address.country },
    openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: site.hours.open, closes: site.hours.close }],
    paymentAccepted: site.payments.es.join(", "),
    sameAs: site.social.map((s) => s.url),
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!locales.includes(raw as Locale)) notFound();
  const locale = raw as Locale;
  return (
    <html lang={locale}>
      <body>
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
          <defs>
            <linearGradient id="foil" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#8a724c" />
              <stop offset=".35" stopColor="#d9bf8f" />
              <stop offset=".55" stopColor="#f1e3c3" />
              <stop offset=".75" stopColor="#b99668" />
              <stop offset="1" stopColor="#8a724c" />
            </linearGradient>
          </defs>
        </svg>
        <SiteContentProvider>
          <Header locale={locale} />
          <main>{children}</main>
          <Footer locale={locale} />
          <Assistant locale={locale} />
        </SiteContentProvider>
        <LinkBehavior />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(locale)) }} />
      </body>
    </html>
  );
}
