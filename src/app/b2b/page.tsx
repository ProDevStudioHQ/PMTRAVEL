import Link from "next/link";
import { ArrowRight, Handshake } from "lucide-react";
import { Icon } from "@/components/Icon";
import { SiteImage } from "@/components/SiteImage";
import { ZelligeStar } from "@/components/moroccan";
import { HeroStats } from "@/components/b2b/HeroStats";
import { PartnerBand } from "@/components/b2b/PartnerBand";
import { cmsPageMetadata } from "@/lib/page-seo";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ProofCard } from "@/components/cards";
import { CarvedDivider } from "@/components/motion/CarvedDivider";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { FaqSection } from "@/components/FaqSection";
import { CtaBand } from "@/components/CtaBand";
import { AUDIENCES, PARTNER_PROCESS } from "@/content/b2b";
import { TESTIMONIALS, TRADE_FAQS } from "@/content/home";
import { PARTNER_HREF, RFQ_HREF, TRUST_POINTS } from "@/lib/company";
import { en } from "@/i18n/dictionaries/en";

export const generateMetadata = cmsPageMetadata({
  title: "B2B Travel Morocco | DMC & Ground Handler",
  description:
    "B2B travel in Morocco: DMC and ground handling for travel agencies, tour operators, advisors, groups and MICE. Net rates, white-label and 24/7 support.",
  path: "/b2b",
});

export default function B2BPage() {
  return (
    <>
      <PageHero
        eyebrow="B2B & DMC"
        title="A Morocco DMC built for the travel trade"
        standfirst="We work only with travel professionals. You keep the client; we design, cost and operate everything on the ground in Morocco."
        imageKey="d7-dmc-covered-souk"
        trail={[{ href: "/b2b", label: "B2B & DMC" }]}
        below={<HeroStats badges={["Net rates", "White-label", "One ops contact", "Trade only"]} />}
      >
        <ButtonLink href={RFQ_HREF} tone="dark" arrow className="shine">
          {en.cta.b2bQuote}
        </ButtonLink>
        <ButtonLink href={PARTNER_HREF} variant="secondary" tone="dark" icon={<Handshake aria-hidden="true" size={18} />}>
          {en.cta.partner}
        </ButtonLink>
      </PageHero>

      <Section tone="sand" aria-labelledby="audiences">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="audiences" eyebrow="Who we work with" title="Choose your business">
            Each page explains what we offer, how we work and answers the questions your team will ask.
          </SectionHeading>
          <ButtonLink href={PARTNER_HREF} variant="secondary" arrow>
            {en.cta.partner}
          </ButtonLink>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCES.map((a, i) => (
            <Reveal as="li" key={a.slug} delay={(i % 4) * 0.07}>
              <Link href={`/b2b/${a.slug}`} className="card-lift group relative block h-full overflow-hidden rounded-card bg-midnight text-sand shadow-raised">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <SiteImage imageKey={a.heroImage} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="card-img object-cover" />
                  <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-midnight via-midnight/45 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="icon-pop grid size-11 place-items-center rounded-full border border-gold/50 bg-midnight/50 text-gold backdrop-blur-sm">
                    <Icon name={a.icon} size={20} />
                  </span>
                  <h3 className="t-h3 mt-4 text-sand">{a.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-sand/80">{a.menuBlurb}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-gold">
                    Explore <ArrowRight aria-hidden="true" size={16} className="arrow-slide" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
          <Reveal as="li" delay={0.21}>
            <Link
              href={PARTNER_HREF}
              className="shine card-lift group surface-deep zellige-bg relative flex h-full min-h-[22rem] flex-col justify-between overflow-hidden rounded-card bg-terracotta-600 p-7 text-white"
            >
              <ZelligeStar spin className="pointer-events-none absolute -top-16 -right-16 size-56 text-white/20" />
              <span className="grid size-12 place-items-center rounded-full bg-white/15">
                <Handshake aria-hidden="true" size={22} />
              </span>
              <span>
                <span className="block font-display text-[1.75rem] leading-tight">{en.cta.partner}</span>
                <span className="mt-2 block text-sm text-white/85">Net rates, white-label service and one ops contact.</span>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
                  Open a trade account <ArrowRight aria-hidden="true" size={16} className="arrow-slide" />
                </span>
              </span>
            </Link>
          </Reveal>
        </ul>
      </Section>

      <PartnerBand title="Why agencies and operators work with us." />

      <Section tone="white" aria-labelledby="process">
        <SectionHeading id="process" eyebrow="How partnership works" title="From brief to departure" align="center" />
        <ProcessTimeline steps={PARTNER_PROCESS} />
      </Section>

      <Section tone="sand" aria-labelledby="proof">
        <CarvedDivider className="mb-14" />
        <SectionHeading id="proof" eyebrow="Proof" title="What partners can count on" highlight="count" align="center" />
        <ul className="swipe-row mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_POINTS.filter((p) => p.value !== null).map((p, i) => (
            <Reveal as="li" key={p.caption} delay={i * 0.08}>
              <ProofCard kind="figure" value={p.value!} prefix={p.prefix} suffix={p.suffix} caption={p.caption} />
            </Reveal>
          ))}
          <Reveal as="li" delay={0.24}>
            <ProofCard kind="quote" {...TESTIMONIALS[0]!} />
          </Reveal>
        </ul>
      </Section>

      <FaqSection eyebrow="Trade FAQ" heading="Questions from the trade" faqs={TRADE_FAQS} />
      <CtaBand />
    </>
  );
}
