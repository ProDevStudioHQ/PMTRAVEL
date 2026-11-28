import Link from "next/link";
import { ArrowRight, Check, Handshake } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ImageCard } from "@/components/cards";
import { Icon } from "@/components/Icon";
import { SiteImage } from "@/components/SiteImage";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { FaqSection } from "@/components/FaqSection";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { QUICK_QUOTE_FIELDS } from "@/components/forms/configs";
import { WhatsappIcon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { HeroStats } from "@/components/b2b/HeroStats";
import { ParallaxImage } from "@/components/b2b/ParallaxImage";
import { PartnerBand } from "@/components/b2b/PartnerBand";
import { PartnerKit } from "@/components/b2b/PartnerKit";
import { AUDIENCES, PARTNER_PROCESS, type Audience } from "@/content/b2b";
import { anchorOf } from "@/content/home";
import { PARTNER_HREF, RFQ_HREF, whatsappLink } from "@/lib/company";
import { serviceSchema } from "@/lib/schema";
import { en } from "@/i18n/dictionaries/en";

/** A second photograph per page, for the "Who it's for" split. Falls back to the hero image. */
const FEATURE_IMAGE: Record<string, string> = {
  "travel-agencies": "e12-souk-lanterns",
  "tour-operators": "c6-ouarzazate-kasbah",
  "travel-advisors": "e14-majorelle-villa",
  groups: "e18-jemaa-el-fna-dusk",
  mice: "d4-mice-menara-terminal-roof",
  corporate: "e07-agafay-tent",
  "dmc-services": "d6-dmc-riad-patio",
};

/** Template for every /b2b/[slug] page: hero + stats, who it's for, offer, partner kit, process, partner programme, related, FAQ, quote form. */
export function AudiencePage({ audience }: { audience: Audience }) {
  const related = audience.related.map((slug) => AUDIENCES.find((a) => a.slug === slug)).filter((a): a is Audience => Boolean(a));
  const path = `/b2b/${audience.slug}`;
  const featureImage = FEATURE_IMAGE[audience.slug] ?? audience.heroImage;

  return (
    <>
      <PageHero
        eyebrow={audience.eyebrow}
        title={audience.h1}
        standfirst={audience.standfirst}
        imageKey={audience.heroImage}
        trail={[
          { href: "/b2b", label: "B2B & DMC" },
          { href: path, label: audience.name },
        ]}
        below={<HeroStats badges={audience.badges} />}
      >
        <ButtonLink href="#quote" tone="dark" arrow className="shine">
          {en.cta.b2bQuote}
        </ButtonLink>
        <ButtonLink href={PARTNER_HREF} variant="secondary" tone="dark" icon={<Handshake aria-hidden="true" size={18} />}>
          {en.cta.partner}
        </ButtonLink>
        <ButtonLink href={whatsappLink(`Hello, I work in ${audience.name.toLowerCase()} and would like to discuss Morocco.`)} variant="ghost" tone="dark" icon={<WhatsappIcon size={18} />}>
          WhatsApp us
        </ButtonLink>
      </PageHero>

      {/* Who it's for */}
      <Section tone="sand" aria-labelledby="who">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="relative lg:col-span-5">
            <ParallaxImage className="arch aspect-[4/5] bg-midnight shadow-overlay">
              <SiteImage imageKey={featureImage} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </ParallaxImage>
            <div className="float-y absolute -right-2 bottom-8 max-w-[15rem] rounded-2xl border border-line bg-ivory p-4 shadow-overlay sm:-right-6">
              <p className="text-xs tracking-wide text-muted uppercase">Your Morocco desk</p>
              <p className="mt-1 font-display text-lg leading-snug font-semibold text-ink">One local team, from arrival to departure</p>
            </div>
          </Reveal>
          <div className="lg:col-span-7">
            <SectionHeading id="who" eyebrow="Who it's for" title={`Working with ${audience.name.toLowerCase()}`} />
            <ul className="mt-10 space-y-3">
              {audience.whoFor.map((line, i) => (
                <Reveal as="li" key={line} delay={i * 0.1}>
                  <div className="pro-card flex gap-4 rounded-2xl border border-line bg-ivory p-5 text-lg">
                    <span className="icon-pop grid size-9 shrink-0 place-items-center rounded-full bg-terracotta-600/10 text-terracotta">
                      <Check aria-hidden="true" size={18} strokeWidth={2} />
                    </span>
                    {line}
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* What we offer */}
      <Section tone="white" aria-labelledby="offer">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="offer" eyebrow="What we offer" title="Pro services for your clients" highlight="Pro" />
          <ButtonLink href={PARTNER_HREF} variant="secondary" arrow>
            {en.cta.partner}
          </ButtonLink>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {audience.offers.map((offer, i) => (
            <Reveal as="li" key={offer.title} delay={(i % 3) * 0.08}>
              <div id={anchorOf(offer.title)} className="pro-card group relative h-full scroll-mt-28 overflow-hidden rounded-card border border-line bg-ivory p-7 shadow-raised target:border-gold target:ring-2 target:ring-gold/40">
                <span aria-hidden="true" className="pro-bar absolute inset-x-0 top-0 h-1 bg-linear-to-r from-terracotta-600 via-gold to-terracotta-600" />
                <div className="flex items-start justify-between">
                  <span className="icon-pop grid size-12 place-items-center rounded-xl bg-terracotta-600/10 text-terracotta">
                    <Icon name={offer.icon} />
                  </span>
                  <span aria-hidden="true" className="tabular font-display text-3xl font-semibold text-ink/10">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-[1.4rem] leading-snug font-semibold text-ink">{offer.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{offer.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* Partner kit */}
      <Section tone="sand" aria-labelledby="kit">
        <div className="grid items-center gap-14 lg:grid-cols-2 [&>*]:min-w-0">
          <div>
            <SectionHeading id="kit" eyebrow="Your partner kit" title="Everything you need to sell, in one file">
              Every brief comes back as a ready-to-send proposal. Add your margin, put it in your brand and send it to your client the same day.
            </SectionHeading>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="#quote" arrow className="shine">
                Send a brief
              </ButtonLink>
              <ButtonLink href={PARTNER_HREF} variant="secondary" icon={<Handshake aria-hidden="true" size={18} />}>
                {en.cta.partner}
              </ButtonLink>
            </div>
          </div>
          <PartnerKit audienceName={audience.name} />
        </div>
      </Section>

      {/* Process */}
      <Section tone="white" aria-labelledby="process">
        <SectionHeading id="process" eyebrow="Process" title="How we work together" align="center" />
        <ProcessTimeline steps={PARTNER_PROCESS} />
      </Section>

      <PartnerBand />

      {/* Related */}
      {related.length ? (
        <Section tone="sand" aria-labelledby="related">
          <SectionHeading id="related" eyebrow="Explore B2B & DMC" title="More ways we work with the trade" />
          <ul className="swipe-row mt-12 grid gap-5 sm:grid-cols-3">
            {related.map((r, i) => (
              <Reveal as="li" key={r.slug} delay={i * 0.08}>
                <ImageCard href={`/b2b/${r.slug}`} imageKey={r.heroImage} title={r.name} line={r.menuBlurb} eyebrow="B2B" aspect="aspect-[4/3]" />
              </Reveal>
            ))}
          </ul>
        </Section>
      ) : null}

      <FaqSection heading={`${audience.name}: common questions`} faqs={audience.faqs} />

      {/* Quote form */}
      <Section tone="white" id="quote" aria-labelledby="quote-title" className="scroll-mt-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="quote-title" eyebrow="Request a quote" title="Send us your brief">
              A costed proposal at net rates, within 24 hours for standard requests. For the full form, use{" "}
              <Link href={RFQ_HREF} className="text-terracotta-700 underline underline-offset-4">
                the full quote form
              </Link>
              .
            </SectionHeading>
            <Link
              href={PARTNER_HREF}
              className="pro-card group mt-10 flex items-center gap-4 rounded-2xl border border-gold/50 bg-sand p-5"
            >
              <span className="icon-pop grid size-12 shrink-0 place-items-center rounded-full bg-terracotta-600 text-white">
                <Handshake aria-hidden="true" size={20} />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-lg font-semibold text-ink">{en.cta.partner}</span>
                <span className="block text-sm text-muted">Open a trade account for net rates</span>
              </span>
              <ArrowRight aria-hidden="true" size={18} className="arrow-slide ml-auto shrink-0 text-terracotta-700" />
            </Link>
          </div>
          <div className="rounded-card border border-line bg-sand p-6 sm:p-10 lg:col-span-8">
            <EnquiryForm
              kind="quote"
              idPrefix={`quote-${audience.slug}`}
              fields={QUICK_QUOTE_FIELDS}
              defaults={{ businessType: audience.formType }}
              submitLabel="Send Your Brief"
              successTitle="Brief received"
              successBody="Our operations team is on it. Expect a costed proposal within 24 hours for standard requests."
            />
          </div>
        </div>
      </Section>

      <JsonLd data={serviceSchema({ name: audience.h1, description: audience.seoDescription, path })} />
    </>
  );
}
