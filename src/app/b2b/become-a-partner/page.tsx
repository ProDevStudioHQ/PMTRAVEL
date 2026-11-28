import Link from "next/link";
import { Lock } from "lucide-react";
import { cmsPageMetadata } from "@/lib/page-seo";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Icon } from "@/components/Icon";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { PARTNER_FIELDS } from "@/components/forms/configs";
import { FaqSection } from "@/components/FaqSection";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { HeroStats } from "@/components/b2b/HeroStats";
import { PartnerKit } from "@/components/b2b/PartnerKit";
import { PARTNER_BENEFITS } from "@/content/home";
import { COMPANY, LOGIN_HREF, PARTNER_HREF } from "@/lib/company";

export const generateMetadata = cmsPageMetadata({
  title: "Become a Partner | Morocco DMC Trade Account",
  description:
    "Become a PM Travel Agency partner: open a trade account for net Morocco rates, white-label service, fast quotes, fam trips and a dedicated ops contact.",
  path: PARTNER_HREF,
});

const PARTNER_FAQS = [
  { question: "Who can become a partner?", answer: "Travel agencies, tour operators, travel advisors, MICE and event agencies, and corporate travel buyers. We work only with the travel trade." },
  { question: "Do you organise fam trips and site inspections?", answer: "Yes. We organise fam trips and site inspections for partners so your team can see the hotels, camps and experiences before selling them." },
  { question: "What happens after I apply?", answer: "We review your application, contact you to understand your clients and markets, then share our partner terms and rates." },
];

const APPLY_STEPS = [
  { title: "Apply online", body: "Tell us about your business, your markets and the clients you send to Morocco." },
  { title: "Meet your contact", body: "We get in touch to understand your needs and introduce your dedicated ops contact." },
  { title: "Receive partner terms", body: "Net rates, white-label options and written terms, shared with your team." },
  { title: "Send your first brief", body: "A costed, day-by-day proposal comes back within 24 hours for standard requests." },
];

export default function BecomeAPartnerPage() {
  return (
    <>
      <PageHero
        eyebrow="Become a Partner"
        title="Open a trade account with your Morocco ground partner"
        standfirst="Net rates, white-label service, fast proposals and one local team. Tell us about your business and we will share our partner terms."
        imageKey="d8-dmc-jemaa-el-fnaa-sunset"
        trail={[
          { href: "/b2b", label: "B2B & DMC" },
          { href: PARTNER_HREF, label: "Become a Partner" },
        ]}
        below={<HeroStats badges={["Free to apply", "Net rates", "White-label", "Fam trips"]} />}
      >
        <ButtonLink href="#apply" tone="dark" arrow className="shine">
          Apply now
        </ButtonLink>
        <ButtonLink href={LOGIN_HREF} variant="secondary" tone="dark" icon={<Lock aria-hidden="true" size={16} />}>
          Partner login
        </ButtonLink>
      </PageHero>

      <Section tone="sand" aria-labelledby="benefits">
        <SectionHeading id="benefits" eyebrow="Partner benefits" title="What you get as a partner" />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PARTNER_BENEFITS.map((b, i) => (
            <Reveal as="li" key={b.title} delay={(i % 4) * 0.07}>
              <div className="pro-card group relative h-full overflow-hidden rounded-card border border-line bg-ivory p-7 shadow-raised">
                <span aria-hidden="true" className="pro-bar absolute inset-x-0 top-0 h-1 bg-linear-to-r from-terracotta-600 via-gold to-terracotta-600" />
                <span className="icon-pop grid size-12 place-items-center rounded-xl bg-terracotta-600/10 text-terracotta">
                  <Icon name={b.icon} />
                </span>
                <h3 className="mt-5 font-display text-[1.35rem] leading-snug font-semibold text-ink">{b.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{b.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="midnight" aria-labelledby="steps">
        <SectionHeading id="steps" eyebrow="How it works" title="From application to first file" align="center" onDark />
        <ProcessTimeline steps={APPLY_STEPS} onDark />
      </Section>

      <Section tone="white" aria-labelledby="kit">
        <div className="grid items-center gap-14 lg:grid-cols-2 [&>*]:min-w-0">
          <SectionHeading id="kit" eyebrow="Your partner kit" title="Every brief comes back ready to sell">
            A costed proposal with clear inclusions, in your brand if you wish. Add your margin and send it to your client the same day.
          </SectionHeading>
          <PartnerKit audienceName="Your agency" />
        </div>
      </Section>

      <Section tone="sand" id="apply" aria-labelledby="apply-title" className="scroll-mt-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="apply-title" eyebrow="Partner application" title="Apply for a partner account">
              Tell us about your business. We reply by email from {COMPANY.email.b2b}.
            </SectionHeading>
            <p className="mt-8 text-sm text-muted">
              Already a partner?{" "}
              <Link href={LOGIN_HREF} className="font-medium text-terracotta-700 underline underline-offset-4">
                Log in to your account
              </Link>
            </p>
          </div>
          <div className="rounded-card border border-line bg-ivory p-6 shadow-raised sm:p-10 lg:col-span-8">
            <EnquiryForm
              kind="partner"
              fields={PARTNER_FIELDS}
              submitLabel="Join Our Partner Network"
              successTitle="Application received"
              successBody="Thank you. Our partnerships team will review it and contact you with our partner terms."
            />
          </div>
        </div>
      </Section>

      <FaqSection heading="Partnership questions" faqs={PARTNER_FAQS} />
    </>
  );
}
