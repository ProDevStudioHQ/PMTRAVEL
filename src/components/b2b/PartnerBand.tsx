import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import { Container } from "@/components/Container";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { ZelligeStar, highlight } from "@/components/moroccan";
import { PARTNER_BENEFITS } from "@/content/home";
import { LOGIN_HREF, PARTNER_HREF } from "@/lib/company";
import { en } from "@/i18n/dictionaries/en";

/**
 * The partner programme band on the B2B pages: why open a trade account, with
 * the two partner actions (apply, log in). Dark, zellige, a slow star and a
 * drifting gold glow.
 */
export function PartnerBand({ title = "Open a trade account and sell Morocco like a local." }: { title?: string }) {
  return (
    <section aria-labelledby="partner-band" className="on-dark surface-deep zellige-bg relative overflow-hidden bg-indigo text-sand">
      <ZelligeStar spin className="pointer-events-none absolute -bottom-40 -left-40 size-[30rem] text-gold/20" />
      <div aria-hidden="true" className="aurora pointer-events-none absolute -top-1/3 -right-40 size-[38rem] rounded-full" />
      <Container className="section-y relative">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow eyebrow-on-dark">Partner programme</p>
            <h2 id="partner-band" className="mt-5 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] font-medium text-sand">
              {highlight(title)}
            </h2>
            <p className="mt-6 max-w-xl text-lg text-sand/80">
              Partners get net rates, white-label documents, fast quotes and one ops contact for every file. Applying is free.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href={PARTNER_HREF}
                className="shine group inline-flex min-h-12 items-center gap-2 rounded-full bg-gold px-7 text-[0.9375rem] font-semibold text-midnight transition-colors hover:bg-sand"
              >
                {en.cta.partner}
                <ArrowRight aria-hidden="true" size={18} className="arrow-slide" />
              </Link>
              <Link
                href={LOGIN_HREF}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-sand/40 px-6 text-[0.9375rem] font-medium text-sand transition-colors hover:bg-sand hover:text-midnight"
              >
                <Lock aria-hidden="true" size={16} /> Partner login
              </Link>
            </div>
          </Reveal>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {PARTNER_BENEFITS.slice(0, 6).map((b, i) => (
              <Reveal as="li" key={b.title} delay={0.08 * i}>
                <div className="pro-tile group h-full rounded-2xl border border-sand/12 bg-sand/[0.05] p-5 backdrop-blur-sm">
                  <span className="icon-pop grid size-11 place-items-center rounded-xl bg-gold/15 text-gold">
                    <Icon name={b.icon} size={20} />
                  </span>
                  <p className="mt-4 font-display text-lg font-semibold text-sand">{b.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-sand/70">{b.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
