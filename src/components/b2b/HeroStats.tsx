import { Counter } from "@/components/motion/Counter";

/**
 * Glass stat strip under a B2B hero: badges for the page's specialities,
 * then four trade promises that count up. Figures are the brief's claims only.
 */
const STATS = [
  { value: 24, suffix: "h", caption: "Costed quotes" },
  { value: 200, suffix: "+", caption: "Pax per group" },
  { value: 5, suffix: "", caption: "Team languages" },
  { value: 24, suffix: "/7", caption: "On-trip assistance" },
];

/** Badges fade up one after another, just after the hero buttons. */
const BADGE_DELAYS = ["delay-4", "delay-5", "delay-6", "delay-7"];

export function HeroStats({ badges = [] }: { badges?: string[] }) {
  return (
    <div>
      {badges.length ? (
        <ul className="flex flex-wrap gap-2">
          {badges.map((b, i) => (
            <li
              key={b}
              className={`fade-up rounded-full border border-gold/45 bg-midnight/40 px-4 py-1.5 text-xs font-medium tracking-wide text-gold uppercase backdrop-blur-sm ${BADGE_DELAYS[i] ?? BADGE_DELAYS.at(-1)}`}
            >
              {b}
            </li>
          ))}
        </ul>
      ) : null}
      <dl className="mt-6 grid grid-cols-2 overflow-hidden rounded-2xl border border-sand/15 bg-midnight/45 backdrop-blur-md sm:grid-cols-4">
        {STATS.map((s, i) => (
          <div
            key={s.caption}
            className={`flex flex-col border-sand/15 px-5 py-5 sm:px-6 ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t sm:border-t-0" : ""} ${i === 2 ? "sm:border-l" : ""}`}
          >
            <dt className="order-2 mt-2 text-xs tracking-wide text-sand/70 uppercase">{s.caption}</dt>
            <dd className="font-display text-[clamp(1.875rem,3vw,2.5rem)] leading-none font-semibold text-sand">
              <Counter value={s.value} suffix={s.suffix} />
              <span className="sr-only"> </span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
