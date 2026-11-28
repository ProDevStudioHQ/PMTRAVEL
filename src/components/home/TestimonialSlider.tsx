"use client";

/**
 * Client Component: one testimonial at a time, previous / next buttons and
 * dots. Advances every 7s, pauses on hover, focus and for reduced-motion
 * users. Slides that are not shown are inert, so keyboard and screen-reader
 * users only meet the current quote.
 */
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useReducedMotion } from "framer-motion";

export type Slide = { quote: string; author: string; placeholder?: boolean };

export function TestimonialSlider({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const count = slides.length;
  const go = useCallback((delta: number) => setIndex((i) => (i + delta + count) % count), [count]);

  useEffect(() => {
    if (reduce || paused || count < 2) return;
    const t = setInterval(() => go(1), 7000);
    return () => clearInterval(t);
  }, [reduce, paused, count, go]);

  if (!count) return null;

  return (
    <div
      className="relative mx-auto max-w-4xl"
      role="region"
      aria-roledescription="carousel"
      aria-label="Partner testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="overflow-hidden rounded-card border border-line bg-sand shadow-raised">
        {/* All slides share one grid cell and cross-fade (classes only: the CSP forbids style attributes, D2). */}
        <ul className="grid">
          {slides.map((s, i) => (
            <li
              key={i}
              className={`col-start-1 row-start-1 px-7 py-10 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:px-14 sm:py-14 ${
                i === index ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
              }`}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={i !== index}
              inert={i !== index}
            >
              <figure>
                <Quote aria-hidden="true" size={36} strokeWidth={1.25} className="text-gold" />
                {/* TODO(business): placeholders until a real partner approves a quote (src/content/home.ts). */}
                <blockquote className={`mt-5 font-display text-[clamp(1.375rem,2.6vw,1.875rem)] leading-snug ${s.placeholder ? "text-muted" : "text-ink"}`}>{s.quote}</blockquote>
                <figcaption className="mt-6 text-sm font-medium tracking-wide text-muted uppercase">{s.author}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
      {count > 1 ? (
        <div className="mt-6 flex items-center justify-center gap-4">
          <button type="button" onClick={() => go(-1)} className="grid size-11 place-items-center rounded-full border border-line bg-ivory text-ink transition hover:border-terracotta-600 hover:text-terracotta-700">
            <ChevronLeft aria-hidden="true" size={20} />
            <span className="sr-only">Previous testimonial</span>
          </button>
          <div className="flex gap-1">
            {slides.map((_, i) => (
              <button key={i} type="button" onClick={() => setIndex(i)} aria-current={i === index} className="grid size-11 place-items-center">
                <span aria-hidden="true" className={`block h-2 rounded-full transition-all ${i === index ? "w-6 bg-terracotta-600" : "w-2 bg-ink/25"}`} />
                <span className="sr-only">Testimonial {i + 1}</span>
              </button>
            ))}
          </div>
          <button type="button" onClick={() => go(1)} className="grid size-11 place-items-center rounded-full border border-line bg-ivory text-ink transition hover:border-terracotta-600 hover:text-terracotta-700">
            <ChevronRight aria-hidden="true" size={20} />
            <span className="sr-only">Next testimonial</span>
          </button>
        </div>
      ) : null}
    </div>
  );
}
