"use client";

/**
 * Client Component: on phones and tablets, a "Request a proposal" bar slides
 * up once the visitor has scrolled past the hero (about one screen). It sits
 * left of the floating WhatsApp button and is not shown on the quote page.
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { RFQ_HREF } from "@/lib/company";

export function StickyProposalBar() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setShow(window.scrollY > window.innerHeight * 0.8));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  if (pathname.startsWith(RFQ_HREF)) return null;

  return (
    <div
      className={`fixed bottom-4 left-4 right-[5.25rem] z-40 transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none sm:right-[5.75rem] sm:left-6 lg:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[150%] opacity-0"
      }`}
      aria-hidden={!show}
      inert={!show}
    >
      <Link href={RFQ_HREF} className="btn-glow shine group flex min-h-14 items-center justify-between gap-3 rounded-full pr-2 pl-6 text-[0.9375rem] font-medium text-white shadow-overlay">
        <span>Request a proposal</span>
        <span className="grid size-10 place-items-center rounded-full bg-white/15">
          <ArrowRight aria-hidden="true" size={18} className="arrow-slide" />
        </span>
      </Link>
    </div>
  );
}
