import type { IconName } from "@/components/Icon";
import type { Faq } from "@/components/FaqSection";

/**
 * Trade copy for the Tours and Experiences hubs, their category pages and
 * every CRM programme page (the "why sell with us", FAQ and promise blocks).
 * Only claims the business already makes elsewhere on the site (D7): net
 * rates, white-label, quotes within 24h, one ops contact, 24/7 on-trip help,
 * licensed guides. No figures that the business has not supplied.
 */

export type ProPoint = { icon: IconName; title: string; body: string };

export type SectionPro = {
  eyebrow: string;
  title: string;
  highlight: string;
  intro: string;
  points: ProPoint[];
  faqs: Faq[];
};

export const SECTION_PRO: Record<"tours" | "experiences", SectionPro> = {
  tours: {
    eyebrow: "Why sell our tours",
    title: "Morocco tours your clients remember, at rates you can resell",
    highlight: "resell",
    intro:
      "Every tour is built, costed and run by our own operations desk in Marrakech. You get a clear day-by-day programme, net rates and one coordinator from the first quote to the final transfer.",
    points: [
      { icon: "badge-percent", title: "Net rates, your margin", body: "Clear net pricing with every inclusion listed. You set the selling price; we never market to your clients." },
      { icon: "route", title: "Realistic, well-paced routes", body: "Driving times that work, the right overnight stops and time to enjoy each place — not a checklist of cities." },
      { icon: "car", title: "Private vehicles and drivers", body: "Air-conditioned vehicles with experienced drivers, from a couple in a 4x4 to a group on a coach." },
      { icon: "user-check", title: "Licensed local guides", body: "Official guides in the medinas and monuments, in the language your clients speak." },
      { icon: "layers", title: "White-label on request", body: "Programmes and vouchers in your brand. Our team on the ground introduces itself as your local partner." },
      { icon: "life-buoy", title: "24/7 support on the road", body: "A late flight, a road closed in the Atlas, a change of plan: our team handles it and keeps you informed." },
    ],
    faqs: [
      { question: "Can you adapt a tour to my clients' dates and budget?", answer: "Yes. Every tour on this page is a starting point: we change the length, the hotels, the pace and the service level, then send a costed proposal at net rates." },
      { question: "How fast do I receive a quote?", answer: "Within 24 hours for standard requests. Peak-season or multi-city files can take a little longer for hotel availability, and we tell you up front." },
      { question: "Do you run both private tours and group departures?", answer: "Yes. Private tours run on any date for two or more travellers; group tours are quoted per departure, from small groups to coaches." },
      { question: "Can the programme carry my agency's brand?", answer: "Yes. We can prepare itineraries and vouchers in your brand and work white-label on the ground." },
      { question: "Who do I contact while my clients travel?", answer: "One named coordinator follows your file and is reachable on WhatsApp, with our team on call 24/7 during the trip." },
    ],
  },
  experiences: {
    eyebrow: "Why sell our experiences",
    title: "Experiences that turn a trip to Morocco into a story",
    highlight: "story",
    intro:
      "Luxury stays, desert nights, cooking with a local family, a hammam after the souks: we design and operate each experience ourselves, so you can add it to any programme with confidence.",
    points: [
      { icon: "sparkles", title: "Designed by a local team", body: "Experiences we know and run ourselves, with partners we have worked with on the ground." },
      { icon: "gem", title: "From boutique to palace", body: "Hand-picked riads, design hotels, palace hotels and luxury desert camps to match every client." },
      { icon: "clock", title: "Easy to combine", body: "Add an experience to a tour, or build a stay around it. We handle timings, transfers and bookings." },
      { icon: "badge-percent", title: "Net rates for partners", body: "Clear pricing with everything that is included, ready for your margin." },
      { icon: "languages", title: "In your clients' language", body: "Guides and hosts in English, French, Spanish, Italian and Arabic." },
      { icon: "shield-check", title: "Safety and care first", body: "Licensed guides, checked suppliers and proper briefings for every active experience." },
    ],
    faqs: [
      { question: "Can I add an experience to a tour I already sell?", answer: "Yes. Tell us the dates and the programme, and we fit the experience in with the right timing and transfers." },
      { question: "Are experiences private?", answer: "Most are private by default. Some, like cooking classes, can be shared or private: we say which in the proposal." },
      { question: "Do you have options for families and older travellers?", answer: "Yes. We adapt the pace, the activity level and the hotels to the group, and tell you honestly what suits whom." },
      { question: "How do I book for my clients?", answer: "Send the dates and the number of travellers. You receive a costed proposal at net rates within 24 hours for standard requests." },
    ],
  },
};

export type CategoryPro = { lead: string; points: string[]; faqs: Faq[] };

/** By category slug (src/content/leisure.ts). Categories created only in the CRM use the section copy. */
export const CATEGORY_PRO: Record<string, CategoryPro> = {
  luxury: {
    lead: "For clients who expect every detail to be right, without fuss.",
    points: [
      "Palace hotels, private riads and design hotels, chosen for the client, not the commission",
      "Private guides, private drivers and private dinners in exceptional places",
      "Luxury camps in Agafay and the Sahara, with comfort that surprises",
      "Discreet service: early check-ins, quiet tables and every transfer timed",
    ],
    faqs: [
      { question: "Which luxury hotels do you work with?", answer: "We match the hotel to the client: palace hotels and design hotels in Marrakech, private riads in the medinas, luxury camps in Agafay and Merzouga. We propose names in the quote." },
      { question: "Can you arrange private dinners and special moments?", answer: "Yes: rooftop dinners, private garden visits, a table in the desert. Tell us the occasion and we plan around it." },
    ],
  },
  adventure: {
    lead: "Active days in the Atlas and the Sahara, with licensed guides and proper safety briefings.",
    points: [
      "Trekking in the High Atlas from Imlil, with mountain guides and mule support",
      "E-bike, quad and camel rides in Agafay and the Merzouga dunes",
      "Nights in mountain lodges and desert camps",
      "Activity level explained honestly, so every client picks the right day",
    ],
    faqs: [
      { question: "Are adventure activities suitable for beginners?", answer: "Many are. We grade each activity and adapt the distance and pace to the group." },
      { question: "What about safety equipment?", answer: "Helmets and safety briefings are standard on quads and e-bikes, and treks are led by licensed mountain guides." },
    ],
  },
  culture: {
    lead: "Medinas, monuments and the people who keep traditions alive.",
    points: [
      "Licensed guides in Marrakech, Fès, Rabat and Meknès",
      "Visits to artisans: tanners, weavers, potters and zellige makers",
      "Kasbahs and ksour of the south, including Aït Benhaddou",
      "Time to wander as well as to learn, never a rushed checklist",
    ],
    faqs: [
      { question: "Can a guide speak my clients' language?", answer: "Yes. We book official guides in English, French, Spanish, Italian or Arabic, and other languages on request." },
      { question: "Can you avoid the busiest shops?", answer: "Yes. Our guides do not take clients to shops for commission unless your clients ask to shop." },
    ],
  },
  wellness: {
    lead: "Slow days, good sleep and the hammam rituals Morocco is known for.",
    points: [
      "Traditional hammam and spa rituals in riads and hotels",
      "Yoga and quiet stays in the palm grove, the Atlas or by the ocean",
      "Healthy Moroccan cooking and calm, well-paced itineraries",
      "Short transfers and no early starts unless your clients want them",
    ],
    faqs: [
      { question: "Can wellness be combined with a touring itinerary?", answer: "Yes. We add hammam, spa or yoga time to any tour, or build a slower stay around one or two bases." },
      { question: "Are treatments private?", answer: "Most spa and hammam treatments are private or in small groups. We confirm the details in the proposal." },
    ],
  },
  gastronomy: {
    lead: "Morocco through its kitchens, markets and tables.",
    points: [
      "Cooking classes with local cooks, from the market to the tagine",
      "Food walks in the medinas with a local guide",
      "Olive oil, argan and wine visits in the countryside",
      "Restaurant bookings from street food to fine dining",
    ],
    faqs: [
      { question: "Can you cater for dietary needs?", answer: "Yes. Vegetarian, vegan, gluten-free and allergies are handled when we know them in advance." },
      { question: "Are cooking classes private?", answer: "They can be private or shared. We say which in the proposal and price both if you like." },
    ],
  },
  private: {
    lead: "A private Morocco: your clients' own guide, driver and pace.",
    points: [
      "Private vehicle and driver for the whole stay",
      "Private guides for the visits that need one",
      "Flexible days: start late, stop longer, change the plan",
      "One coordinator who knows the file and the clients",
    ],
    faqs: [
      { question: "From how many travellers do you run private experiences?", answer: "From one or two travellers. The price per person goes down as the group grows." },
      { question: "Can the driver also guide?", answer: "Drivers share local knowledge on the road; in medinas and monuments we book licensed guides, as the law requires." },
    ],
  },
  "private-tours": {
    lead: "Private touring itineraries on any date, at your clients' pace.",
    points: [
      "Private vehicle and experienced driver from arrival to departure",
      "Licensed guides in the medinas and monuments",
      "Hotels from boutique riads to 5-star, matched to the client",
      "Any start date, any length, fully adapted to the brief",
    ],
    faqs: [
      { question: "Do private tours have fixed departure dates?", answer: "No. Private tours start on the date your clients choose." },
      { question: "Can I change the route?", answer: "Yes. We adjust the cities, nights and pace, and keep the driving times realistic." },
    ],
  },
  "group-tours": {
    lead: "Group tours and series, operated by one local team.",
    points: [
      "Coaches and minibuses with experienced drivers",
      "Tour leaders and local guides in your group's language",
      "Hotels and restaurants used to groups, with set menus",
      "Rooming lists, timings and vouchers handled by our ops desk",
    ],
    faqs: [
      { question: "What group sizes do you handle?", answer: "From small groups to coaches. We quote each departure for the confirmed number of travellers." },
      { question: "Can you run a series across the season?", answer: "Yes. We quote series departures and keep the same standards on every one." },
    ],
  },
  family: {
    lead: "Morocco for families: shorter drives, kid-friendly stays and real adventures.",
    points: [
      "Family rooms and riads with pools",
      "Shorter driving days and plenty of breaks",
      "Camel rides, cooking classes and activities children love",
      "Child seats and family-friendly guides on request",
    ],
    faqs: [
      { question: "Is Morocco a good destination for young children?", answer: "Yes, with the right pace. We keep drives short, pick hotels with space and pools, and plan activities by age." },
      { question: "Can you provide child seats?", answer: "Yes, on request. Tell us the children's ages when you send the brief." },
    ],
  },
  honeymoon: {
    lead: "Romantic Morocco: private riads, desert nights and time for two.",
    points: [
      "Private riads and suites with a little extra on arrival",
      "A night under the stars in a luxury desert camp",
      "Private dinners on rooftops, in gardens or in the dunes",
      "A slow pace with free time, never a rushed schedule",
    ],
    faqs: [
      { question: "Can you add surprises for the couple?", answer: "Yes: flowers, a cake, a private dinner or a hammam for two. Tell us what they would love." },
      { question: "Can a honeymoon combine the desert and the beach?", answer: "Yes. Marrakech, the Sahara and Essaouira or Agadir combine well in one or two weeks." },
    ],
  },
  "tailor-made": {
    lead: "Built from scratch around your brief, then operated by the team who designed it.",
    points: [
      "Send any brief: dates, pax, budget and the client profile",
      "Receive a costed day-by-day proposal with options",
      "Adjust it together until it is exactly right",
      "One coordinator from the first quote to the final transfer",
    ],
    faqs: [
      { question: "Is there a minimum length or budget?", answer: "No. We build anything from a short city break to a long journey, and tell you what works for the budget." },
      { question: "How many changes can I ask for?", answer: "As many as the file needs. Each version comes back costed so you can compare." },
    ],
  },
};

/** The four promises shown on every programme page. */
export const PROGRAMME_PROMISES: ProPoint[] = [
  { icon: "badge-percent", title: "Net rates", body: "Clear pricing for travel professionals, ready for your margin." },
  { icon: "clock", title: "Quote within 24h", body: "A costed proposal for your dates and pax for standard requests." },
  { icon: "layers", title: "White-label", body: "Programme and vouchers in your brand on request." },
  { icon: "life-buoy", title: "24/7 on the ground", body: "One coordinator and our team on call during the trip." },
];
