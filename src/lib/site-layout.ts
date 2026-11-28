/**
 * Turns the CRM's /site payload into what the layout components render.
 *
 * Plain functions with no server-only imports: the header and mobile menu are
 * Client Components and receive the results as props. Every URL that comes
 * from the CRM passes through safeHref() first, so a link typed into the CRM
 * can only ever be a site path, http(s), mailto: or tel:.
 */
import type { NavItem, SitePayload } from "@/types/cms";
import { SITE_HOST, WHATSAPP_DEFAULT_MESSAGE } from "@/lib/company";

export type NavLink = { href: string; label: string; blurb?: string; newTab?: boolean; /** Icon name (components/Icon.tsx); unknown names show no icon. */ icon?: string };

export type NavEntry = {
  id: string;
  label: string;
  href: string;
  newTab?: boolean;
  /** "list": small dropdown. "mega": wide panel with descriptions and a quote card. */
  menu?: { kind: "list" | "mega"; items: NavLink[]; allLabel?: string };
  emphasis?: boolean;
};

export type NavButton = { id: string; label: string; href: string; style: "PRIMARY" | "OUTLINE"; newTab: boolean };

/** Contact details the layout needs, from the CRM settings. */
export type SiteContact = {
  mobileDisplay: string;
  mobileHref: string;
  landlineDisplay: string;
  landlineHref: string;
  whatsappHref: string;
  emailB2b: string;
  emailContact: string;
};

const SAFE_SCHEME = /^(https?:|mailto:|tel:)/i;

/** A CRM-supplied URL, or null if it is empty or uses a scheme we do not render. */
export function safeHref(url: string | null | undefined): string | null {
  const value = (url ?? "").trim();
  if (!value) return null;
  if (value.startsWith("/") && !value.startsWith("//")) return value;
  if (value.startsWith("#")) return value;
  if (/^mailto:/i.test(value)) return mailHref(value);
  // "tel:0524347213" -> "tel:+212524347213"; "wa.me/0660…" -> "wa.me/212660…"
  if (/^tel:/i.test(value)) return telHref(value.slice(4));
  const wa = /^(https:\/\/(?:api\.)?wa\.me\/)([\d+]+)(.*)$/i.exec(value);
  if (wa) return `${wa[1]}${intlPhone(wa[2] ?? "").replace(/\D/g, "")}${wa[3] ?? ""}`;
  // A link to this site typed as a full URL (any of its domains) becomes a site path.
  const own = /^https?:\/\/([^/?#]+)(.*)$/i.exec(value);
  if (own && OWN_HOSTS.includes((own[1] ?? "").toLowerCase())) {
    const rest = own[2] ?? "";
    return rest.startsWith("/") ? rest : `/${rest}`;
  }
  return SAFE_SCHEME.test(value) ? value : null;
}

/** Every domain this website has been served from: absolute links to them are made relative. */
const OWN_HOSTS = [SITE_HOST, "pm-travelagency.com", "www.pm-travelagency.com", "pmtravel.digitalstudiolf.online"];

export const isExternal = (href: string) => /^https?:\/\//i.test(href);

/** One mail link from an address typed with or without "mailto:" (never "mailto:mailto:"). */
export const mailHref = (email: string) => `mailto:${email.trim().replace(/^(mailto:)+/i, "")}`;

/**
 * Any way a Moroccan number is typed in the CRM ("0524347213", "+212 6 60 76 21 72",
 * "00212 660…", "+212 (0)6…") -> "+212660762172". Other countries keep their digits.
 */
export function intlPhone(phone: string): string {
  const raw = phone.trim();
  let digits = raw.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("00")) digits = digits.slice(2);
  else if (!raw.startsWith("+") && digits.length === 10 && digits.startsWith("0")) digits = `212${digits.slice(1)}`;
  if (digits.startsWith("2120") && digits.length === 13) digits = `212${digits.slice(4)}`;
  return `+${digits}`;
}

/** "+212660762172" -> "+212 6 60 76 21 72". A number from another country is shown as typed. */
export function displayPhone(phone: string): string {
  const m = /^\+212(\d)(\d{2})(\d{2})(\d{2})(\d{2})$/.exec(intlPhone(phone));
  return m ? `+212 ${m[1]} ${m[2]} ${m[3]} ${m[4]} ${m[5]}` : phone.trim();
}

/** Text that is only a phone number (no words), e.g. a top-bar label. */
export const looksLikePhone = (text: string) => /^[+\d\s().-]{8,}$/.test(text.trim()) && text.replace(/\D/g, "").length >= 9;

/** "0524347213" or a formatted number -> "tel:+212…" */
export function telHref(phone: string) {
  return `tel:${intlPhone(phone)}`;
}

/** WhatsApp deep link from a number in any format, with an optional prefilled message. */
export function waHref(number: string, message: string = WHATSAPP_DEFAULT_MESSAGE) {
  const digits = intlPhone(number).replace(/\D/g, "");
  return `https://wa.me/${digits}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}

export function siteContact(site: SitePayload): SiteContact {
  const { phones, emails } = site.settings;
  return {
    mobileDisplay: phones.mobile ? displayPhone(phones.mobile) : phones.mobile,
    mobileHref: telHref(phones.mobile),
    landlineDisplay: phones.landline ? displayPhone(phones.landline) : phones.landline,
    landlineHref: telHref(phones.landline),
    whatsappHref: waHref(phones.whatsapp),
    emailB2b: emails.b2b,
    emailContact: emails.contact,
  };
}

/** "Mon–Fri 9:00–18:00 · Sat 9:00–13:00 · Closed Sunday" -> one line per part. */
export function splitHours(openingHours: string) {
  return openingHours
    .split(/\s*[·|\n]\s*/)
    .map((part) => part.trim())
    .filter(Boolean);
}

/**
 * Old default labels still saved in the CRM -> the current wording. Only these
 * exact old labels change; anything an editor typed themselves is kept.
 */
const LABEL_UPGRADES: Record<string, string> = {
  about: "Company Presentation",
  "about us": "Company Presentation",
  "request a quote": "Request a B2B Proposal",
  "request a b2b quote": "Request a B2B Proposal",
  "become a partner": "Become a B2B Partner",
};
export const upgradeLabel = (label: string) => LABEL_UPGRADES[label.trim().toLowerCase()] ?? label;

/** Menu icon per page when the CRM item has none (the same icons as the pages' own cards). */
const ROUTE_ICONS: Record<string, string> = {
  "/experiences": "compass",
  "/experiences/luxury": "gem",
  "/experiences/adventure": "mountain",
  "/experiences/culture": "landmark",
  "/experiences/wellness": "leaf",
  "/experiences/gastronomy": "utensils",
  "/experiences/private": "key",
  "/tours": "route",
  "/tours/private-tours": "car",
  "/tours/group-tours": "bus",
  "/tours/family": "baby",
  "/tours/honeymoon": "heart",
  "/tours/tailor-made": "pen-tool",
  "/b2b": "briefcase",
  "/b2b/travel-agencies": "store",
  "/b2b/tour-operators": "map",
  "/b2b/travel-advisors": "compass",
  "/b2b/groups": "users",
  "/b2b/mice": "presentation",
  "/b2b/corporate": "briefcase",
  "/b2b/dmc-services": "layers",
  "/b2b/become-a-partner": "shield-check",
  "/about": "building",
  "/contact": "message-circle",
  "/journal": "file-text",
  "/gallery": "sparkles",
  "/destinations": "map",
  "/request-a-quote": "clipboard-check",
};

function toLink(item: NavItem): NavLink | null {
  const href = safeHref(item.url);
  if (!href) return null;
  const icon = item.icon || ROUTE_ICONS[href.split(/[?#]/)[0]!];
  return {
    href,
    label: upgradeLabel(item.label),
    ...(item.description ? { blurb: item.description } : {}),
    ...(item.openInNewTab ? { newTab: true } : {}),
    ...(icon ? { icon } : {}),
  };
}

/** CRM nav items -> the header's NavEntry list. Items without a usable link are dropped. */
export function toNavEntries(items: NavItem[]): NavEntry[] {
  const entries: NavEntry[] = [];
  for (const item of items) {
    if (item.type === "BUTTON") continue;
    const href = safeHref(item.url);
    const children = item.children.map(toLink).filter((l): l is NavLink => l !== null);
    if (children.length === 0) {
      if (href) entries.push({ id: item.id, label: upgradeLabel(item.label), href, ...(item.openInNewTab ? { newTab: true } : {}) });
      continue;
    }
    const kind = item.type === "MEGA_MENU" ? "mega" : "list";
    // An "All ..." link only when the parent page is not already one of the children.
    const showAll = href !== null && !children.some((c) => c.href === href);
    entries.push({
      id: item.id,
      label: item.label,
      href: href ?? children[0]!.href,
      menu: {
        kind,
        items: children,
        ...(showAll ? { allLabel: kind === "mega" ? `${item.label} overview` : `All ${item.label.toLowerCase()}` } : {}),
      },
      ...(item.isHighlighted ? { emphasis: true } : {}),
    });
  }
  return entries;
}

export function toNavButtons(items: NavItem[]): NavButton[] {
  return items.flatMap((item) => {
    const href = safeHref(item.url);
    return href ? [{ id: item.id, label: upgradeLabel(item.label), href, style: item.buttonStyle ?? "PRIMARY", newTab: item.openInNewTab }] : [];
  });
}
