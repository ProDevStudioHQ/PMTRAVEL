"use client";

/**
 * Floating "Become a Partner" pill on the B2B pages, bottom-left (the chat and
 * WhatsApp buttons own bottom-right). Slides in once the hero is passed;
 * hidden on the application page itself. CSS transitions only.
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Handshake } from "lucide-react";
import { PARTNER_HREF } from "@/lib/company";
import { en } from "@/i18n/dictionaries/en";

export function PartnerFab() {
  const pathname = usePathname();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname === PARTNER_HREF) return null;

  return (
    <Link
      href={PARTNER_HREF}
      aria-hidden={shown ? undefined : true}
      tabIndex={shown ? undefined : -1}
      className={`partner-fab shine group fixed bottom-4 left-4 z-40 inline-flex min-h-12 items-center gap-2.5 rounded-full bg-terracotta-600 py-1.5 pr-5 pl-1.5 text-[0.9375rem] font-semibold text-white shadow-overlay transition-[transform,opacity,background-color] duration-500 hover:bg-terracotta-700 sm:bottom-6 sm:left-6 ${
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0"
      }`}
    >
      <span className="grid size-9 place-items-center rounded-full bg-white/15">
        <Handshake aria-hidden="true" size={18} />
      </span>
      {en.cta.partner}
    </Link>
  );
}
