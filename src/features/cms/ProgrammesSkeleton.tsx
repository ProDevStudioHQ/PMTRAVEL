import { Container } from "@/components/Container";

/**
 * Loading state for pages that list CRM programmes: a dark hero band and a
 * grid of pulsing card placeholders, in the same layout the page settles into.
 */
export function ProgrammesSkeleton({ cards = 6 }: { cards?: number }) {
  return (
    <div role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">Loading programmes…</span>
      <div aria-hidden="true" className="min-h-[50svh] bg-midnight" />
      <Container className="section-y">
        <div aria-hidden="true" className="h-4 w-32 animate-pulse rounded-full bg-sand-2" />
        <div aria-hidden="true" className="mt-4 h-10 w-2/3 max-w-xl animate-pulse rounded-full bg-sand-2" />
        <ul aria-hidden="true" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: cards }, (_, i) => (
            <li key={i} className="overflow-hidden rounded-card bg-ivory shadow-raised">
              <div className="aspect-[4/3] animate-pulse bg-sand-2" />
              <div className="space-y-3 p-6">
                <div className="h-3 w-1/3 animate-pulse rounded-full bg-sand-2" />
                <div className="h-6 w-3/4 animate-pulse rounded-full bg-sand-2" />
                <div className="h-3 w-full animate-pulse rounded-full bg-sand-2" />
                <div className="h-3 w-5/6 animate-pulse rounded-full bg-sand-2" />
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
