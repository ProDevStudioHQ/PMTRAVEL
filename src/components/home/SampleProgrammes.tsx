import Link from "next/link";
import { ArrowRight, CalendarDays, Check, Users } from "lucide-react";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { SiteImage } from "@/components/SiteImage";
import { Reveal } from "@/components/motion/Reveal";
import { SAMPLE_PROGRAMMES } from "@/content/sample-programmes";
import { RFQ_HREF } from "@/lib/company";

const nights = (n: number) => `${n} night${n === 1 ? "" : "s"}`;

/** Home: one sample programme card per experience (data: src/content/sample-programmes.ts). */
export function SampleProgrammes({ eyebrow, title }: { eyebrow?: string | null; title?: string | null }) {
  return (
    <Section tone="white" aria-labelledby="programmes">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading id="programmes" eyebrow={eyebrow ?? "Sample programmes"} title={title ?? "Ready-to-sell programmes by experience"}>
          Starting points your clients will love. Each one is adapted to your dates, group and budget, and costed at net rates.
        </SectionHeading>
        <Link href="/experiences" className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-terracotta-700">
          All experiences <ArrowRight aria-hidden="true" size={16} className="arrow-slide" />
        </Link>
      </div>

      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SAMPLE_PROGRAMMES.map((p, i) => (
          <Reveal as="li" key={p.slug} delay={(i % 3) * 0.08}>
            <article className="card-lift group flex h-full flex-col overflow-hidden rounded-card border border-line bg-ivory shadow-raised">
              <Link href={`/experiences/${p.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-clay" tabIndex={-1} aria-hidden="true">
                <SiteImage imageKey={p.imageKey} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="card-img object-cover" />
                <span className="absolute top-4 left-4 z-[3] rounded-full bg-ivory/95 px-3 py-1 text-xs font-semibold tracking-wide text-ink uppercase shadow-raised">{p.name}</span>
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="t-h3 text-ink">
                  <Link href={`/experiences/${p.slug}`} className="hover:text-terracotta-700">
                    {p.title}
                  </Link>
                </h3>
                <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays aria-hidden="true" size={16} className="text-terracotta-700" />
                    {p.days} days / {nights(p.nights)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users aria-hidden="true" size={16} className="text-terracotta-700" />
                    From {p.minPax} traveller{p.minPax === 1 ? "" : "s"}
                  </span>
                </p>
                <ul className="mt-5 space-y-2.5">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex gap-2.5 text-[0.9375rem] text-ink">
                      <Check aria-hidden="true" size={18} strokeWidth={2} className="mt-0.5 shrink-0 text-zellige" />
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-7">
                  <Link
                    href={`${RFQ_HREF}?product=${encodeURIComponent(`${p.name}: ${p.title}`)}`}
                    className="btn-glow shine group/btn inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium text-white"
                  >
                    Request this programme
                    <ArrowRight aria-hidden="true" size={16} className="transition-transform group-hover/btn:translate-x-1" />
                    <span className="sr-only">: {p.title}</span>
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
