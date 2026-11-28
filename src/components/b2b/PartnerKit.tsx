import { Check, FileText } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

/**
 * "What lands in your inbox": a stylised partner proposal whose checklist
 * ticks in one line at a time. Decorative skeleton lines are aria-hidden.
 */
const KIT = [
  "Day-by-day programme, costed at net rates",
  "Clear inclusions, options and written terms",
  "Itinerary and vouchers in your brand (white-label)",
  "Written confirmation of every service",
  "One named ops contact on WhatsApp",
  "24/7 assistance while your clients travel",
];

export function PartnerKit({ audienceName }: { audienceName: string }) {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div aria-hidden="true" className="absolute inset-0 translate-y-3 rounded-card border border-gold/30 bg-sand-2 sm:translate-x-4 sm:translate-y-4 sm:rotate-3" />
      <Reveal className="relative">
        <div className="float-y rounded-card border border-line bg-ivory p-7 shadow-overlay">
          <div className="flex items-center gap-3 border-b border-line pb-5">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-terracotta-600 text-white">
              <FileText aria-hidden="true" size={20} />
            </span>
            <div className="min-w-0">
              <p className="text-xs tracking-wide text-muted uppercase">Partner proposal</p>
              <p className="truncate font-display text-lg font-semibold text-ink">{audienceName} · Morocco</p>
            </div>
            <span className="ml-auto shrink-0 rounded-full border border-gold/60 px-3 py-1 text-xs font-medium text-gold-700">Net rates</span>
          </div>
          <div aria-hidden="true" className="mt-5 space-y-2">
            <div className="skeleton-line h-2 w-11/12 rounded-full" />
            <div className="skeleton-line h-2 w-8/12 rounded-full" />
          </div>
          <ul className="mt-6 space-y-3">
            {KIT.map((line, i) => (
              <Reveal as="li" key={line} delay={0.25 + i * 0.12} className="flex items-start gap-3 text-[0.9375rem] text-ink">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold text-midnight">
                  <Check aria-hidden="true" size={13} strokeWidth={3} />
                </span>
                {line}
              </Reveal>
            ))}
          </ul>
        </div>
      </Reveal>
    </div>
  );
}
