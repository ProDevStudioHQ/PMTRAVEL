import Link from "next/link";
import { ArrowRight, BadgeCheck, Plus, Quote } from "lucide-react";
import { cmsPageMetadata } from "@/lib/page-seo";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { upgradeLabel } from "@/lib/site-layout";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Counter } from "@/components/motion/Counter";
import { IconTile } from "@/components/cards";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { Icon, WhatsappIcon, isIconName, type IconName } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { CmsImage } from "@/features/cms/CmsImage";
import { CREDENTIALS, PARTNER_HREF, RFQ_HREF, TRUST_POINTS, whatsappLink } from "@/lib/company";
import { getSection, type ResolvedCard } from "@/lib/sections";
import { en } from "@/i18n/dictionaries/en";

export const generateMetadata = cmsPageMetadata({
  title: "Morocco DMC for Travel Agencies & Tour Operators | PM Travel Agency",
  absoluteTitle: true,
  description:
    "Marrakech DMC and ground handler for travel agencies, tour operators, advisors and MICE planners. Net rates, white-label service and 24/7 support in Morocco.",
  path: "/",
});

const iconOf = (c: ResolvedCard, fallback: IconName): IconName => (isIconName(c.icon) ? c.icon : fallback);

/** "24h" -> count up to 24 with suffix "h"; text without a number stays as typed. */
function Stat({ value }: { value: string }) {
  const m = /^(\D*?)(\d{1,6})(.*)$/.exec(value.trim());
  if (!m) return <>{value}</>;
  return <Counter value={Number(m[2])} prefix={m[1]} suffix={m[3]} />;
}

/** Three glass stat cards under the hero headline. */
function HeroStats({ cards }: { cards: ResolvedCard[] }) {
  return (
    <ul className="grid max-w-3xl grid-cols-3 gap-3 sm:gap-4">
      {cards.slice(0, 3).map((c, i) => (
        <li key={`${c.title}-${i}`} className="glass rounded-2xl px-4 py-4 sm:px-6 sm:py-5">
          {/* The unit after the number ("h", "+ pax", "languages") is set smaller so every card fits at 375px. */}
          <p className="font-display text-[clamp(1.625rem,3.4vw,2.5rem)] leading-none font-semibold text-sand [&_.tabular>span:last-child]:mt-1 [&_.tabular>span:last-child]:block [&_.tabular>span:last-child]:text-[0.5em] [&_.tabular>span:last-child]:font-medium sm:[&_.tabular>span:last-child]:mt-0 sm:[&_.tabular>span:last-child]:inline">
            <Stat value={c.title} />
          </p>
          <p className="mt-2 text-xs leading-snug text-sand/75 sm:text-sm">{c.body}</p>
        </li>
      ))}
    </ul>
  );
}

/*
 * Seven sections, each editable in the CRM (Website → Page sections) through
 * getSection(): built-in content in src/content/home-sections.ts with the CRM's
 * edits applied.
 */
export default async function HomePage() {
  const [hero, trust, who, benefits, services, process, programmes, proof, logos, faq, cta] = await Promise.all([
    getSection("/", "hero"),
    getSection("/", "trust"),
    getSection("/", "who"),
    getSection("/", "benefits"),
    getSection("/", "services"),
    getSection("/", "process"),
    getSection("/", "programmes"),
    getSection("/", "proof"),
    getSection("/", "logos"),
    getSection("/", "faq"),
    getSection("/", "cta"),
  ]);

  const testimonials = proof.hidden ? [] : proof.cards.filter((c) => c.title.trim());
  const logoCards = logos.hidden ? [] : logos.cards.filter((c) => c.image || c.title.trim());
  const faqs = faq.hidden ? [] : faq.cards.map((c) => ({ question: c.title, answer: c.body }));

  return (
    <>
      {/* 1. Hero: headline, two CTAs, three stats over the photograph */}
      <PageHero
        full
        path="/"
        eyebrow={hero.eyebrow ?? ""}
        title={hero.title ?? ""}
        imageKey="b1-marrakech-hero"
        standfirst={hero.intro ?? undefined}
        below={trust.hidden || !trust.cards.length ? undefined : <HeroStats cards={trust.cards} />}
      >
        {hero.cards
          .filter((b) => b.href)
          .slice(0, 2)
          .map((b, i) => (
            <ButtonLink key={`${b.title}-${i}`} href={b.href!} tone="dark" variant={i === 0 ? undefined : "secondary"} arrow={i === 0}>
              {upgradeLabel(b.title ?? "")}
            </ButtonLink>
          ))}
      </PageHero>

      {/* 2. Built for the travel trade */}
      {who.hidden ? null : (
        <Section tone="sand" aria-labelledby="who">
          <SectionHeading id="who" eyebrow={who.eyebrow ?? undefined} title={who.title ?? ""}>
            {who.intro}
          </SectionHeading>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {who.cards.map((c, i) => (
              <Reveal as="li" key={`${c.title}-${i}`} delay={(i % 3) * 0.08}>
                <IconTile icon={iconOf(c, "users")} title={c.title} body={c.body || undefined} href={c.href ?? undefined} />
              </Reveal>
            ))}
          </ul>
        </Section>
      )}

      {/* 3. Why partner with us: four glass cards on navy */}
      {benefits.hidden ? null : (
        <Section tone="midnight" aria-labelledby="benefits" className="!bg-navy">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading id="benefits" eyebrow={benefits.eyebrow ?? undefined} title={benefits.title ?? ""} onDark>
              {benefits.intro}
            </SectionHeading>
            <ButtonLink href={PARTNER_HREF} variant="secondary" tone="dark" arrow className="shrink-0">
              {en.cta.partner}
            </ButtonLink>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.cards.map((c, i) => (
              <Reveal as="li" key={`${c.title}-${i}`} delay={(i % 4) * 0.08}>
                <div className="glass card-lift h-full rounded-card p-7">
                  <span className="grid size-12 place-items-center rounded-xl bg-gold/15 text-gold">
                    <Icon name={iconOf(c, "shield-check")} />
                  </span>
                  <h3 className="mt-6 font-display text-[1.35rem] leading-snug font-semibold text-sand">{c.title}</h3>
                  {c.body ? <p className="mt-2 text-[0.9375rem] leading-relaxed text-sand/75">{c.body}</p> : null}
                </div>
              </Reveal>
            ))}
          </ul>
        </Section>
      )}

      {/* 4. DMC services: eight icons, each opening its own anchor on the DMC services page */}
      {services.hidden ? null : (
        <Section tone="white" aria-labelledby="services">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading id="services" eyebrow={services.eyebrow ?? undefined} title={services.title ?? ""} />
            <Link href="/b2b/dmc-services" className="group inline-flex min-h-11 shrink-0 items-center gap-2 font-medium text-terracotta-700">
              Work With Our DMC <ArrowRight aria-hidden="true" size={18} className="arrow-slide" />
            </Link>
          </div>
          <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {services.cards.map((c, i) => (
              <Reveal as="li" key={`${c.title}-${i}`} delay={(i % 4) * 0.06}>
                <Link
                  href={c.href ?? RFQ_HREF}
                  className="card-lift group flex h-full flex-col items-start gap-4 rounded-card border border-line bg-sand p-5 sm:flex-row sm:items-center sm:p-6"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy text-gold transition-colors duration-300 group-hover:bg-terracotta-600 group-hover:text-white">
                    <Icon name={iconOf(c, "clipboard-check")} />
                  </span>
                  <span className="font-medium leading-snug text-ink">{c.title}</span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Section>
      )}

      {/* 5. How it works: four steps on a self-drawing timeline */}
      {process.hidden ? null : (
        <Section tone="sand" aria-labelledby="process">
          <SectionHeading id="process" eyebrow={process.eyebrow ?? undefined} title={process.title ?? ""} align="center" />
          <ProcessTimeline steps={process.cards.map((c) => ({ title: c.title, body: c.body }))} />
          <div className="mt-14 flex justify-center">
            <ButtonLink href={RFQ_HREF} arrow>
              {en.cta.brief}
            </ButtonLink>
          </div>
        </Section>
      )}

      {/* Slim strip: sample programmes by experience */}
      {programmes.hidden || !programmes.cards.length ? null : (
        <section aria-labelledby="programmes" className="border-y border-line bg-ivory">
          <div className="mx-auto flex max-w-site flex-col gap-5 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:gap-10 lg:px-10">
            <div className="shrink-0">
              {programmes.eyebrow ? <p className="eyebrow">{programmes.eyebrow}</p> : null}
              <h2 id="programmes" className="mt-1 font-display text-xl font-semibold text-ink">
                {programmes.title}
              </h2>
            </div>
            <ul className="flex flex-wrap gap-2">
              {programmes.cards.map((c, i) => (
                <li key={`${c.title}-${i}`}>
                  <Link
                    href={c.href ?? "/experiences"}
                    className="inline-flex min-h-11 items-center rounded-full border border-line bg-sand px-4 text-sm font-medium text-ink transition-colors hover:border-navy hover:bg-navy hover:text-sand"
                  >
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/experiences" className="group inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-semibold text-terracotta-700 lg:ml-auto">
              {en.cta.experiences} <ArrowRight aria-hidden="true" size={16} className="arrow-slide" />
            </Link>
          </div>
        </section>
      )}

      {/* 6. Proof: partner logos, testimonials, licence and figures. Logos and quotes show only once real ones are added in the CRM. */}
      <Section tone="white" aria-labelledby="proof">
        <SectionHeading id="proof" eyebrow={proof.eyebrow ?? "Proof"} title={proof.title ?? "Trusted by travel professionals"} align="center">
          {proof.intro}
        </SectionHeading>

        {logoCards.length ? (
          <ul className="mt-12 grid grid-cols-2 items-center gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {logoCards.map((c, i) => (
              <Reveal as="li" key={`${c.title}-${i}`} delay={(i % 6) * 0.05}>
                <div className="relative grid h-20 place-items-center rounded-2xl border border-line bg-sand px-5 grayscale transition hover:grayscale-0">
                  {c.image ? (
                    <div className="relative h-10 w-full">
                      <CmsImage image={{ ...c.image, alt: c.image.alt || c.title }} fill sizes="160px" className="object-contain" />
                    </div>
                  ) : (
                    <span className="text-sm font-medium text-muted">{c.title}</span>
                  )}
                </div>
              </Reveal>
            ))}
          </ul>
        ) : null}

        {testimonials.length ? (
          <ul className={`mt-12 grid gap-5 ${testimonials.length > 1 ? "md:grid-cols-2" : ""} ${testimonials.length > 2 ? "lg:grid-cols-3" : ""}`}>
            {testimonials.map((c, i) => (
              <Reveal as="li" key={`${c.title}-${i}`} delay={i * 0.08}>
                <figure className="card-lift flex h-full flex-col rounded-card border border-line bg-sand p-7 shadow-raised">
                  <Quote aria-hidden="true" size={28} strokeWidth={1.25} className="text-gold" />
                  <blockquote className="mt-4 font-display text-[1.25rem] leading-snug text-ink">{c.title}</blockquote>
                  {c.body ? <figcaption className="mt-auto pt-5 text-sm text-muted">{c.body}</figcaption> : null}
                </figure>
              </Reveal>
            ))}
          </ul>
        ) : null}

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CREDENTIALS.licenceNumber ? (
            <li className="flex items-center gap-4 rounded-card border border-gold/50 bg-sand p-6">
              <BadgeCheck aria-hidden="true" size={28} strokeWidth={1.5} className="shrink-0 text-gold-700" />
              <div>
                <p className="text-xs tracking-wide text-muted uppercase">Licensed travel agency</p>
                <p className="font-display text-lg font-semibold text-ink">Licence no. {CREDENTIALS.licenceNumber}</p>
              </div>
            </li>
          ) : null}
          {TRUST_POINTS.map((p, i) => (
            <Reveal as="li" key={p.caption} delay={i * 0.06}>
              <div className="h-full rounded-card border border-line bg-sand p-6">
                <p className="font-display text-[clamp(1.75rem,3vw,2.25rem)] leading-none font-semibold text-ink">
                  {p.value !== null ? <Counter value={p.value} prefix={p.prefix} suffix={p.suffix} /> : p.text}
                </p>
                <p className="mt-2 text-sm text-muted">{p.caption}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* 7. Final call to action + FAQ accordion */}
      <section aria-labelledby="final" className="cta-band on-dark surface-deep zellige-bg relative overflow-hidden bg-navy text-sand">
        <div className="mx-auto grid max-w-site gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10 lg:py-28">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow eyebrow-on-dark">Work with us</p>
            <h2 id="final" className="mt-5 font-display text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.05] font-medium text-sand">
              {cta.title ?? "Let's build your next Morocco programme."}
            </h2>
            {cta.intro ? <p className="mt-6 text-lg text-sand/80">{cta.intro}</p> : null}
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href={RFQ_HREF} tone="dark" arrow>
                {en.cta.b2bQuote}
              </ButtonLink>
              <ButtonLink href={whatsappLink()} variant="whatsapp" tone="dark" icon={<WhatsappIcon size={18} />}>
                {en.cta.whatsappOps}
              </ButtonLink>
            </div>
          </Reveal>
          {faqs.length ? (
            <div className="lg:col-span-7">
              <h3 className="eyebrow eyebrow-on-dark">{faq.title ?? "Trade FAQ"}</h3>
              <div className="glass mt-5 rounded-card px-6">
                {faqs.map((f, i) => (
                  <details key={f.question} className={`group ${i ? "border-t border-sand/10" : ""}`}>
                    <summary className="flex min-h-14 items-center justify-between gap-6 py-5 text-left">
                      <span className="font-display text-lg leading-snug font-semibold text-sand">{f.question}</span>
                      <span className="acc-icon grid size-9 shrink-0 place-items-center rounded-full border border-gold/50 text-gold">
                        <Plus aria-hidden="true" size={18} strokeWidth={1.5} />
                      </span>
                    </summary>
                    <div className="acc-body pr-12 pb-6 text-sand/80">{f.answer}</div>
                  </details>
                ))}
              </div>
              {faq.intro ? <p className="mt-5 text-sm text-sand/70">{faq.intro}</p> : null}
              <JsonLd
                data={{
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
                }}
              />
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
