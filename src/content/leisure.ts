import type { IconName } from "@/components/Icon";

/**
 * Experiences (/experiences/[slug]) and Tours (/tours/[slug]).
 *
 * The hero of each experience and tour format page (eyebrow, title,
 * standfirst) and its card. Programmes are never written here: they are
 * created in the CRM and listed on these pages by category
 * (src/lib/cms.ts getToursByExperience).
 */

export type LeisureProduct = {
  kind: "experience" | "tour";
  slug: string;
  /** Tours: "Private", "Group" or "Private or group" badge. */
  format?: string;
  name: string;
  menuBlurb: string;
  cardLine: string;
  icon: IconName;
  heroImage: string;
  eyebrow: string;
  h1: string;
  standfirst: string;
  seoTitle: string;
  seoDescription: string;
};

export const EXPERIENCES: LeisureProduct[] = [
  {
    kind: "experience",
    slug: "luxury",
    name: "Luxury",
    menuBlurb: "Palace hotels, private riads and quiet luxury.",
    cardLine: "Palace hotels, private riads and quiet luxury.",
    icon: "gem",
    heroImage: "d2-mice-riad-rooftop-pool",
    eyebrow: "Experiences · Luxury",
    h1: "Luxury Morocco, quietly done well",
    standfirst:
      "Palace hotels and private riads, private guides, luxury camps in Agafay and the Sahara — paced for clients who expect every detail to be right.",
    seoTitle: "Luxury Morocco Experiences for Your Clients",
    seoDescription:
      "Luxury Morocco experiences for travel professionals: palace hotels, private riads, luxury desert camps and private guides, operated by our Marrakech DMC team.",
  },
  {
    kind: "experience",
    slug: "adventure",
    name: "Adventure",
    menuBlurb: "Atlas treks, e-bikes, quads and the Sahara.",
    cardLine: "Atlas treks, e-bikes, quads and the Sahara.",
    icon: "mountain",
    heroImage: "e01-merzouga-quads",
    eyebrow: "Experiences · Adventure",
    h1: "Adventure in the Atlas and the Sahara",
    standfirst:
      "Trekking from Imlil, e-bike rides through Ourika and Agafay, quads and camels in the dunes — active days with licensed guides and proper safety briefings.",
    seoTitle: "Adventure Travel Morocco | Atlas & Sahara",
    seoDescription:
      "Adventure experiences in Morocco for agencies and operators: High Atlas treks, e-bike, quad and camel rides in Agafay and Merzouga, with licensed guides.",
  },
  {
    kind: "experience",
    slug: "culture",
    name: "Culture",
    menuBlurb: "Medinas, palaces, crafts and Amazigh villages.",
    cardLine: "Medinas, palaces, crafts and Amazigh villages.",
    icon: "landmark",
    heroImage: "e16-ben-youssef-madrasa",
    eyebrow: "Experiences · Culture",
    h1: "Morocco's culture, with guides who live it",
    standfirst:
      "The medinas of Marrakech and Fes, palaces and madrasas, artisans at work and lunch with a family in the Atlas — told by licensed guides who know the stories.",
    seoTitle: "Cultural Tours in Morocco for Travel Trade",
    seoDescription:
      "Cultural experiences in Morocco for travel professionals: Marrakech and Fes medinas, palaces, artisans and Amazigh village visits with licensed local guides.",
  },
  {
    kind: "experience",
    slug: "wellness",
    name: "Wellness",
    menuBlurb: "Hammams, spa riads, gardens and slow days.",
    cardLine: "Hammams, spa riads, gardens and slow days.",
    icon: "leaf",
    heroImage: "e15-jardin-secret",
    eyebrow: "Experiences · Wellness",
    h1: "Wellness retreats in Marrakech and the Atlas",
    standfirst:
      "Traditional hammams, spa riads, garden mornings and mountain air — slow, restorative programmes for individuals and small groups.",
    seoTitle: "Wellness Retreats Morocco | Marrakech Spa",
    seoDescription:
      "Wellness experiences in Morocco for agencies and advisors: hammam rituals, spa riads, yoga, Atlas mountain retreats and slow days in Marrakech gardens.",
  },
  {
    kind: "experience",
    slug: "gastronomy",
    name: "Gastronomy",
    menuBlurb: "Cooking classes, food walks and riad dinners.",
    cardLine: "Cooking classes, food walks and riad dinners.",
    icon: "utensils",
    heroImage: "e20-spice-shop",
    eyebrow: "Experiences · Gastronomy",
    h1: "Moroccan gastronomy, from souk to table",
    standfirst:
      "Market walks, cooking classes, lunch with a family in the Atlas and dinners in riad courtyards — the food of Morocco, the way Moroccans eat it.",
    seoTitle: "Food & Gastronomy Tours in Morocco",
    seoDescription:
      "Gastronomy experiences in Morocco for the travel trade: Marrakech food walks, cooking classes, family lunches in the Atlas and riad dinners, white-label.",
  },
  {
    kind: "experience",
    slug: "private",
    name: "Private Experiences",
    menuBlurb: "Exclusive moments, privately arranged.",
    cardLine: "Exclusive moments, privately arranged.",
    icon: "key",
    heroImage: "e29-desert-camp-night",
    eyebrow: "Experiences · Private",
    h1: "Private experiences, arranged for one client",
    standfirst:
      "A private dinner under the stars, a palace courtyard after hours, a chef in your client's riad — moments arranged for one party only.",
    seoTitle: "Private & VIP Experiences in Morocco",
    seoDescription:
      "Private and VIP experiences in Morocco for advisors and agencies: private desert dinners, exclusive venue access, personal chefs and private guides.",
  },
];

export const TOURS: LeisureProduct[] = [
  {
    kind: "tour",
    slug: "private-tours",
    format: "Private",
    name: "Private Tours",
    menuBlurb: "Private car, private guide, your clients' pace.",
    cardLine: "Private car and guide, at your clients' pace.",
    icon: "car",
    heroImage: "e33-oukaimeden-road",
    eyebrow: "Tours · Private",
    h1: "Private tours of Morocco",
    standfirst:
      "A private vehicle, a professional driver and licensed guides in each city — the classic way to discover Morocco, at your clients' pace.",
    seoTitle: "Private Tours of Morocco for Travel Agencies",
    seoDescription:
      "Private tours of Morocco for travel agencies and advisors: private driver and vehicle, licensed city guides, hand-picked riads and hotels, net rates.",
  },
  {
    kind: "tour",
    slug: "group-tours",
    format: "Group",
    name: "Group Tours",
    menuBlurb: "Coach tours and departures for groups of all sizes.",
    cardLine: "Coach circuits and departures for groups.",
    icon: "bus",
    heroImage: "d8-dmc-jemaa-el-fnaa-sunset",
    eyebrow: "Tours · Groups",
    h1: "Group tours in Morocco",
    standfirst:
      "Coach circuits and fixed departures for groups — Imperial Cities, the South and the desert — with guides, hotels and meals planned for the whole group.",
    seoTitle: "Group Tours in Morocco | Coach Circuits",
    seoDescription:
      "Group tours in Morocco for tour operators and agencies: Imperial Cities and Sahara coach circuits with licensed guides, group hotels and set menus.",
  },
  {
    kind: "tour",
    slug: "family",
    format: "Private or group",
    name: "Family Groups",
    menuBlurb: "Multi-generational programmes, paced for every age.",
    cardLine: "Multi-generational programmes, paced for every age.",
    icon: "baby",
    heroImage: "e25-palmeraie-camels-standing",
    eyebrow: "Tours · Family Groups",
    h1: "Family group programmes in Morocco",
    standfirst:
      "Shorter driving days, family rooms and riads with pools, camel rides, mule treks and cooking classes — Morocco planned around children's energy.",
    seoTitle: "Family Tours in Morocco for Travel Agents",
    seoDescription:
      "Family tours in Morocco for agents and advisors: kid-friendly pacing, family rooms, camel and mule rides, gardens and cooking classes from Marrakech.",
  },
  {
    kind: "tour",
    slug: "honeymoon",
    format: "Private",
    name: "Honeymoon Programmes",
    menuBlurb: "Couples' itineraries for honeymoon specialists.",
    cardLine: "Couples' itineraries for honeymoon specialists.",
    icon: "heart",
    heroImage: "e30-milky-way-tree",
    eyebrow: "Tours · Honeymoon Programmes",
    h1: "Honeymoon programmes for your couples",
    standfirst:
      "A rooftop in Marrakech, a private dinner in the desert, a quiet riad by the sea in Essaouira — honeymoon itineraries with time to simply be together.",
    seoTitle: "Morocco Honeymoon Packages for Agents",
    seoDescription:
      "Morocco honeymoon packages for travel agents and advisors: romantic riads, private desert dinners, Sahara camps and Essaouira, with private transfers.",
  },
  {
    kind: "tour",
    slug: "tailor-made",
    format: "Private or group",
    name: "Tailor-Made",
    menuBlurb: "Built from scratch around your client's brief.",
    cardLine: "Built from scratch around your brief.",
    icon: "pen-tool",
    heroImage: "c4-chefchaouen",
    eyebrow: "Tours · Tailor-Made",
    h1: "Tailor-made Morocco, built from your brief",
    standfirst:
      "Tell us who is travelling, when and what matters to them. We design the route, choose the hotels and cost every line — no templates.",
    seoTitle: "Tailor-Made Morocco Tours for Travel Trade",
    seoDescription:
      "Tailor-made Morocco tours for travel agencies, operators and advisors: itineraries designed from your brief, costed at net rates and operated locally.",
  },
];

/** "10 days / 9 nights" -> "10 days"; other lengths ("Evening", "Any length") unchanged. */

export const experienceBySlug = (slug: string) => EXPERIENCES.find((e) => e.slug === slug);
export const tourBySlug = (slug: string) => TOURS.find((t) => t.slug === slug);
export const leisureBySlug = (slug: string) => experienceBySlug(slug) ?? tourBySlug(slug);
export const leisureHref = (p: LeisureProduct) => `/${p.kind === "experience" ? "experiences" : "tours"}/${p.slug}`;
