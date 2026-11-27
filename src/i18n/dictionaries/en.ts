/**
 * Interface strings shared across templates (header, footer, CTAs, forms).
 * Page copy lives in src/content. A French dictionary must export the same
 * shape (`typeof en`).
 */
export const en = {
  cta: {
    // One best label per job (2026-11 CTA list).
    quote: "Request a B2B Proposal",
    b2bQuote: "Request a B2B Proposal",
    partner: "Become a B2B Partner",
    login: "Partner Login",
    whatsappOps: "Talk to Our B2B Team",
    requestThis: "Request Net Rates",
    explore: "Explore",
    brief: "Send Your Brief",
    tailorMade: "Create a Tailor-Made Trip",
    programmes: "View Morocco Programmes",
    experiences: "Explore B2B Experiences",
    contact: "Speak With a Morocco Expert",
  },
  nav: {
    menu: "Menu",
    close: "Close menu",
    skip: "Skip to content",
    backToTop: "Back to top",
    languageSoon: "French version coming soon",
  },
  footer: {
    tagline: "Your ground partner in Morocco.",
    newsletterTitle: "Trade newsletter",
    newsletterBody: "New programmes, hotel openings and fam trip dates. For travel professionals only.",
  },
  cookies: {
    message:
      "We use no tracking or advertising cookies. Accepting also allows third-party content, such as the Google Map on our contact page.",
    accept: "Accept",
    decline: "Essential only",
    more: "Cookie policy",
  },
} as const;

export type Dictionary = typeof en;
