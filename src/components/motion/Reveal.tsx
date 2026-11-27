"use client";

/**
 * Client Component: fade-up on scroll (once, 600ms, 24px, cubic-bezier(0.22,1,0.36,1)).
 * Grids stagger items through `delay`.
 *
 * Reduced motion: the element appears instantly when it scrolls into view,
 * with no movement. The same motion element is rendered either way, so the
 * server's starting style (opacity 0) is always cleared on the client.
 */
import { m, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "article";
};

export function Reveal({ children, className, delay = 0, as = "div" }: RevealProps) {
  const reduce = useReducedMotion();
  const Component = as === "li" ? m.li : as === "article" ? m.article : m.div;
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={reduce ? { duration: 0 } : { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </Component>
  );
}
