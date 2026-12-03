import Link from "next/link";
import Logo from "@/components/Logo";
import PriceMenu from "@/components/PriceMenu";
import Reveal from "@/components/Reveal";
import { IconWhatsApp } from "@/components/Icons";
import { categories, services, site, testimonials, testimonialsAreExamples, euro, type Locale } from "@/lib/data";
import { t } from "@/lib/i18n";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const d = t(locale);
  const book = `/${locale}/reservar/`;
  const minPrice = (cat: string) => Math.min(...services.filter((s) => s.cat === cat).map((s) => s.price));

  return (
    <>
      {/* ---------- Portada ---------- */}
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <span className="eyebrow hero__place">{d.hero.place}</span>
            <h1 className="hero__logo" style={{ margin: "26px 0 0" }}>
              <Logo title={`${site.name} – ${d.hero.script}`} />
            </h1>
            <p className="script hero__script">{d.hero.script}</p>
            <p className="lead hero__lead">{d.hero.lead}</p>
            <div className="hero__ctas">
              <Link href={book} className="btn btn--primary">{d.hero.book}</Link>
              <a href="#servicios" className="btn btn--ghost">{d.hero.services}</a>
            </div>
            <p className="hero__hours">{d.hero.hours}</p>
          </div>
          <div className="hero__visual">
            <div className="hero__frame" aria-hidden="true" />
            <div className="arch hero__arch">
              <img src="/img/hero.webp" alt={locale === "es" ? "Interior del estudio de belleza" : "Beauty studio interior"} fetchPriority="high" />
            </div>
            <div className="hero__badge">
              <strong>10+</strong>
              <span dangerouslySetInnerHTML={{ __html: locale === "es" ? "años de<br/>experiencia" : "years of<br/>experience" }} />
            </div>
          </div>
        </div>
        <span className="scroll-cue" aria-hidden="true" />
      </section>

      {/* ---------- Pilares ---------- */}
      <div className="pillars">
        <div className="container pillars__grid">
          {d.pillars.map((p, i) => (
            <div key={p.t} className="pillar reveal" style={{ ["--d" as string]: `${i * 120}ms` }}>
              <strong>{p.t}</strong>
              <span>{p.d}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ---------- Servicios ---------- */}
      <section className="section" id="servicios">
        <div className="container">
          <div className="cats">
            <div className="cat cat--intro reveal">
              <span className="eyebrow">{d.cats.eyebrow}</span>
              <h2 className="title">{d.cats.title}</h2>
              <span className="script">{d.cats.script}</span>
            </div>
            {categories.map((c, i) => (
              <a key={c.id} href={`#precios-${c.id}`} className="cat reveal" style={{ ["--d" as string]: `${(i % 4) * 110}ms` }}>
                <div className="arch cat__img"><img src={c.image} alt={c.name[locale]} loading="lazy" /></div>
                <h3>{c.name[locale]}</h3>
                <p>{c.short[locale]}</p>
                <span className="cat__from">{d.cats.from} {euro(minPrice(c.id), locale)}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Precios ---------- */}
      <section className="section section--champagne" id="precios">
        {categories.map((c) => <span key={c.id} id={`precios-${c.id}`} style={{ position: "absolute", top: 0 }} aria-hidden="true" />)}
        <div className="container">
          <div className="section-head center reveal">
            <span className="eyebrow">{d.catalog.eyebrow}</span>
            <h2 className="title">{d.catalog.title}</h2>
          </div>
          <div className="reveal"><PriceMenu locale={locale} /></div>
        </div>
      </section>

      {/* ---------- Sobre mí ---------- */}
      <section className="section" id="sobre-mi">
        <div className="container about">
          <div className="about__visual reveal">
            <div className="about__frame" aria-hidden="true" />
            <div className="arch about__arch"><img src="/img/sobre-mi.webp" alt="" loading="lazy" /></div>
          </div>
          <div className="about__text reveal" style={{ ["--d" as string]: "150ms" }}>
            <span className="eyebrow">{d.about.eyebrow}</span>
            <h2 className="title">{d.about.title}</h2>
            <p className="lead" style={{ marginTop: 24 }}>{d.about.p1}</p>
            <p>{d.about.p2}</p>
            <div className="about__stat"><strong>10+</strong><span>{locale === "es" ? "años de experiencia" : "years of experience"}</span></div>
            <p className="script about__sign">{d.about.sign}</p>
          </div>
        </div>
      </section>

      {/* ---------- Fidelización ---------- */}
      <section className="section section--dark">
        <div className="container loyalty">
          <div className="reveal">
            <span className="eyebrow">{d.loyalty.eyebrow}</span>
            <h2 className="title">{d.loyalty.title}</h2>
            <p className="loyalty__big">{d.loyalty.text(site.loyalty.visits, site.loyalty.reward[locale])}</p>
            <p className="lead">{d.loyalty.small}</p>
          </div>
          <div className="loyalty__card reveal" style={{ ["--d" as string]: "150ms" }} aria-hidden="true">
            <span className="logo-foil"><Logo /></span>
            <div>
              <div className="loyalty__label">{d.loyalty.eyebrow}</div>
              <div className="loyalty__dots" style={{ marginTop: 12 }}>
                {Array.from({ length: site.loyalty.visits }).map((_, i) => (
                  <span key={i} className={`loyalty__dot${i < 3 ? " is-on" : ""}${i === site.loyalty.visits - 1 ? " is-gift" : ""}`}>
                    {i === site.loyalty.visits - 1 ? "✦" : i + 1}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Testimonios ---------- */}
      <section className="section" id="opiniones">
        <div className="container">
          <div className="section-head center reveal">
            <span className="eyebrow">{d.reviews.eyebrow}</span>
            <h2 className="title">{d.reviews.title}</h2>
          </div>
          <div className="reviews">
            {testimonials.map((r, i) => (
              <figure key={i} className="review reveal" style={{ margin: 0, ["--d" as string]: `${i * 120}ms` }}>
                {testimonialsAreExamples && <span className="review__tag">{d.reviews.example}</span>}
                <div className="review__quote" aria-hidden="true">“</div>
                <div className="review__stars" aria-label="5/5">★★★★★</div>
                <blockquote className="review__text" style={{ margin: "14px 0 22px" }}>{r.text[locale]}</blockquote>
                <figcaption className="review__who">
                  <span className="review__name">{r.name}</span>
                  <span className="review__service">{r.service[locale]}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="reviews__foot reveal">
            {testimonialsAreExamples && <p className="reviews__note">{d.reviews.exampleNote}</p>}
            <a href={site.reviewUrl || "#opiniones"} className="btn btn--ghost" {...(site.reviewUrl ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{d.reviews.cta}</a>
          </div>
        </div>
      </section>

      {/* ---------- Cómo reservar ---------- */}
      <section className="section section--dark">
        <div className="container">
          <div className="section-head center reveal">
            <span className="eyebrow">{d.how.eyebrow}</span>
            <h2 className="title">{d.how.title}</h2>
          </div>
          <div className="steps">
            {d.how.steps.map((s, i) => (
              <div key={s.t} className="step reveal" style={{ ["--d" as string]: `${i * 150}ms` }}>
                <div className="step__num">{i + 1}</div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
          <div className="center reveal" style={{ marginTop: 52 }}>
            <Link href={book} className="btn btn--gold">{d.how.cta}</Link>
          </div>
        </div>
      </section>

      {/* ---------- Visítanos ---------- */}
      <section className="section section--champagne" id="visitanos">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">{d.visit.eyebrow}</span>
            <h2 className="title">{d.visit.title}</h2>
          </div>
          <div className="visit">
            <div className="visit__img reveal"><img src="/img/visita.webp" alt="" loading="lazy" /></div>
            <div className="visit__info reveal" style={{ ["--d" as string]: "150ms" }}>
              <div className="visit__block">
                <h3>{d.visit.address}</h3>
                <p>{site.address.street}<br />{site.address.zip} {site.address.city} ({site.address.province})</p>
              </div>
              <div className="visit__block">
                <h3>{d.visit.hours}</h3>
                <p>{d.visit.hoursLines.map((l) => <span key={l} style={{ display: "block" }}>{l}</span>)}</p>
              </div>
              <div className="visit__block">
                <h3>{d.visit.pay}</h3>
                <div className="pills">{site.payments[locale].map((p) => <span key={p} className="pill">{p}</span>)}</div>
              </div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--sm">{d.visit.directions}</a>
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--sm"><IconWhatsApp size={15} /> {site.phoneDisplay}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Preguntas ---------- */}
      <section className="section" id="preguntas">
        <div className="container">
          <div className="section-head center reveal">
            <span className="eyebrow">{d.faq.eyebrow}</span>
            <h2 className="title">{d.faq.title}</h2>
          </div>
          <div className="faq reveal">
            {d.faq.items.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Cierre ---------- */}
      <section className="section section--champagne cta-band">
        <div className="container reveal">
          <span className="eyebrow">{site.name}</span>
          <h2 className="title">{locale === "es" ? "Tu momento" : "Your moment"}</h2>
          <span className="script">{locale === "es" ? "te está esperando" : "is waiting"}</span>
          <div style={{ marginTop: 36 }}><Link href={book} className="btn btn--primary">{d.nav.book}</Link></div>
        </div>
      </section>

      <Reveal />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: d.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }) }} />
    </>
  );
}
