import type { ReactNode } from "react";
import { BadgePercent, FileText, Layers, MessageCircle, Quote } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { ZelligeStar } from "@/components/moroccan";
import { getSite } from "@/lib/cms";
import { getSection } from "@/lib/sections";

const BENEFITS = [
  { icon: BadgePercent, text: "Net B2B rates for every programme" },
  { icon: FileText, text: "Proposals, confirmations and vouchers in one place" },
  { icon: Layers, text: "White-label documents in your brand" },
  { icon: MessageCircle, text: "One named ops contact, 24/7 while clients travel" },
];

/**
 * Split screen for the partner portal pages: navy brand panel on the left
 * (logo, headline, four benefits, a partner quote once one is added in the
 * CRM), white card on the right. Stacks on phones with the card first.
 */
export async function PortalLayout({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  const [site, proof] = await Promise.all([getSite(), getSection("/", "proof")]);
  const quote = proof.hidden ? null : (proof.cards.find((c) => c.title.trim()) ?? null);

  return (
    <section className="grid min-h-[100svh] bg-sand lg:grid-cols-2">
      <div className="on-dark surface-deep zellige-bg relative order-2 overflow-hidden bg-navy px-6 py-14 text-sand sm:px-12 lg:order-1 lg:flex lg:flex-col lg:justify-between lg:px-16 lg:pt-36 lg:pb-14">
        <ZelligeStar spin className="pointer-events-none absolute -right-32 -bottom-32 size-[28rem] text-gold/15" />
        <div className="relative">
          <Logo image={site.settings.logoDark ?? site.settings.logo} />
          <h2 className="fade-up mt-12 max-w-md font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] font-medium text-sand">
            Your B2B portal for <em className="hl">Morocco</em>
          </h2>
          <ul className="mt-10 space-y-4">
            {BENEFITS.map(({ icon: Icon, text }, i) => (
              <li key={text} className={`fade-up delay-${i + 1} flex items-center gap-4`}>
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gold/15 text-gold">
                  <Icon aria-hidden="true" size={18} />
                </span>
                <span className="text-sand/90">{text}</span>
              </li>
            ))}
          </ul>
        </div>
        {quote ? (
          <figure className="glass relative mt-14 rounded-card p-6">
            <Quote aria-hidden="true" size={22} className="text-gold" />
            <blockquote className="mt-3 font-display text-lg leading-snug text-sand">{quote.title}</blockquote>
            {quote.body ? <figcaption className="mt-3 text-sm text-sand/70">{quote.body}</figcaption> : null}
          </figure>
        ) : null}
      </div>

      <div className="order-1 flex items-center justify-center px-4 pt-28 pb-14 sm:px-8 lg:order-2 lg:pt-32">
        <div className="w-full max-w-md rounded-card border border-line bg-white p-7 shadow-overlay sm:p-10">
          <p className="eyebrow">Partner area</p>
          <h1 className="mt-3 font-display text-[2rem] leading-tight font-semibold text-ink">{title}</h1>
          <p className="mt-2 text-muted">{intro}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>
      {/* Marker: hides the layout's closing call-to-action band on portal pages. */}
      <div className="cta-band hidden" aria-hidden="true" />
    </section>
  );
}
