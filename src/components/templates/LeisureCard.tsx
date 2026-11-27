import type { ReactNode } from "react";
import { ExperienceCard, TourCard, isCategory } from "@/components/cards";
import { leisureHref, type LeisureProduct } from "@/content/leisure";

/** Experience card for experiences, tour card for tours. */
export function LeisureCard({ product, sizes, media }: { product: LeisureProduct; sizes?: string; media?: ReactNode }) {
  const href = leisureHref(product);
  if (product.kind === "experience" && isCategory(product.slug)) {
    return (
      <ExperienceCard
        href={href}
        imageKey={product.heroImage}
        media={media}
        category={product.slug}
        categoryLabel={product.name}
        title={product.h1}
        line={product.cardLine}
        sizes={sizes}
      />
    );
  }
  return (
    <TourCard
      href={href}
      imageKey={product.heroImage}
      media={media}
      title={product.name}
      format={product.format}
      line={product.cardLine}
      sizes={sizes}
      cta="View programmes"
    />
  );
}
