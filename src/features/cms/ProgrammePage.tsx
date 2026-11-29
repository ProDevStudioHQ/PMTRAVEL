import Link from "next/link";
import {
  BedDouble,
  CalendarDays,
  Check,
  ChevronDown,
  Coffee,
  Download,
  FileLock2,
  FileText,
  Mail,
  MapPin,
  Moon,
  Route,
  Send,
  Sparkles,
  Users,
  Utensils,
  X,
} from "lucide-react";
import { buttonClasses } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { PDF_REQUEST_FIELDS, QUICK_QUOTE_FIELDS } from "@/components/forms/configs";
import { CmsImage } from "@/features/cms/CmsImage";
import { GalleryLightbox } from "@/features/cms/GalleryLightbox";
import { GROUP_TYPE_LABEL, durationLabel, fileSizeLabel, priceLabel, programmeHref } from "@/features/cms/format";
import { SECTIONS, type SectionKey } from "@/features/cms/sections";
import { PROGRAMME_PROMISES } from "@/content/leisure-pro";
import { COMPANY, LOGIN_HREF } from "@/lib/company";
import { programmeTripSchema } from "@/lib/schema";
import { safeHref } from "@/lib/site-layout";
import type { PdfLang, ProgrammeDay, ProgrammeDetail, ProgrammePdf } from "@/types/cms";
import { LangFlag } from "@/components/flags/LangFlag";

const mailtoFor = (p: ProgrammeDetail) =>
  `mailto:${COMPANY.email.b2b}?subject=${encodeURIComponent(`Quote request: ${p.title}`)}&body=${encodeURIComponent(
    `Hello PM Travel,\n\nI would like a quote for "${p.title}".\n\nDates:\nNumber of travellers:\nService level:\n\nThank you.`,
  )}`;

/** The email button: always first (business request, 2026-11-28). */
function EmailButton({ programme, className = "" }: { programme: ProgrammeDetail; className?: string }) {
  return (
    <a
      href={mailtoFor(programme)}
      className={`btn-glow shine group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.9375rem] font-medium leading-none text-white ${className}`}
    >
      <Mail aria-hidden="true" size={18} />
      <span className="notranslate" translate="no">
        {COMPANY.email.b2b}
      </span>
    </a>
  );
}

function Meals({ meals }: { meals: ProgrammeDay["meals"] }) {
  const list = [
    meals.breakfast && { label: "Breakfast", Icon: Coffee },
    meals.lunch && { label: "Lunch", Icon: Utensils },
    meals.dinner && { label: "Dinner", Icon: Moon },
  ].filter((m): m is { label: string; Icon: typeof Coffee } => Boolean(m));
  if (list.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Meals included">
      {list.map(({ label, Icon: MealIcon }) => (
        <li key={label} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-ivory px-3 py-1 text-xs text-ink">
          <MealIcon aria-hidden="true" size={14} strokeWidth={1.75} className="text-terracotta-700" />
          {label}
        </li>
      ))}
    </ul>
  );
}

const LANG_NAME: Record<PdfLang, string> = { EN: "English", FR: "Français", ES: "Español", PT: "Português" };
const LANG_CODE: Record<PdfLang, string> = { EN: "en", FR: "fr", ES: "es", PT: "pt" };

/** The programme's PDFs with their language; an older CRM sends only `pdf` (read as English). */
function programmePdfs(programme: ProgrammeDetail): ProgrammePdf[] {
  if (programme.pdfs?.length) return programme.pdfs;
  return programme.pdf ? [{ lang: "EN", ...programme.pdf }] : [];
}

/** Flags of the languages the PDF exists in (for partner-only and on-request PDFs). */
function PdfLanguages({ pdfs }: { pdfs: ProgrammePdf[] }) {
  if (pdfs.length < 2 && pdfs[0]?.lang === "EN") return null;
  return (
    <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-muted">
      <span>PDF available in</span>
      {pdfs.map((p) => (
        <span key={p.lang} className="inline-flex items-center gap-1.5" lang={LANG_CODE[p.lang]}>
          <LangFlag lang={p.lang} />
          {LANG_NAME[p.lang]}
        </span>
      ))}
    </p>
  );
}

/** PDF action by access level (docs/api-contract.md 4.9 / 5.5). A public PDF without a file falls back to the request form. */
function PdfAction({ programme }: { programme: ProgrammeDetail }) {
  const pdfs = programmePdfs(programme);
  const pdf = pdfs[0];
  if (!pdf) return null;
  // Public: one download button per language, each with its flag.
  const links = pdf.access === "PUBLIC" ? pdfs.map((p) => ({ ...p, href: safeHref(p.url) })).filter((p) => p.href) : [];
  if (links.length > 1) {
    return (
      <div className="w-full rounded-card border border-line p-4">
        <p className="mb-3 flex items-center justify-center gap-2 text-sm font-medium text-ink">
          <Download aria-hidden="true" size={16} />
          Download the programme (PDF)
        </p>
        <ul className="grid gap-2">
          {links.map((p) => (
            <li key={p.lang}>
              <a
                href={p.href!}
                target="_blank"
                rel="noopener"
                hrefLang={LANG_CODE[p.lang]}
                className="flex min-h-11 items-center gap-3 rounded-lg border border-line bg-ivory px-3 text-[0.9375rem] font-medium text-ink transition-colors hover:border-terracotta hover:text-terracotta-700"
              >
                <LangFlag lang={p.lang} className="h-4 w-6" />
                <span lang={LANG_CODE[p.lang]} className="flex-1">
                  {LANG_NAME[p.lang]}
                </span>
                <span className="tabular text-xs font-normal text-muted">{fileSizeLabel(p.sizeBytes)}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  const href = links[0]?.href ?? null;
  if (href) {
    // Opens in a new tab: the file is on the CRM's domain, where the "download" attribute is ignored.
    return (
      <a href={href} target="_blank" rel="noopener" className={buttonClasses("secondary", "light", "w-full")}>
        {pdf.lang === "EN" ? <Download aria-hidden="true" size={18} /> : <LangFlag lang={pdf.lang} className="h-4 w-6" />}
        <span>
          Download the PDF{pdf.lang === "EN" ? "" : ` (${LANG_NAME[pdf.lang]})`} <span className="tabular font-normal opacity-80">· {fileSizeLabel(pdf.sizeBytes)}</span>
        </span>
      </a>
    );
  }
  if (pdf.access === "PARTNERS_ONLY") {
    return (
      <div className="grid w-full gap-2">
        <Link href={LOGIN_HREF} className={buttonClasses("secondary", "light", "w-full")}>
          <FileLock2 aria-hidden="true" size={18} />
          <span>Partner PDF — log in</span>
        </Link>
        <PdfLanguages pdfs={pdfs} />
      </div>
    );
  }
  // ON_REQUEST (or a public PDF with no file): the request form, opened in place. Works without JavaScript.
  return (
    <div className="grid w-full gap-2">
      <details className="group/pdf w-full">
        <summary className={buttonClasses("secondary", "light", "w-full cursor-pointer list-none [&::-webkit-details-marker]:hidden")}>
          <FileText aria-hidden="true" size={18} />
          <span>Request the PDF</span>
          <ChevronDown aria-hidden="true" size={16} className="transition-transform group-open/pdf:rotate-180" />
        </summary>
        <div className="mt-4 rounded-card border border-line bg-sand p-5 text-left text-ink">
          <p className="mb-4 text-sm text-muted">We send the full programme PDF by email, usually the same working day.</p>
          <EnquiryForm
            kind="pdf"
            fields={PDF_REQUEST_FIELDS}
            submitLabel="Send me the PDF"
            successTitle="PDF requested"
            successBody="We will email you the programme PDF."
            defaults={{ product: programme.title, programmeSlug: programme.slug }}
            idPrefix="pdf"
            compact
          />
        </div>
      </details>
      <PdfLanguages pdfs={pdfs} />
    </div>
  );
}

function paxLabel(p: ProgrammeDetail): string | null {
  if (p.minPax && p.maxPax) return `${p.minPax}–${p.maxPax} travellers`;
  if (p.minPax) return `From ${p.minPax} travellers`;
  if (p.maxPax) return `Up to ${p.maxPax} travellers`;
  return null;
}

function PriceBox({ programme }: { programme: ProgrammeDetail }) {
  const duration = durationLabel(programme.durationDays, programme.durationNights);
  const pax = paxLabel(programme);
  const rows = [
    duration ? ["Duration", duration] : null,
    ["Format", GROUP_TYPE_LABEL[programme.groupType]],
    pax ? ["Group size", pax] : null,
    programme.startCity || programme.endCity ? ["Starts / ends", [programme.startCity, programme.endCity].filter(Boolean).join(" → ")] : null,
  ].filter((r): r is [string, string] => r !== null);

  return (
    <aside aria-label="Price and booking" className="overflow-hidden rounded-card border border-line bg-ivory shadow-raised lg:sticky lg:top-32">
      <div className="zellige-bg relative bg-indigo px-7 py-6 text-sand">
        <p className="text-xs font-medium tracking-[0.15em] text-gold uppercase">{programme.price ? "From" : programme.b2bNetRatesNote ? "For travel professionals" : "Your price"}</p>
        {programme.price ? (
          <>
            <p className="mt-1 font-display text-4xl font-semibold">{priceLabel(programme.price)}</p>
            {programme.price.note ? <p className="mt-1 text-sm text-sand/75">{programme.price.note}</p> : null}
          </>
        ) : programme.b2bNetRatesNote ? (
          <p className="mt-1 font-display text-2xl font-semibold">
            Net rates for partners <span className="mt-1 block text-sm font-normal text-sand/75">Request a quote for your dates and pax.</span>
          </p>
        ) : (
          <p className="mt-1 font-display text-2xl font-semibold">Price on request</p>
        )}
      </div>
      <div className="p-7">
        <dl className="space-y-3 text-[0.9375rem]">
          {rows.map(([dt, dd]) => (
            <div key={dt} className="flex justify-between gap-4 border-b border-line pb-3 last:border-0 last:pb-0">
              <dt className="text-muted">{dt}</dt>
              <dd className="text-right font-medium text-ink">{dd}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 grid gap-3">
          <EmailButton programme={programme} className="w-full" />
          <a href="#quote" className={buttonClasses("primary", "light", "w-full shine")}>
            <Send aria-hidden="true" size={18} />
            <span>Request a quote</span>
          </a>
          <PdfAction programme={programme} />
        </div>
        <p className="mt-4 text-center text-xs text-muted">We reply within 24 hours with a costed proposal.</p>
      </div>
    </aside>
  );
}

type Fact = { icon: typeof CalendarDays; label: string; value: string };

/** /experiences/[category]/[slug] and /tours/[category]/[slug] for a CRM programme. */
export function ProgrammePage({ sectionKey, programme }: { sectionKey: SectionKey; programme: ProgrammeDetail }) {
  const cfg = SECTIONS[sectionKey];
  const path = programmeHref(programme);
  const categoryHref = `/${cfg.segment}/${programme.category.slug}`;
  const duration = durationLabel(programme.durationDays, programme.durationNights);
  const description = programme.seo.description ?? programme.shortDescription;
  const pax = paxLabel(programme);
  const hasInclusions = programme.included.length > 0 || programme.notIncluded.length > 0;

  const facts: Fact[] = [
    duration ? { icon: CalendarDays, label: "Duration", value: duration } : null,
    programme.startCity || programme.endCity ? { icon: MapPin, label: "Starts / ends", value: [programme.startCity, programme.endCity].filter(Boolean).join(" → ") } : null,
    { icon: Users, label: "Format", value: pax ? `${GROUP_TYPE_LABEL[programme.groupType]} · ${pax}` : GROUP_TYPE_LABEL[programme.groupType] },
    programme.route.length > 0 ? { icon: Route, label: "Stops", value: `${programme.route.length} places` } : null,
  ].filter((f): f is Fact => f !== null);

  const nav = [
    { href: "#overview", label: "Overview" },
    programme.days.length > 0 ? { href: "#itinerary", label: "Itinerary" } : null,
    hasInclusions ? { href: "#inclusions", label: "Included" } : null,
    programme.gallery.length > 0 ? { href: "#gallery", label: "Gallery" } : null,
    { href: "#quote", label: "Request a quote" },
  ].filter((n): n is { href: string; label: string } => n !== null);

  return (
    <>
      <PageHero
        eyebrow={`${cfg.label} · ${programme.category.name}`}
        title={programme.title}
        standfirst={programme.subtitle ?? programme.shortDescription}
        imageKey={cfg.heroImage}
        media={programme.cover ? <CmsImage image={programme.cover} fill priority sizes="100vw" className="object-cover" /> : undefined}
        trail={[
          { href: `/${cfg.segment}`, label: cfg.label },
          { href: categoryHref, label: programme.category.name },
          { href: path, label: programme.title },
        ]}
        below={
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sand/90">
            {programme.route.length > 0 ? (
              <li className="inline-flex items-center gap-2">
                <Route aria-hidden="true" size={18} className="text-gold" />
                <span>
                  {programme.route.map((stop, i) => (
                    <span key={`${stop}-${i}`}>
                      {i > 0 ? (
                        <span aria-hidden="true" className="mx-1.5 text-gold">
                          →
                        </span>
                      ) : null}
                      {i > 0 ? <span className="sr-only"> to </span> : null}
                      {stop}
                    </span>
                  ))}
                </span>
              </li>
            ) : null}
            {duration ? <li className="tabular">{duration}</li> : null}
            <li>
              <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-white ${programme.groupType === "GROUP" ? "bg-indigo ring-1 ring-sand/30" : "bg-zellige"}`}>
                <Users aria-hidden="true" size={14} />
                {GROUP_TYPE_LABEL[programme.groupType]}
              </span>
            </li>
          </ul>
        }
      >
        <EmailButton programme={programme} />
        <a href="#quote" className={buttonClasses("secondary", "dark")}>
          <Send aria-hidden="true" size={18} />
          <span>Request a quote</span>
        </a>
      </PageHero>

      {/* In-page navigation */}
      <nav aria-label="On this page" className="prog-nav relative z-10 border-b border-line bg-ivory">
        <ul className="mx-auto flex w-full max-w-site gap-1 overflow-x-auto px-4 py-2 [scrollbar-width:none] sm:px-6 lg:px-10 [&::-webkit-scrollbar]:hidden">
          {nav.map((n) => (
            <li key={n.href} className="shrink-0">
              <a href={n.href} className="inline-flex min-h-10 items-center rounded-full px-4 text-sm font-medium text-ink">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Overview: key facts, text, highlights, price box */}
      <Section tone="sand" id="overview" aria-labelledby="overview-title" className="scroll-mt-32">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f, i) => (
            <Reveal as="li" key={f.label} delay={i * 0.06}>
              <div className="pro-card flex h-full items-center gap-4 rounded-2xl border border-line bg-ivory p-5">
                <span className="icon-pop grid size-12 shrink-0 place-items-center rounded-xl bg-terracotta-600/10 text-terracotta">
                  <f.icon aria-hidden="true" size={22} strokeWidth={1.75} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs tracking-wide text-muted uppercase">{f.label}</span>
                  <span className="block font-display text-lg leading-snug font-semibold text-ink">{f.value}</span>
                </span>
              </div>
            </Reveal>
          ))}
        </ul>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading id="overview-title" eyebrow="Overview" title="About this programme" highlight="programme" />
            {/* overviewHtml is sanitised by the CRM to a short tag whitelist (docs/api-contract.md 4.9). */}
            <div className="cms-prose mt-6" dangerouslySetInnerHTML={{ __html: programme.overviewHtml }} />
            {programme.highlights.length > 0 ? (
              <div className="mt-10">
                <h3 className="flex items-center gap-2 font-display text-2xl text-ink">
                  <Sparkles aria-hidden="true" size={20} className="text-gold-700" /> Highlights
                </h3>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {programme.highlights.map((h, i) => (
                    <Reveal as="li" key={h} delay={(i % 2) * 0.06}>
                      <div className="pro-card flex h-full gap-3 rounded-2xl border border-line bg-ivory p-4">
                        <span className="icon-pop grid size-8 shrink-0 place-items-center rounded-full bg-terracotta-600/10 text-terracotta">
                          <Check aria-hidden="true" size={16} strokeWidth={2} />
                        </span>
                        <span className="text-[0.9375rem] leading-relaxed text-ink">{h}</span>
                      </div>
                    </Reveal>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
          <div className="lg:col-span-5">
            <PriceBox programme={programme} />
          </div>
        </div>
      </Section>

      {/* Why book through us */}
      <Section tone="midnight" aria-labelledby="promises" className="relative overflow-hidden">
        <div aria-hidden="true" className="aurora pointer-events-none absolute -top-1/3 -right-40 size-[34rem] rounded-full" />
        <SectionHeading id="promises" eyebrow="Why book through PM Travel" title="Your local team for this programme" onDark highlight="programme" />
        <ul className="relative mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROGRAMME_PROMISES.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.08}>
              <div className="glass pro-tile h-full rounded-2xl p-6">
                <span className="icon-pop grid size-11 place-items-center rounded-xl bg-gold/15 text-gold">
                  <Icon name={p.icon} />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-sand">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-sand/75">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* Day by day */}
      {programme.days.length > 0 ? (
        <Section tone="white" id="itinerary" aria-labelledby="itinerary-title" className="scroll-mt-32">
          <SectionHeading id="itinerary-title" eyebrow="Itinerary" title="Day by day" highlight="day">
            Every programme is adapted to your dates, pax and service level, and costed at net rates.
          </SectionHeading>
          <ol className="day-line mt-12 space-y-5">
            {programme.days.map((day, i) => (
              <Reveal as="li" key={day.dayNumber} delay={Math.min(i, 3) * 0.05}>
                <div className="relative flex gap-4 sm:gap-6">
                  <span className="tabular relative z-10 grid size-11 shrink-0 place-items-center rounded-full bg-linear-to-br from-terracotta-600 to-terracotta-700 text-sm font-semibold text-white shadow-raised ring-4 ring-ivory sm:size-14 sm:text-base">
                    {day.dayNumber}
                  </span>
                  <div className="pro-card min-w-0 flex-1 rounded-2xl border border-line bg-sand p-5 sm:p-6">
                    <p className="text-xs font-medium tracking-[0.15em] text-terracotta-700 uppercase">Day {day.dayNumber}</p>
                    <h3 className="mt-1 font-display text-xl leading-snug font-semibold text-ink sm:text-2xl">{day.title}</h3>
                    {day.description ? <p className="mt-3 text-[0.9375rem] leading-relaxed whitespace-pre-line text-muted">{day.description}</p> : null}
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <Meals meals={day.meals} />
                      {day.overnightCity ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-ivory px-3 py-1 text-sm text-ink">
                          <BedDouble aria-hidden="true" size={16} strokeWidth={1.75} className="text-terracotta-700" />
                          Overnight in {day.overnightCity}
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </Section>
      ) : null}

      {/* Included / not included */}
      {hasInclusions ? (
        <Section tone="sand" id="inclusions" aria-labelledby="inclusions-title" className="scroll-mt-32">
          <SectionHeading id="inclusions-title" eyebrow="Inclusions" title="What's included" highlight="included" />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {programme.included.length > 0 ? (
              <Reveal>
                <div className="h-full overflow-hidden rounded-card border border-line bg-ivory shadow-raised">
                  <h3 className="flex items-center gap-2 bg-zellige px-6 py-4 font-display text-xl text-white">
                    <Check aria-hidden="true" size={20} /> Included
                  </h3>
                  <ul className="space-y-3 p-6">
                    {programme.included.map((item) => (
                      <li key={item} className="flex gap-3 border-b border-line pb-3 last:border-0 last:pb-0">
                        <Check aria-hidden="true" size={20} strokeWidth={1.75} className="mt-0.5 shrink-0 text-zellige" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ) : null}
            {programme.notIncluded.length > 0 ? (
              <Reveal delay={0.08}>
                <div className="h-full overflow-hidden rounded-card border border-line bg-ivory shadow-raised">
                  <h3 className="flex items-center gap-2 bg-terracotta-700 px-6 py-4 font-display text-xl text-white">
                    <X aria-hidden="true" size={20} /> Not included
                  </h3>
                  <ul className="space-y-3 p-6">
                    {programme.notIncluded.map((item) => (
                      <li key={item} className="flex gap-3 border-b border-line pb-3 last:border-0 last:pb-0">
                        <X aria-hidden="true" size={20} strokeWidth={1.75} className="mt-0.5 shrink-0 text-terracotta-700" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ) : null}
          </div>
        </Section>
      ) : null}

      {/* Gallery */}
      {programme.gallery.length > 0 ? (
        <Section tone="white" id="gallery" aria-labelledby="gallery-title" className="scroll-mt-32">
          <SectionHeading id="gallery-title" eyebrow="Gallery" title="On the road" highlight="road" />
          <div className="mt-10">
            <GalleryLightbox images={programme.gallery} title={programme.title} />
          </div>
        </Section>
      ) : null}

      {/* Quote form */}
      <Section tone="sand" id="quote" aria-labelledby="quote-title" className="scroll-mt-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading id="quote-title" eyebrow="Request a quote" title="Request a quote for this programme" highlight={false}>
              Send dates, pax and service level. We reply within 24 hours with a costed, day-by-day proposal at net rates.
            </SectionHeading>
            <div className="mt-8 flex flex-wrap gap-3">
              <EmailButton programme={programme} />
            </div>
          </div>
          <div className="rounded-card border border-line bg-ivory p-6 shadow-raised sm:p-8 lg:col-span-7">
            <EnquiryForm
              kind="quote"
              fields={QUICK_QUOTE_FIELDS}
              submitLabel="Request Net Rates"
              successTitle="Quote request received"
              successBody="We will send a costed proposal for this programme."
              defaults={{ product: programme.title, programmeSlug: programme.slug }}
              idPrefix="programme-quote"
            />
          </div>
        </div>
      </Section>

      <CtaBand
        title={`Sell ${programme.title} to your clients.`}
        body="Our operations desk adapts it to your dates, pax and service level and sends a costed proposal at net rates."
        primaryLabel="Request a quote"
        primaryHref="#quote"
        whatsappMessage={`Hello, I'd like a quote for "${programme.title}" (${path}).`}
      />

      <JsonLd
        data={programmeTripSchema({
          name: programme.title,
          description,
          path,
          image: (programme.seo.ogImage ?? programme.cover)?.url,
          days: programme.days.map((d) => ({ name: d.title, description: d.description })),
          price: programme.price,
        })}
      />
    </>
  );
}
