/**
 * Sample programmes on the home page: one card per experience.
 *
 * TODO(business): every value below is a realistic SAMPLE written to show the
 * format, not a published product. Check the duration, highlights and minimum
 * group size of each card (or replace them with a real programme) before
 * launch. Images are the site's own photographs (public/images, docs/images.md).
 */

export type SampleProgramme = {
  /** Experience slug in src/content/leisure.ts: the card links to that page. */
  slug: string;
  name: string;
  title: string;
  imageKey: string;
  days: number;
  nights: number;
  highlights: [string, string, string];
  /** Smallest group we quote for this format. */
  minPax: number;
};

export const SAMPLE_PROGRAMMES: SampleProgramme[] = [
  {
    slug: "luxury",
    name: "Luxury",
    title: "Palaces, riads and a desert camp", // TODO(business): confirm
    imageKey: "d2-mice-riad-rooftop-pool",
    days: 7, // TODO(business)
    nights: 6,
    highlights: ["Palace hotel and private riad stays", "Private guides in Marrakech and Fès", "A night in a luxury Agafay camp"],
    minPax: 2, // TODO(business)
  },
  {
    slug: "adventure",
    name: "Adventure",
    title: "High Atlas trek and Sahara dunes", // TODO(business): confirm
    imageKey: "e01-merzouga-quads",
    days: 6, // TODO(business)
    nights: 5,
    highlights: ["Guided trek from Imlil", "E-bike day in Agafay", "Camels and quads in Merzouga"],
    minPax: 2, // TODO(business)
  },
  {
    slug: "culture",
    name: "Culture",
    title: "Imperial cities and the kasbah road", // TODO(business): confirm
    imageKey: "c7-ait-ben-haddou",
    days: 8, // TODO(business)
    nights: 7,
    highlights: ["Fès el-Bali with a licensed guide", "Artisans' workshops in the medinas", "Aït Benhaddou and the southern kasbahs"],
    minPax: 2, // TODO(business)
  },
  {
    slug: "wellness",
    name: "Wellness",
    title: "Slow days, hammam and the ocean", // TODO(business): confirm
    imageKey: "e14-majorelle-villa",
    days: 5, // TODO(business)
    nights: 4,
    highlights: ["Traditional hammam rituals", "Yoga in the Marrakech palm grove", "Two nights by the sea in Essaouira"],
    minPax: 2, // TODO(business)
  },
  {
    slug: "gastronomy",
    name: "Gastronomy",
    title: "Markets, kitchens and Moroccan tables", // TODO(business): confirm
    imageKey: "e12-souk-lanterns",
    days: 5, // TODO(business)
    nights: 4,
    highlights: ["Cooking class from market to tagine", "Medina food walk with a local guide", "Olive oil and argan visits"],
    minPax: 2, // TODO(business)
  },
  {
    slug: "private",
    name: "Private",
    title: "Morocco at your clients' own pace", // TODO(business): confirm
    imageKey: "c8-dades-gorge",
    days: 7, // TODO(business)
    nights: 6,
    highlights: ["Private vehicle and driver throughout", "Flexible days, changed on the road", "One coordinator for the whole file"],
    minPax: 1, // TODO(business)
  },
];
