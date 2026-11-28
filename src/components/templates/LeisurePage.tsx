import type { ReactNode } from "react";
import { PageHero } from "@/components/PageHero";
import { HeroContactButtons, LeisurePro } from "@/components/templates/LeisurePro";
import { CtaBand } from "@/components/CtaBand";
import { leisureHref, type LeisureProduct } from "@/content/leisure";
import { RFQ_HREF } from "@/lib/company";
import { en } from "@/i18n/dictionaries/en";

/**
 * Template for every /experiences/[slug] and /tours/[slug] page: the hero
 * (eyebrow, title, standfirst, quote button) and the programmes published in
 * the CRM for this category, then the trade content (components/templates/LeisurePro.tsx).
 */
export function LeisurePage({ product, cmsProgrammes, heroMedia }: { product: LeisureProduct; cmsProgrammes?: ReactNode; heroMedia?: ReactNode }) {
  const path = leisureHref(product);
  const hub = product.kind === "experience" ? { href: "/experiences", label: "Experiences" } : { href: "/tours", label: "Tours" };
  const quoteHref = `${RFQ_HREF}?product=${encodeURIComponent(product.name)}`;

  return (
    <>
      <PageHero eyebrow={product.eyebrow} title={product.h1} standfirst={product.standfirst} imageKey={product.heroImage} media={heroMedia} trail={[hub, { href: path, label: product.name }]}>
        <HeroContactButtons subject={`${product.name}: Morocco programme request`} quoteHref={quoteHref} />
      </PageHero>

      {/* Programmes published in the CRM for this category */}
      {cmsProgrammes}

      <LeisurePro sectionKey={product.kind === "experience" ? "experiences" : "tours"} categorySlug={product.slug} name={product.name} />

      <CtaBand
        title={`Request ${product.name.toLowerCase()} for your clients.`}
        body="Send dates, pax and service level. We reply with a costed, day-by-day proposal at net rates."
        primaryLabel={en.cta.requestThis}
        primaryHref={quoteHref}
        whatsappMessage={`Hello, I'd like a quote for ${product.name} in Morocco.`}
      />
    </>
  );
}
