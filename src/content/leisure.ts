import type { IconName } from "@/components/Icon";

/**
 * Experiences (/experiences/[slug]) and Tours (/tours/[slug]).
 *
 * The written showcase for each experience and tour format. Programmes are
 * never written here: they are created in the CRM and listed on these pages
 * by category (src/lib/cms.ts getToursByExperience). `excursions` link to the
 * day excursions under /excursions.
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
  galleryImages: string[];
  eyebrow: string;
  h1: string;
  standfirst: string;
  seoTitle: string;
  seoDescription: string;
  intro: string[];
  highlights: string[];
  inclusions: string[];
  /** Slugs in src/features/excursions/data.ts */
  excursions: string[];
  related: string[];
};

const STANDARD_INCLUSIONS = [
  "Accommodation at the agreed service level",
  "Private or shared transfers in insured vehicles",
  "Licensed guides in the client's language",
  "Activities and entrance fees as listed in the proposal",
  "One dedicated operations contact on WhatsApp",
  "24/7 on-trip assistance in Morocco",
];

export const EXPERIENCES: LeisureProduct[] = [
  {
    kind: "experience",
    slug: "luxury",
    name: "Luxury",
    menuBlurb: "Palace hotels, private riads and quiet luxury.",
    cardLine: "Palace hotels, private riads and quiet luxury.",
    icon: "gem",
    heroImage: "d2-mice-riad-rooftop-pool",
    galleryImages: ["d6-dmc-riad-patio", "e29-desert-camp-night", "e14-majorelle-villa"],
    eyebrow: "Experiences · Luxury",
    h1: "Luxury Morocco, quietly done well",
    standfirst:
      "Palace hotels and private riads, private guides, luxury camps in Agafay and the Sahara — paced for clients who expect every detail to be right.",
    seoTitle: "Luxury Morocco Experiences for Your Clients",
    seoDescription:
      "Luxury Morocco experiences for travel professionals: palace hotels, private riads, luxury desert camps and private guides, operated by our Marrakech DMC team.",
    intro: [
      "Luxury in Morocco is less about gold taps than about access, timing and calm: the right riad in the right corner of the medina, a guide who knows when to step back, a desert camp that is genuinely quiet at night.",
      "We build each luxury programme around the client's pace and preferences, then check every component before arrival.",
    ],
    highlights: [
      "Palace hotels and boutique riads in Marrakech and Fes",
      "Private, licensed guides and dedicated drivers",
      "Luxury camps in Agafay and Merzouga",
      "Private dinners, rooftop terraces and after-hours visits where possible",
    ],
    inclusions: [...STANDARD_INCLUSIONS, "Private guide throughout", "Meet & assist on arrival"],
    excursions: ["agafay-stargazing-dinner", "majorelle-jardin-secret-gardens"],
    related: ["private", "wellness", "honeymoon"],
  },
  {
    kind: "experience",
    slug: "adventure",
    name: "Adventure",
    menuBlurb: "Atlas treks, e-bikes, quads and the Sahara.",
    cardLine: "Atlas treks, e-bikes, quads and the Sahara.",
    icon: "mountain",
    heroImage: "e01-merzouga-quads",
    galleryImages: ["e11-toubkal-hikers", "e03-atlas-pass-cyclist", "e05-agafay-camel-caravan"],
    eyebrow: "Experiences · Adventure",
    h1: "Adventure in the Atlas and the Sahara",
    standfirst:
      "Trekking from Imlil, e-bike rides through Ourika and Agafay, quads and camels in the dunes — active days with licensed guides and proper safety briefings.",
    seoTitle: "Adventure Travel Morocco | Atlas & Sahara",
    seoDescription:
      "Adventure experiences in Morocco for agencies and operators: High Atlas treks, e-bike, quad and camel rides in Agafay and Merzouga, with licensed guides.",
    intro: [
      "Morocco's mountains and deserts start close to Marrakech. The High Atlas villages around Imlil, the Ourika valley and the stony Agafay desert all work as day trips, and the Sahara dunes at Merzouga reward a longer journey.",
      "Every activity is run with licensed mountain guides or vetted activity suppliers, with rules on minimum age and fitness confirmed per booking.",
    ],
    highlights: [
      "Guided treks in the High Atlas from Imlil",
      "E-bike rides in Ourika and Agafay",
      "Quad and camel rides in Agafay and Merzouga",
      "Desert camps in the Sahara",
    ],
    inclusions: [...STANDARD_INCLUSIONS, "Licensed mountain guide for treks", "Safety briefing and equipment for activities"],
    excursions: ["high-atlas-trek-day", "agafay-quad-camel-sunset", "ourika-valley-ebike", "agafay-ebike-adventure"],
    related: ["culture", "group-tours", "family"],
  },
  {
    kind: "experience",
    slug: "culture",
    name: "Culture",
    menuBlurb: "Medinas, palaces, crafts and Amazigh villages.",
    cardLine: "Medinas, palaces, crafts and Amazigh villages.",
    icon: "landmark",
    heroImage: "e16-ben-youssef-madrasa",
    galleryImages: ["e17-saadian-tombs", "b7-fes-medina", "c7-ait-ben-haddou"],
    eyebrow: "Experiences · Culture",
    h1: "Morocco's culture, with guides who live it",
    standfirst:
      "The medinas of Marrakech and Fes, palaces and madrasas, artisans at work and lunch with a family in the Atlas — told by licensed guides who know the stories.",
    seoTitle: "Cultural Tours in Morocco for Travel Trade",
    seoDescription:
      "Cultural experiences in Morocco for travel professionals: Marrakech and Fes medinas, palaces, artisans and Amazigh village visits with licensed local guides.",
    intro: [
      "Morocco's heritage is lived in, not behind glass. A good cultural day combines the monuments — Bahia Palace, Ben Youssef Madrasa, the Saadian Tombs — with the working medina, its craftspeople and its food.",
      "We match guides to the group: historians for special-interest tours, storytellers for families, specialists for architecture or crafts.",
    ],
    highlights: [
      "Marrakech medina, souks and palaces",
      "Fes el-Bali and its artisans' quarters",
      "UNESCO-listed Aït Ben Haddou",
      "Lunch with a family in an Atlas village",
    ],
    inclusions: [...STANDARD_INCLUSIONS, "Monument entrance fees", "Local guide in each city"],
    excursions: ["marrakech-souk-medina-walk", "imlil-villages-lunch-chez-habitant", "ourika-villages-crafts-argan"],
    related: ["gastronomy", "private-tours", "group-tours"],
  },
  {
    kind: "experience",
    slug: "wellness",
    name: "Wellness",
    menuBlurb: "Hammams, spa riads, gardens and slow days.",
    cardLine: "Hammams, spa riads, gardens and slow days.",
    icon: "leaf",
    heroImage: "e15-jardin-secret",
    galleryImages: ["d6-dmc-riad-patio", "e28-lalla-takerkoust-lake", "e34-oukaimeden-plateau"],
    eyebrow: "Experiences · Wellness",
    h1: "Wellness retreats in Marrakech and the Atlas",
    standfirst:
      "Traditional hammams, spa riads, garden mornings and mountain air — slow, restorative programmes for individuals and small groups.",
    seoTitle: "Wellness Retreats Morocco | Marrakech Spa",
    seoDescription:
      "Wellness experiences in Morocco for agencies and advisors: hammam rituals, spa riads, yoga, Atlas mountain retreats and slow days in Marrakech gardens.",
    intro: [
      "The hammam is part of everyday Moroccan life, and Marrakech's spa riads have turned it into a ritual worth travelling for. Combine it with garden mornings, yoga, and a few nights in the Atlas foothills.",
      "We build wellness stays at a deliberately slow pace, with transfers kept short and free time protected.",
    ],
    highlights: [
      "Traditional and spa hammam rituals",
      "Riads and hotels with spa and pool",
      "Yoga and meditation sessions on request",
      "Atlas foothill retreats and lake days",
    ],
    inclusions: [...STANDARD_INCLUSIONS, "Hammam and spa treatments as listed"],
    excursions: ["majorelle-jardin-secret-gardens", "lalla-takerkoust-lake-agafay", "menara-gardens-caleche-ride"],
    related: ["luxury", "honeymoon", "private"],
  },
  {
    kind: "experience",
    slug: "gastronomy",
    name: "Gastronomy",
    menuBlurb: "Cooking classes, food walks and riad dinners.",
    cardLine: "Cooking classes, food walks and riad dinners.",
    icon: "utensils",
    heroImage: "e20-spice-shop",
    galleryImages: ["e19-spice-shop-arch", "e18-jemaa-el-fna-dusk", "e32-ourika-pottery"],
    eyebrow: "Experiences · Gastronomy",
    h1: "Moroccan gastronomy, from souk to table",
    standfirst:
      "Market walks, cooking classes, lunch with a family in the Atlas and dinners in riad courtyards — the food of Morocco, the way Moroccans eat it.",
    seoTitle: "Food & Gastronomy Tours in Morocco",
    seoDescription:
      "Gastronomy experiences in Morocco for the travel trade: Marrakech food walks, cooking classes, family lunches in the Atlas and riad dinners, white-label.",
    intro: [
      "Moroccan cooking is regional and seasonal: tagines slow-cooked in the Atlas, street food around Jemaa el-Fna, fish on the Essaouira harbour, pastries in Fes.",
      "Our gastronomy programmes combine markets, kitchens and tables, with every dietary requirement agreed before arrival.",
    ],
    highlights: [
      "Guided food walks in the Marrakech medina",
      "Hands-on cooking classes",
      "Lunch chez l'habitant in an Atlas village",
      "Private dinners in riads and desert camps",
    ],
    inclusions: [...STANDARD_INCLUSIONS, "Meals and tastings as listed", "Dietary requirements agreed in advance"],
    excursions: ["imlil-villages-lunch-chez-habitant", "agafay-sunset-camp-dinner", "marrakech-souk-medina-walk"],
    related: ["culture", "luxury", "private-tours"],
  },
  {
    kind: "experience",
    slug: "private",
    name: "Private Experiences",
    menuBlurb: "Exclusive moments, privately arranged.",
    cardLine: "Exclusive moments, privately arranged.",
    icon: "key",
    heroImage: "e29-desert-camp-night",
    galleryImages: ["e30-milky-way-tree", "d3-mice-bahia-palace", "e26-menara-pavilion"],
    eyebrow: "Experiences · Private",
    h1: "Private experiences, arranged for one client",
    standfirst:
      "A private dinner under the stars, a palace courtyard after hours, a chef in your client's riad — moments arranged for one party only.",
    seoTitle: "Private & VIP Experiences in Morocco",
    seoDescription:
      "Private and VIP experiences in Morocco for advisors and agencies: private desert dinners, exclusive venue access, personal chefs and private guides.",
    intro: [
      "Some moments only work in private. We arrange them with venues, camps and chefs we work with directly, and confirm every detail in writing before we propose it.",
      "Availability depends on dates and venues, so we always present private experiences as options until confirmed.",
    ],
    highlights: [
      "Private dinners in the Agafay desert",
      "Exclusive-use riads and villas",
      "Personal chefs and private cooking sessions",
      "Private guides and drivers throughout",
    ],
    inclusions: ["Private transfers", "Private guide or host", "Exclusive set-up as confirmed", "One dedicated operations contact", "24/7 on-trip assistance"],
    excursions: ["agafay-stargazing-dinner", "agafay-sunset-camp-dinner"],
    related: ["luxury", "honeymoon", "tailor-made"],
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
    galleryImages: ["c8-dades-gorge", "c6-ouarzazate-kasbah", "c4-chefchaouen"],
    eyebrow: "Tours · Private",
    h1: "Private tours of Morocco",
    standfirst:
      "A private vehicle, a professional driver and licensed guides in each city — the classic way to discover Morocco, at your clients' pace.",
    seoTitle: "Private Tours of Morocco for Travel Agencies",
    seoDescription:
      "Private tours of Morocco for travel agencies and advisors: private driver and vehicle, licensed city guides, hand-picked riads and hotels, net rates.",
    intro: [
      "Private touring gives clients the freedom to stop, change pace and go further. We plan realistic days, choose hotels that suit the route, and brief drivers and guides on the client before arrival.",
    ],
    highlights: ["Private vehicle and professional driver", "Licensed guides in each city", "Flexible daily pace", "Hotels from riads to 5-star"],
    inclusions: [...STANDARD_INCLUSIONS, "Private vehicle and driver throughout"],
    excursions: ["atlas-agafay-day-combo", "asni-ouirgane-atlas-villages"],
    related: ["tailor-made", "honeymoon", "culture"],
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
    galleryImages: ["b1-marrakech-hero", "c1b-casablanca-mosque", "c2-rabat-hassan-tower"],
    eyebrow: "Tours · Groups",
    h1: "Group tours in Morocco",
    standfirst:
      "Coach circuits and fixed departures for groups — Imperial Cities, the South and the desert — with guides, hotels and meals planned for the whole group.",
    seoTitle: "Group Tours in Morocco | Coach Circuits",
    seoDescription:
      "Group tours in Morocco for tour operators and agencies: Imperial Cities and Sahara coach circuits with licensed guides, group hotels and set menus.",
    intro: [
      "Group touring in Morocco works when the logistics disappear: rooms ready on arrival, coaches parked where the group can reach them, meals served on time. That is what we plan for.",
    ],
    highlights: ["Imperial Cities and Sahara circuits", "Coaches sized to the group", "Licensed guide per coach", "Group hotels and set menus"],
    inclusions: [...STANDARD_INCLUSIONS, "Coach with driver", "Group meals as listed"],
    excursions: ["marrakech-souk-medina-walk", "ourika-valley-walk-waterfalls"],
    related: ["culture", "adventure", "family"],
  },
  {
    kind: "tour",
    slug: "family",
    format: "Private or group",
    name: "Family",
    menuBlurb: "Kid-friendly pacing, camels, gardens and pools.",
    cardLine: "Easy pacing, camels, gardens and pools.",
    icon: "baby",
    heroImage: "e25-palmeraie-camels-standing",
    galleryImages: ["e36-imlil-mule", "e27-caleche-horse", "e01-merzouga-quads"],
    eyebrow: "Tours · Family",
    h1: "Family holidays in Morocco",
    standfirst:
      "Shorter driving days, family rooms and riads with pools, camel rides, mule treks and cooking classes — Morocco planned around children's energy.",
    seoTitle: "Family Tours in Morocco for Travel Agents",
    seoDescription:
      "Family tours in Morocco for agents and advisors: kid-friendly pacing, family rooms, camel and mule rides, gardens and cooking classes from Marrakech.",
    intro: [
      "Families need different things from Morocco: shorter days on the road, hotels with space and a pool, and activities that are fun at seven and at seventy. We plan around nap times and appetites as much as around monuments.",
    ],
    highlights: ["Family rooms and riads with pools", "Camel and mule rides", "Cooking classes for all ages", "Short transfers, flexible days"],
    inclusions: [...STANDARD_INCLUSIONS, "Family rooms or connecting rooms", "Child seats on request"],
    excursions: ["imlil-mule-ride-family-tea", "menara-gardens-caleche-ride", "agafay-quad-camel-sunset"],
    related: ["adventure", "private-tours", "wellness"],
  },
  {
    kind: "tour",
    slug: "honeymoon",
    format: "Private",
    name: "Honeymoon",
    menuBlurb: "Romantic riads, desert nights and the coast.",
    cardLine: "Romantic riads, desert nights and the coast.",
    icon: "heart",
    heroImage: "e30-milky-way-tree",
    galleryImages: ["d2-mice-riad-rooftop-pool", "e22-essaouira-citadel", "e29-desert-camp-night"],
    eyebrow: "Tours · Honeymoon",
    h1: "Honeymoons in Morocco",
    standfirst:
      "A rooftop in Marrakech, a private dinner in the desert, a quiet riad by the sea in Essaouira — honeymoon itineraries with time to simply be together.",
    seoTitle: "Morocco Honeymoon Packages for Agents",
    seoDescription:
      "Morocco honeymoon packages for travel agents and advisors: romantic riads, private desert dinners, Sahara camps and Essaouira, with private transfers.",
    intro: [
      "Honeymooners want romance without logistics. We keep transfers private, choose intimate riads and camps, and add touches arranged quietly in advance.",
    ],
    highlights: ["Boutique riads and suites", "Private desert dinners", "Sahara or Agafay camps", "Essaouira by the Atlantic"],
    inclusions: [...STANDARD_INCLUSIONS, "Private transfers throughout", "Honeymoon touches on request"],
    excursions: ["agafay-stargazing-dinner", "majorelle-jardin-secret-gardens"],
    related: ["luxury", "private", "wellness"],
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
    galleryImages: ["c10-dakhla-lagoon", "c5-agadir-taghazout", "c3-tangier-night"],
    eyebrow: "Tours · Tailor-Made",
    h1: "Tailor-made Morocco, built from your brief",
    standfirst:
      "Tell us who is travelling, when and what matters to them. We design the route, choose the hotels and cost every line — no templates.",
    seoTitle: "Tailor-Made Morocco Tours for Travel Trade",
    seoDescription:
      "Tailor-made Morocco tours for travel agencies, operators and advisors: itineraries designed from your brief, costed at net rates and operated locally.",
    intro: [
      "Tailor-made is where a local DMC earns its keep. We know which routes work in which season, which hotels suit which clients, and where a day can be made easier — and we tell you honestly when an idea will not work.",
    ],
    highlights: ["Designed from a blank page", "Any region of Morocco", "Any service level", "Costed line by line"],
    inclusions: STANDARD_INCLUSIONS,
    excursions: ["oukaimeden-high-plateau", "lalla-takerkoust-lake-agafay"],
    related: ["private-tours", "luxury", "culture"],
  },
];

/** "10 days / 9 nights" -> "10 days"; other lengths ("Evening", "Any length") unchanged. */

export const experienceBySlug = (slug: string) => EXPERIENCES.find((e) => e.slug === slug);
export const tourBySlug = (slug: string) => TOURS.find((t) => t.slug === slug);
export const leisureBySlug = (slug: string) => experienceBySlug(slug) ?? tourBySlug(slug);
export const leisureHref = (p: LeisureProduct) => `/${p.kind === "experience" ? "experiences" : "tours"}/${p.slug}`;
