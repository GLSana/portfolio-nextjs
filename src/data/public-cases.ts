import type { CaseStudy } from "@/lib/cases";

/**
 * Case studies that are my own work and already public, so they need no password
 * and can live in the repo. Company work stays in private/cases.json (sealed).
 */
export const publicCases: CaseStudy[] = [
  {
    slug: "oceanus-tours",
    public: true,
    name: "Oceanus Tours",
    kind: "Travel brand",
    tagline: "A Sri Lankan tour brand that feels calm, warm and trustworthy before a traveller speaks to anyone.",
    client: "Oceanus Horizon Lanka (side project)",
    role: "Product Strategist",
    status: "Live",
    platform: "Brand & web design",
    year: "2026 – Present",
    device: "desktop",
    overview:
      "Oceanus Tours is a locally owned Sri Lankan tour operator selling multi-day packages to travellers from Europe. I created the brand from the ground up, designed the website homepage and lead the product and marketing strategy: how the tours are packaged and presented, and how the brand shows up at launch.",
    problem: [
      "Travellers book a Sri Lankan trip from thousands of kilometres away, often with a company they have never heard of. The brand has to earn trust in seconds, before anyone reads an itinerary.",
      "It also has to stand apart from a crowded market of tour operators that all lean on the same beach photos, while still feeling unmistakably Sri Lankan.",
    ],
    details: [
      {
        title: "Sun and sea in one mark",
        body: "The logo puts a rising sun over an ocean wave inside one circle, with a single bird for the sense of travel. Navy carries trust, sun yellow carries warmth, and the mark still reads at favicon size.",
        frames: [{ src: "/work/oceanus/logo.png", w: 800, h: 500, label: "Oceanus Tours logo" }],
      },
      {
        title: "A homepage that sells the trip first",
        body: "I designed the homepage around one promise and two clear actions: sun yellow to explore packages, ocean blue to watch the story. Trust details like dollar pricing and free airport transfers sit right under the headline, and a featured package shows the price up front.",
        frames: [{ src: "/work/oceanus/web.jpg", w: 1500, h: 938, label: "Oceanus Tours homepage design" }],
      },
    ],
    palette: [
      { name: "Ocean Navy", hex: "#023E8A", use: "Logo, headings and trust details" },
      { name: "Sun Yellow", hex: "#EDC531", use: "Sun mark and main actions" },
      { name: "Lagoon", hex: "#00B4D8", use: "Secondary actions and links" },
      { name: "White", hex: "#FFFFFF", use: "Cards and reversed logo" },
    ],
    brand: { canvas: "#023E8A", ink: "#FFFFFF" },
    hero: [{ src: "/work/oceanus/hero.jpg", w: 2880, h: 1800, label: "Oceanus Tours homepage design" }],
    cardImage: "/work/oceanus/hero.jpg",
    cardDevice: "browser",
  },
];
