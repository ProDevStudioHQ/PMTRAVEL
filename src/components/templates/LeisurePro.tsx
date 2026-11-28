import Link from "next/link";
import { ArrowRight, Check, Handshake, Mail } from "lucide-react";
import { ButtonLink } from "@/components/Button";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Icon } from "@/components/Icon";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { FaqSection } from "@/components/FaqSection";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { QUICK_QUOTE_FIELDS } from "@/components/forms/configs";
import { PartnerBand } from "@/components/b2b/PartnerBand";
import { PARTNER_PROCESS } from "@/content/b2b";
import { CATEGORY_PRO, SECTION_PRO } from "@/content/leisure-pro";
import { COMPANY, PARTNER_HREF, RFQ_HREF } from "@/lib/company";

/** Hero buttons on the Tours / Experiences pages: the B2B email first, then the quote (business request, 2026-11-28). */
export function HeroContactButtons({ subject, quoteHref }: { subject: string; quoteHref: string }) {
  return (
    <>
      <a
        href={`mailto:${COMPANY.email.b2b}?subject=${encodeURIComponent(subject)}`}
        className="btn-glow shine group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.9375rem] leading-none font-medium text-white"
      >
        <Mail aria-hidden="true" size={18} />
        <span className="notranslate" translate="no">
          {COMPANY.email.b2b}
        </span>
      </a>
      <ButtonLink href={quoteHref} variant="secondary" tone="dark" arrow>
        Request a quote
      </ButtonLink>
    </>
  );
}

/**
 * The trade content under the programme list on /tours, /experiences and every
 * category page: what we arrange (category), why sell with us, how it works,
 * the partner band, FAQ and a quick quote form. Copy: src/content/leisure-pro.ts.
 */
export function LeisurePro({ sectionKey, categorySlug, name }: { sectionKey: "tours" | "experiences"; categorySlug?: string; name: string }) {
  const section = SECTION_PRO[sectionKey];
  const category = categorySlug ? CATEGORY_PRO[categorySlug] : undefined;
  const faqs = [...(category?.faqs ?? []), ...section.faqs];
  const idPrefix = `pro-${sectionKey}${categorySlug ? `-${categorySlug}` : ""}`;
  const mailto = `mailto:${COMPANY.email.b2b}?subject=${encodeURIComponent(`${name} — Morocco programme request`)}`;

  return (
    <>
      {category ? (
        <Section tone="white" aria-labelledby={`${idPrefix}-what`}>
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading id={`${idPrefix}-what`} eyebrow={name} title="What we arrange for your clients" highlight="clients">
                {category.lead}
              </SectionHeading>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={mailto} className="btn-glow shine group inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-[0.9375rem] font-medium text-white">
                  <Mail aria-hidden="true" size={18} />
                  <span className="notranslate" translate="no">{COMPANY.email.b2b}</span>
                </a>
                <ButtonLink href="#pro-quote" variant="secondary" arrow>
                  Request a quote
                </ButtonLink>
              </div>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {category.points.map((point, i) => (
                <Reveal as="li" key={point} delay={(i % 2) * 0.08}>
                  <div className="pro-card flex h-full gap-4 rounded-2xl border border-line bg-ivory p-5">
                    <span className="icon-pop grid size-9 shrink-0 place-items-center rounded-full bg-terracotta-600/10 text-terracotta">
                      <Check aria-hidden="true" size={18} strokeWidth={2} />
                    </span>
                    <span className="text-[0.9875rem] leading-relaxed text-ink">{point}</span>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </Section>
      ) : null}

      {/* Why sell with us */}
      <Section tone={category ? "sand" : "white"} aria-labelledby={`${idPrefix}-why`}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id={`${idPrefix}-why`} eyebrow={section.eyebrow} title={section.title} highlight={section.highlight}>
            {section.intro}
          </SectionHeading>
          <ButtonLink href={PARTNER_HREF} variant="secondary" icon={<Handshake aria-hidden="true" size={18} />}>
            Become a partner
          </ButtonLink>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {section.points.map((point, i) => (
            <Reveal as="li" key={point.title} delay={(i % 3) * 0.08}>
              <div className="pro-card group relative h-full overflow-hidden rounded-card border border-line bg-ivory p-7 shadow-raised">
                <span aria-hidden="true" className="pro-bar absolute inset-x-0 top-0 h-1 bg-linear-to-r from-terracotta-600 via-gold to-terracotta-600" />
                <div className="flex items-start justify-between">
                  <span className="icon-pop grid size-12 place-items-center rounded-xl bg-terracotta-600/10 text-terracotta">
                    <Icon name={point.icon} />
                  </span>
                  <span aria-hidden="true" className="tabular font-display text-3xl font-semibold text-ink/10">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-[1.4rem] leading-snug font-semibold text-ink">{point.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{point.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* How it works */}
      <Section tone={category ? "white" : "sand"} aria-labelledby={`${idPrefix}-process`}>
        <SectionHeading id={`${idPrefix}-process`} eyebrow="How it works" title="From your brief to a trip on the road" align="center" highlight="road" />
        <ProcessTimeline steps={PARTNER_PROCESS} />
      </Section>

      <PartnerBand />

      <FaqSection heading={`${name}: questions from the trade`} faqs={faqs} />

      {/* Quick quote */}
      <Section tone="white" id="pro-quote" aria-labelledby={`${idPrefix}-quote`} className="scroll-mt-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id={`${idPrefix}-quote`} eyebrow="Request a quote" title="Send us your brief">
              Dates, pax, service level and the client profile. We reply within 24 hours with a costed proposal at net rates. For more detail, use{" "}
              <Link href={RFQ_HREF} className="text-terracotta-700 underline underline-offset-4">
                the full quote form
              </Link>
              .
            </SectionHeading>
            <a href={mailto} className="pro-card group mt-10 flex items-center gap-4 rounded-2xl border border-gold/50 bg-sand p-5">
              <span className="icon-pop grid size-12 shrink-0 place-items-center rounded-full bg-terracotta-600 text-white">
                <Mail aria-hidden="true" size={20} />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-lg font-semibold text-ink">Email the B2B desk</span>
                <span className="notranslate block truncate text-sm text-muted" translate="no">{COMPANY.email.b2b}</span>
              </span>
              <ArrowRight aria-hidden="true" size={18} className="arrow-slide ml-auto shrink-0 text-terracotta-700" />
            </a>
          </div>
          <div className="rounded-card border border-line bg-sand p-6 sm:p-10 lg:col-span-8">
            <EnquiryForm
              kind="quote"
              idPrefix={idPrefix}
              fields={QUICK_QUOTE_FIELDS}
              defaults={{ product: name }}
              submitLabel="Send Your Brief"
              successTitle="Brief received"
              successBody="Our operations team is on it. Expect a costed proposal within 24 hours for standard requests."
            />
          </div>
        </div>
      </Section>
    </>
  );
}
