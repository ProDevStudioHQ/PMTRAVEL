"use client";

/**
 * Client Component: search, filter and sort the CRM programmes on /tours.
 *
 * Cards are rendered on the server and passed in as nodes (images and markup
 * never ship as data); this component only decides which to show and in what
 * order. Without JavaScript every card is still in the page.
 */
import { useId, useMemo, useState, type ReactNode } from "react";
import { RotateCcw, Search, SearchX } from "lucide-react";

export type TourItem = {
  key: string;
  title: string;
  /** Lower-cased text searched by the search box. */
  haystack: string;
  categories: string[];
  regions: string[];
  days: number;
  price: number | null;
  featured: boolean;
  updatedAt: string;
  card: ReactNode;
};

type Option = { value: string; label: string };

const DURATIONS: (Option & { test: (d: number) => boolean })[] = [
  { value: "day", label: "Day trip (1 day)", test: (d) => d === 1 },
  { value: "short", label: "2 to 4 days", test: (d) => d >= 2 && d <= 4 },
  { value: "week", label: "5 to 8 days", test: (d) => d >= 5 && d <= 8 },
  { value: "long", label: "9 days or more", test: (d) => d >= 9 },
];

const PRICES: (Option & { test: (p: number | null) => boolean })[] = [
  { value: "u1000", label: "Under 1,000", test: (p) => p !== null && p < 1000 },
  { value: "1000-2500", label: "1,000 to 2,500", test: (p) => p !== null && p >= 1000 && p <= 2500 },
  { value: "o2500", label: "Over 2,500", test: (p) => p !== null && p > 2500 },
  { value: "request", label: "On request / net rates", test: (p) => p === null },
];

const SORTS: (Option & { compare: (a: TourItem, b: TourItem) => number })[] = [
  { value: "featured", label: "Featured first", compare: (a, b) => Number(b.featured) - Number(a.featured) || b.updatedAt.localeCompare(a.updatedAt) },
  { value: "newest", label: "Newest", compare: (a, b) => b.updatedAt.localeCompare(a.updatedAt) },
  { value: "price-asc", label: "Price: low to high", compare: (a, b) => (a.price ?? Infinity) - (b.price ?? Infinity) },
  { value: "price-desc", label: "Price: high to low", compare: (a, b) => (b.price ?? -Infinity) - (a.price ?? -Infinity) },
  { value: "days-asc", label: "Duration: shortest", compare: (a, b) => a.days - b.days },
  { value: "days-desc", label: "Duration: longest", compare: (a, b) => b.days - a.days },
  { value: "az", label: "A to Z", compare: (a, b) => a.title.localeCompare(b.title) },
];

type State = { q: string; category: string; region: string; duration: string; price: string; sort: string };
const EMPTY: State = { q: "", category: "", region: "", duration: "", price: "", sort: "featured" };

const field =
  "min-h-11 w-full rounded-xl border border-line bg-ivory px-3 text-[0.9375rem] text-ink transition-colors focus:border-terracotta-600 focus:outline-none";

export function TourFinder({ items, categories, regions, currency }: { items: TourItem[]; categories: Option[]; regions: string[]; currency: string | null }) {
  const id = useId();
  const [s, setS] = useState<State>(EMPTY);
  const set = (key: keyof State) => (e: { target: { value: string } }) => setS((cur) => ({ ...cur, [key]: e.target.value }));

  const visible = useMemo(() => {
    const q = s.q.trim().toLowerCase();
    const duration = DURATIONS.find((d) => d.value === s.duration);
    const price = PRICES.find((p) => p.value === s.price);
    const sort = SORTS.find((o) => o.value === s.sort) ?? SORTS[0]!;
    return items
      .filter(
        (t) =>
          (!q || q.split(/\s+/).every((word) => t.haystack.includes(word))) &&
          (!s.category || t.categories.includes(s.category)) &&
          (!s.region || t.regions.includes(s.region)) &&
          (!duration || duration.test(t.days)) &&
          (!price || price.test(t.price))
      )
      .sort(sort.compare);
  }, [items, s]);

  const active = s.q || s.category || s.region || s.duration || s.price;
  const priceSuffix = currency ? ` ${currency}` : "";

  return (
    <div>
      <form role="search" onSubmit={(e) => e.preventDefault()} className="rounded-2xl border border-line bg-sand p-4 shadow-raised sm:p-5">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          <label className="relative sm:col-span-2 lg:col-span-2">
            <span className="sr-only">Search programmes</span>
            <Search aria-hidden="true" size={18} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted" />
            <input type="search" value={s.q} onChange={set("q")} placeholder="Search a place, activity or title" className={`${field} pl-10`} />
          </label>
          <Select id={`${id}-cat`} label="Experience" value={s.category} onChange={set("category")} all="All experiences" options={categories} />
          <Select id={`${id}-region`} label="Destination" value={s.region} onChange={set("region")} all="All destinations" options={regions.map((r) => ({ value: r, label: r }))} />
          <Select id={`${id}-days`} label="Duration" value={s.duration} onChange={set("duration")} all="Any duration" options={DURATIONS} />
          <Select
            id={`${id}-price`}
            label="Price"
            value={s.price}
            onChange={set("price")}
            all="Any price"
            options={PRICES.map((p) => ({ value: p.value, label: p.value === "request" ? p.label : `${p.label}${priceSuffix}` }))}
          />
        </div>
      </form>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p aria-live="polite" className="text-sm text-muted">
          Showing <span className="tabular font-semibold text-ink">{visible.length}</span> of <span className="tabular">{items.length}</span> programmes
        </p>
        <div className="flex items-center gap-4">
          {active ? (
            <button type="button" onClick={() => setS({ ...EMPTY, sort: s.sort })} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-terracotta-700 hover:text-terracotta-600">
              <RotateCcw aria-hidden="true" size={14} strokeWidth={2} />
              Clear filters
            </button>
          ) : null}
          <label className="flex items-center gap-2 text-sm text-muted">
            Sort by
            <select value={s.sort} onChange={set("sort")} className={`${field} w-auto min-w-44`}>
              {SORTS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {visible.length > 0 ? (
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((t) => (
            <li key={t.key}>{t.card}</li>
          ))}
        </ul>
      ) : (
        <div role="status" className="mt-6 flex flex-col items-start gap-4 rounded-card border border-dashed border-line p-10">
          <SearchX aria-hidden="true" size={28} strokeWidth={1.5} className="text-muted" />
          <p className="text-lg text-ink">No programme matches these filters.</p>
          <button type="button" onClick={() => setS(EMPTY)} className="text-sm font-semibold text-terracotta-700 underline underline-offset-4">
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}

function Select({
  id,
  label,
  value,
  onChange,
  all,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (e: { target: { value: string } }) => void;
  all: string;
  options: Option[];
}) {
  return (
    <div>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select id={id} value={value} onChange={onChange} className={field}>
        <option value="">{all}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
