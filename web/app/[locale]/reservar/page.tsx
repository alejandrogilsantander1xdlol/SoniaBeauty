import type { Metadata } from "next";
import Booking from "@/components/Booking";
import { type Locale } from "@/lib/data";
import { t } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: t(locale as Locale).booking.title, alternates: { canonical: `/${locale}/reservar/` } };
}

export default async function Reservar({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <section className="booking">
      <div className="container">
        <Booking locale={locale as Locale} />
      </div>
    </section>
  );
}
