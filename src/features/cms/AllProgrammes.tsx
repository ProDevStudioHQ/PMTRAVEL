import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { ProgrammeCard } from "@/features/cms/ProgrammeCard";
import { TourFinder, type TourItem } from "@/features/cms/TourFinder";
import { Unavailable } from "@/features/cms/Unavailable";
import { EXPERIENCES } from "@/content/leisure";
import { getTours, programmeCategorySlugs } from "@/lib/cms";

/**
 * Every published CRM programme with search, filters and sorting (/tours).
 * Experiences come first in the filter, in the site's order, then any other
 * category the CRM uses.
 */
export async function AllProgrammes() {
  const tours = await getTours();

  if (tours !== null && tours.length === 0) {
    return (
      <Section tone="white" aria-labelledby="all-programmes">
        <SectionHeading id="all-programmes" eyebrow="Programmes" title="All programmes" />
        <div role="status" className="mt-10 rounded-card border border-dashed border-gold/60 bg-sand p-8">
          <p className="t-h3">Programmes coming soon</p>
          <p className="mt-2 max-w-2xl text-muted">Our programmes are being prepared. Tell us what your clients need and we will build it for you.</p>
        </div>
      </Section>
    );
  }

  const categoryNames = new Map<string, string>();
  const regions = new Set<string>();
  const currencies = new Set<string>();
  const items: TourItem[] = (tours ?? []).map((p) => {
    for (const c of [p.category, ...(p.categories ?? [])]) categoryNames.set(c.slug, c.name);
    p.route.forEach((r) => regions.add(r));
    if (p.price) currencies.add(p.price.currency);
    return {
      key: `${p.section}:${p.slug}`,
      title: p.title,
      haystack: [p.title, p.subtitle, p.shortDescription, p.category.name, ...(p.categories ?? []).map((c) => c.name), ...p.route].filter(Boolean).join(" ").toLowerCase(),
      categories: programmeCategorySlugs(p),
      regions: p.route,
      days: p.durationDays,
      price: p.price?.from ?? null,
      featured: p.isFeatured,
      updatedAt: p.updatedAt,
      card: <ProgrammeCard programme={p} />,
    };
  });

  const order = EXPERIENCES.map((e) => e.slug);
  const categories = [...categoryNames]
    .sort(([a, an], [b, bn]) => {
      const ia = order.indexOf(a);
      const ib = order.indexOf(b);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || an.localeCompare(bn);
    })
    .map(([value, label]) => ({ value, label }));

  return (
    <Section tone="white" aria-labelledby="all-programmes">
      <SectionHeading id="all-programmes" eyebrow="Programmes" title="All programmes">
        Every programme published by our team. Search, filter by experience, destination, duration or price, and open one for the day-by-day plan.
      </SectionHeading>
      <div className="mt-10">
        {tours === null ? (
          <Unavailable />
        ) : (
          <TourFinder items={items} categories={categories} regions={[...regions].sort()} currency={currencies.size === 1 ? [...currencies][0]! : null} />
        )}
      </div>
    </Section>
  );
}
