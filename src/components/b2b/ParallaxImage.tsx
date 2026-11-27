import type { ReactNode } from "react";

/**
 * A framed photograph that drifts slower than the page. Pure CSS scroll-driven
 * animation (.parallax-inner in globals.css): no JavaScript, transform only,
 * static in browsers without animation-timeline and for reduced motion.
 */
export function ParallaxImage({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`parallax relative overflow-hidden ${className}`}>
      <div className="parallax-inner absolute inset-x-0 -inset-y-[10%]">{children}</div>
    </div>
  );
}
