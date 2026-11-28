/**
 * The utility bar above the main navigation, and the announcement strip above
 * that. Both are CRM data (docs/api-contract.md 4.4). Rendered inside the
 * Client header, so this file is client code too; it has no state of its own.
 */
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, Mail, Phone } from "lucide-react";
import { Icon, InstagramIcon, LinkedinIcon, TripadvisorIcon, ViatorIcon, WhatsappIcon, isIconName } from "@/components/Icon";
import { COMPANY } from "@/lib/company";
import { LanguageDropdown } from "@/components/layout/LanguageDropdown";
import { displayPhone, isExternal, looksLikePhone, mailHref, safeHref, telHref, waHref } from "@/lib/site-layout";
import type { Announcement, AnnouncementColor, TopBarItem } from "@/types/cms";

/** colorToken -> design colour. Text colours measured AA on each fill (decisions.md D9). */
const ANNOUNCEMENT_TONES: Record<AnnouncementColor, string> = {
  terracotta: "bg-terracotta text-white",
  indigo: "bg-indigo text-sand",
  zellige: "bg-zellige text-white",
  majorelle: "bg-majorelle text-white",
  gold: "bg-gold text-ink",
};

export function AnnouncementStrip({ announcement, collapsed }: { announcement: Announcement; collapsed: boolean }) {
  const href = safeHref(announcement.link?.url);
  const external = href ? isExternal(href) || announcement.link?.openInNewTab : false;
  return (
    <div
      className={`site-announcement relative z-20 overflow-hidden transition-[max-height,opacity] duration-300 ${ANNOUNCEMENT_TONES[announcement.colorToken]} ${
        collapsed ? "pointer-events-none max-h-0 opacity-0" : "max-h-9 opacity-100"
      }`}
    >
      <p className="mx-auto flex h-9 max-w-site items-center justify-center gap-3 truncate px-4 text-[0.8125rem] font-medium sm:px-6 lg:px-10">
        <span className="truncate">{announcement.text}</span>
        {href && announcement.link ? (
          <a
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="inline-flex shrink-0 items-center gap-1 underline underline-offset-4"
          >
            {announcement.link.label}
            <ArrowRight aria-hidden="true" size={14} />
          </a>
        ) : null}
      </p>
    </div>
  );
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[\d\s().-]{7,}$/;

/**
 * Editors often add a phone number or address as a plain "Text" item. Treat a
 * text item that is clearly an email or a phone number as one, so it gets the
 * right icon and link.
 */
function kindOf(item: TopBarItem): TopBarItem["type"] {
  if (item.type !== "TEXT") return item.type;
  const v = (item.value || item.label || "").trim();
  if (EMAIL_RE.test(v)) return "EMAIL";
  if (PHONE_RE.test(v) && v.replace(/\D/g, "").length >= 7) return "PHONE";
  return "TEXT";
}

function hrefFor(item: TopBarItem): string | null {
  const type = kindOf(item);
  const raw = (item.url ?? "").trim();
  // "name@example.com" or "mailto:name@example.com" typed as the link: one mail link, never "mailto:mailto:".
  if (raw && EMAIL_RE.test(raw.replace(/^mailto:/i, ""))) return mailHref(raw);
  const given = safeHref(raw);
  if (given) return given;
  const value = item.value || (type !== "TEXT" ? item.label : null);
  if (!value) return null;
  if (type === "PHONE") return telHref(value);
  if (type === "WHATSAPP") return waHref(value);
  if (type === "EMAIL") return mailHref(value);
  // Tripadvisor / Viator: the profile address may be typed as the value.
  if (type === "TRIPADVISOR" || type === "VIATOR") return safeHref(value.trim());
  return null;
}

function ItemIcon({ item }: { item: TopBarItem }) {
  const type = kindOf(item);
  if (type === "PHONE") return <Phone aria-hidden="true" size={14} className="text-gold" />;
  if (type === "WHATSAPP")
    return (
      <span className="text-gold">
        <WhatsappIcon size={14} />
      </span>
    );
  if (type === "EMAIL") return <Mail aria-hidden="true" size={14} className="text-gold" />;
  if (type === "TRIPADVISOR")
    return (
      <span className="text-gold">
        <TripadvisorIcon size={16} />
      </span>
    );
  if (type === "VIATOR")
    return (
      <span className="text-gold">
        <ViatorIcon size={13} />
      </span>
    );
  if (isIconName(item.icon)) return <Icon name={item.icon} size={14} className="text-gold" />;
  if (item.type === "LINK") return <ArrowUpRight aria-hidden="true" size={14} className="text-gold" />;
  return null;
}

function TopBarEntry({ item }: { item: TopBarItem }) {
  if (item.type === "LANGUAGE_SWITCH") {
    return (
      <span className="hidden lg:contents">
        <LanguageDropdown />
      </span>
    );
  }
  const href = hrefFor(item);
  const type = kindOf(item);
  // Phones keep the bar to phone + WhatsApp only (the rest is in the menu).
  const visibility = item.showOnMobile && (type === "PHONE" || type === "WHATSAPP") ? "inline-flex" : "hidden lg:inline-flex";
  // Phone numbers and addresses are never machine-translated.
  const noTranslate = type === "PHONE" || type === "EMAIL" || type === "WHATSAPP";
  const content = (
    <>
      <ItemIcon item={item} />
      <span className={type === "EMAIL" ? "max-sm:sr-only" : undefined}>{looksLikePhone(item.label) ? displayPhone(item.label) : item.label}</span>
    </>
  );
  const cls = `${visibility} ${noTranslate ? "notranslate " : ""}min-h-9 items-center gap-2 whitespace-nowrap underline-offset-4 hover:underline`;
  if (!href) {
    return (
      <span className={cls} translate={noTranslate ? "no" : undefined}>
        {content}
      </span>
    );
  }
  const external = isExternal(href);
  if (href.startsWith("/") && !external) {
    return (
      <Link href={href} className={cls}>
        {content}
      </Link>
    );
  }
  return (
    <a href={href} className={cls} translate={noTranslate ? "no" : undefined} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {content}
    </a>
  );
}

/** Items by position. Collapses away once the page scrolls, like the bar it replaces. */
export function TopBar({ items, collapsed }: { items: TopBarItem[]; collapsed: boolean }) {
  const left = items.filter((i) => i.position === "LEFT");
  const center = items.filter((i) => i.position === "CENTER");
  const right = items.filter((i) => i.position === "RIGHT");
  const mobileCount = items.filter((i) => i.showOnMobile && ["PHONE", "WHATSAPP"].includes(kindOf(i))).length;
  const hours = COMPANY.hours
    .filter((h) => h.opens)
    .map((h) => `${h.days.replace("Monday–Friday", "Mon–Fri").replace("Saturday", "Sat")} ${h.opens!.replace(":00", "")}–${h.closes!.replace(":00", "")}`)
    .join(" · ");
  return (
    <div
      className={`site-topbar relative z-10 border-b border-gold/20 bg-navy transition-[max-height,opacity] duration-300 motion-reduce:transition-none ${mobileCount === 0 ? "hidden lg:block" : ""} ${
        collapsed ? "pointer-events-none max-h-0 overflow-hidden opacity-0" : "max-h-10 overflow-visible opacity-100"
      }`}
    >
      <div
        className={`mx-auto h-9 max-w-site items-center gap-4 px-4 text-xs font-medium text-sand/90 sm:px-6 lg:h-10 lg:px-10 lg:text-[0.8125rem] ${
          center.length ? "grid grid-cols-[1fr_auto_1fr]" : "flex justify-between"
        }`}
      >
        <div className="flex min-w-0 items-center gap-4 lg:gap-8">
          {left.map((item) => (
            <TopBarEntry key={item.id} item={item} />
          ))}
          <span className="hidden min-h-9 items-center gap-2 whitespace-nowrap text-gold xl:inline-flex">
            <Clock aria-hidden="true" size={14} />
            Quotes within 24h
          </span>
        </div>
        {center.length ? (
          <div className="flex items-center justify-center gap-4 lg:gap-8">
            {center.map((item) => (
              <TopBarEntry key={item.id} item={item} />
            ))}
          </div>
        ) : null}
        <div className="flex items-center justify-end gap-4 lg:gap-8">
          {right.map((item) => (
            <TopBarEntry key={item.id} item={item} />
          ))}
          <span className="hidden min-h-9 items-center gap-2 whitespace-nowrap text-sand/75 2xl:inline-flex">
            <Clock aria-hidden="true" size={14} className="text-gold" />
            <span className="sr-only">Office hours: </span>
            {hours}
          </span>
          <span className="hidden items-center gap-1 lg:inline-flex">
            <a href={COMPANY.social.linkedin} target="_blank" rel="noopener noreferrer" className="grid size-9 place-items-center rounded-full text-sand/80 transition-colors hover:bg-sand/10 hover:text-gold">
              <LinkedinIcon size={14} />
              <span className="sr-only">LinkedIn (opens in a new tab)</span>
            </a>
            <a href={COMPANY.social.instagram} target="_blank" rel="noopener noreferrer" className="grid size-9 place-items-center rounded-full text-sand/80 transition-colors hover:bg-sand/10 hover:text-gold">
              <InstagramIcon size={14} />
              <span className="sr-only">Instagram (opens in a new tab)</span>
            </a>
          </span>
        </div>
      </div>
    </div>
  );
}
