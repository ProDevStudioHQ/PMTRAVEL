import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight, Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { MapEmbed } from "@/components/MapEmbed";
import { WhatsappIcon } from "@/components/Icon";
import { mailHref, telHref } from "@/lib/site-layout";
import { cmsPageMetadata } from "@/lib/page-seo";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { IconTile } from "@/components/cards";
import { SiteImage } from "@/components/SiteImage";
import { CtaBand } from "@/components/CtaBand";
import { COMPANY, CREDENTIALS, PARTNER_HREF, RFQ_HREF, addressOneLine } from "@/lib/company";
import type { IconName } from "@/components/Icon";
import { en } from "@/i18n/dictionaries/en";

export const generateMetadata = cmsPageMetadata({
  title: "Company Presentation | Marrakech DMC & Ground Handler",
  description:
    "About PM Travel Agency by Prestige Majestic Projects & Events: a Marrakech-based Morocco DMC working only with travel agencies, operators and MICE planners.",
  path: "/about",
});

const PRINCIPLES: { icon: IconName; title: string; body: string }[] = [
  { icon: "store", title: "Trade only", body: "We do not sell to travellers. Our clients are the agencies, operators and planners who do." },
  { icon: "map", title: "Run from Marrakech", body: "Operations are run from our office in Marrakech — not remotely, not through a third party." },
  { icon: "layers", title: "Your brand first", body: "White-label by default when you need it. The client relationship stays with you." },
  { icon: "clipboard-check", title: "Everything in writing", body: "Clear inclusions, written confirmations and no service presented as confirmed before it is." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Company presentation"
        title="A Marrakech DMC that works for the travel trade"
        standfirst={`${COMPANY.legalLine}: Morocco programmes designed, contracted and operated by one local team.`}
        imageKey="e16-ben-youssef-madrasa"
        trail={[{ href: "/about", label: "Company Presentation" }]}
      >
        <ButtonLink href={PARTNER_HREF} tone="dark" arrow>
          {en.cta.partner}
        </ButtonLink>
      </PageHero>

      <Section tone="sand" aria-labelledby="story">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionHeading id="story" eyebrow="Who we are" title="Your ground partner in Morocco">
              <div className="space-y-4">
                <p>
                  PM Travel Agency is the travel division of {COMPANY.parent}. We are a Destination Management Company and ground handler based in Marrakech,
                  working business to business with travel agencies, tour operators, travel advisors, MICE planners and corporate buyers.
                </p>
                <p>
                  Our partners sell Morocco. We design the programme with them, contract the hotels, riads, camps, guides and transport, and operate everything on
                  the ground — from the first airport welcome to the last transfer.
                </p>
                <p>Our team works in {COMPANY.languages.join(", ").replace(/, ([^,]*)$/, " and $1")}.</p>
              </div>
            </SectionHeading>
          </div>
          <Reveal className="relative aspect-[4/5] overflow-hidden rounded-card lg:col-span-6">
            <SiteImage imageKey="d3-mice-bahia-palace" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </Reveal>
        </div>
      </Section>

      <Section tone="white" aria-labelledby="principles">
        <SectionHeading id="principles" eyebrow="How we work" title="Four principles behind every file" />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.06}>
              <IconTile icon={p.icon} title={p.title} body={p.body} />
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="midnight" aria-labelledby="facts">
        <SectionHeading id="facts" eyebrow="Company details" title="The facts" onDark />
        <dl className="mt-12 grid gap-px overflow-hidden rounded-card border border-sand/10 bg-sand/10 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Company", value: COMPANY.legalLine },
            { label: "Office", value: addressOneLine },
            // TODO(business): licence number and year founded appear once set in src/lib/company.ts.
            ...(CREDENTIALS.licenceNumber ? [{ label: "Licence number", value: CREDENTIALS.licenceNumber, placeholder: false }] : []),
            ...(CREDENTIALS.yearFounded ? [{ label: "Operating since", value: String(CREDENTIALS.yearFounded), placeholder: false }] : []),
          ].map((f) => (
            <div key={f.label} className="bg-midnight p-6">
              <dt className="text-xs tracking-[0.2em] text-gold uppercase">{f.label}</dt>
              <dd className={`mt-3 ${f.placeholder ? "text-terracotta-300" : "text-sand"}`}>{f.value}</dd>
            </div>
          ))}
        </dl>
        {/* CONTENT NEEDED: team section with real, named people who have agreed to be shown, and photos of the office. */}
        <p className="mt-8 text-sm text-sand/70">
          Photography on this site is licensed destination scenery, credited on our{" "}
          <Link href="/gallery#credits" className="text-sand underline decoration-gold underline-offset-4">
            gallery page
          </Link>
          .
        </p>
      </Section>

      <Section tone="sand" aria-labelledby="reach-us">
        <SectionHeading id="reach-us" eyebrow="Contact & location" title="Reach our Marrakech office">
          One team for quotes, operations and partners. Write, call or WhatsApp us — or visit the office.
        </SectionHeading>
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <ul className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            <ContactCard i={0} icon={<Mail aria-hidden="true" size={20} />} label="B2B / Travel trade" href={mailHref(COMPANY.email.b2b)} value={COMPANY.email.b2b} note="Quotes, net rates and partner requests" />
            <ContactCard i={1} icon={<Mail aria-hidden="true" size={20} />} label="General contact" href={mailHref(COMPANY.email.general)} value={COMPANY.email.general} note="Everything else" />
            <ContactCard i={2} icon={<WhatsappIcon size={20} />} label="Mobile / WhatsApp" href={COMPANY.whatsapp.url} external value={COMPANY.phone.mobile.display} note="Fastest reply, also while clients travel" />
            <ContactCard i={3} icon={<Phone aria-hidden="true" size={20} />} label="Landline" href={telHref(COMPANY.phone.landline.tel)} value={COMPANY.phone.landline.display} note="Office line during opening hours" />
            <Reveal as="li" delay={0.24} className="sm:col-span-2">
              <div className="h-full rounded-card border border-line bg-ivory p-6 shadow-[0_1px_0_rgb(11_20_38/0.04)]">
                <div className="flex items-center gap-4">
                  <IconBox>
                    <Clock aria-hidden="true" size={20} />
                  </IconBox>
                  <div>
                    <p className="text-xs font-medium tracking-[0.18em] text-muted uppercase">Opening hours</p>
                    <p className="text-sm text-muted">{COMPANY.timezone}</p>
                  </div>
                </div>
                <dl className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {COMPANY.hours.map((h) => (
                    <div key={h.days} className={`rounded-xl px-4 py-3 ${h.opens ? "bg-sand" : "bg-sand-2"}`}>
                      <dt className="text-sm text-muted">{h.days}</dt>
                      <dd className={`mt-0.5 font-medium ${h.opens ? "text-ink" : "text-muted"}`}>{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </ul>

          <Reveal delay={0.1} className="relative flex min-w-0 flex-col lg:col-span-5">
            <MapEmbed className="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[22rem]" />
            <div className="on-dark mt-4 lg:pointer-events-none lg:absolute lg:inset-x-6 lg:bottom-6 lg:mt-0">
              <div className="pointer-events-auto flex items-start gap-4 rounded-card bg-navy/95 p-5 text-sand shadow-overlay backdrop-blur-md">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gold/15 text-gold">
                  <MapPin aria-hidden="true" size={20} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-lg leading-tight">{COMPANY.name}</p>
                  <p className="mt-1 text-sm text-sand/75">{addressOneLine}</p>
                  <a href={COMPANY.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold underline-offset-4 hover:underline">
                    <Navigation aria-hidden="true" size={16} /> Get directions
                    <span className="sr-only"> (opens Google Maps in a new tab)</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <CtaBand primaryHref={RFQ_HREF} />
    </>
  );
}

function IconBox({ children }: { children: ReactNode }) {
  return <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy text-gold transition-colors duration-300 group-hover:bg-terracotta-600 group-hover:text-white">{children}</span>;
}

/** One contact card: the whole card is the link. */
function ContactCard({ i, icon, label, value, note, href, external = false }: { i: number; icon: ReactNode; label: string; value: string; note: string; href: string; external?: boolean }) {
  return (
    <Reveal as="li" delay={i * 0.06}>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="group flex h-full flex-col rounded-card border border-line bg-ivory p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-overlay focus-visible:-translate-y-1"
      >
        <span className="flex items-start justify-between gap-4">
          <IconBox>{icon}</IconBox>
          <ArrowUpRight aria-hidden="true" size={18} className="text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-terracotta-700" />
        </span>
        <span className="mt-5 text-xs font-medium tracking-[0.18em] text-muted uppercase">{label}</span>
        <span translate="no" className={`notranslate mt-1 font-display font-medium [overflow-wrap:anywhere] text-ink ${value.includes("@") ? "text-base xl:text-lg" : "text-lg sm:text-xl"}`}>{value}</span>
        <span className="mt-2 text-sm text-muted">{note}</span>
        {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
      </a>
    </Reveal>
  );
}
