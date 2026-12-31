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
    year: "2026",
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
    cardImage: "/work/oceanus/story/home.webp",
    cardDevice: "browser",
    story: {
      kind: "sun",
      line: "Trust comes before the trip.",
      logo: {
        src: "/work/oceanus/story/logo.svg",
        w: 880,
        h: 181,
        label: "Oceanus Tours"
      },
      facts: [
        [
          "Project",
          "Brand for a tour company"
        ],
        [
          "My role",
          "Brand, homepage design, strategy"
        ],
        [
          "Status",
          "Live. My side project"
        ]
      ],
      sections: [
        {
          id: "short",
          title: "The short version",
          short: [
            [
              "The problem",
              "People in Europe book a trip from thousands of kilometres away, with a company they have never heard of."
            ],
            [
              "What I did",
              "I created the brand, designed the homepage, and lead how the tours are packaged and presented."
            ],
            [
              "Where it is now",
              "The site is live at oceanus‑tours.com."
            ]
          ]
        },
        {
          id: "style",
          title: "Colour and type",
          body: [
            "Navy is for trust. Yellow is the sun, so it goes on the one button that matters most. White gives the photos room."
          ],
          colours: [
            {
              name: "White",
              hex: "#FFFFFF",
              ink: "#02295C",
              share: 80
            },
            {
              name: "Ocean Navy",
              hex: "#023E8A",
              ink: "#FFFFFF",
              share: 10
            },
            {
              name: "Sun Yellow",
              hex: "#EDC531",
              ink: "#02295C",
              share: 9
            },
            {
              name: "Lagoon",
              hex: "#00B4D8",
              ink: "#02295C",
              share: 1
            }
          ],
          caption: "How much of the brochure pages each colour covers, rounded.",
          type: [
            {
              family: "Open Sans Bold",
              use: "for headlines",
              css: "--uc-open",
              weight: 700,
              sample: "Yours starts here."
            },
            {
              family: "Lato",
              use: "for details",
              css: "--uc-lato",
              weight: 400,
              sample: "7-Day Beach Escape"
            }
          ]
        },
        {
          id: "home",
          title: "The trip first",
          kind: "wide",
          problem: "Many tour companies show the same beach photos, and the price is often hard to find.",
          decision: "Start with one promise and one real tour, with its price. Dollar pricing and free airport transfer sit right below.",
          shots: [
            {
              src: "/work/oceanus/story/home.webp",
              w: 2400,
              h: 1500,
              label: "Oceanus Tours homepage design with a seven day beach tour and its price"
            }
          ]
        },
        {
          id: "print",
          title: "The same story on paper",
          kind: "pages",
          problem: "Some travellers and travel agencies like to decide with a brochure in their hands.",
          decision: "Keep the logo, the navy and the yellow. Give each page one question: why Sri Lanka, and how comfortable do you want it?",
          shots: [
            {
              src: "/work/oceanus/story/cover.webp",
              w: 992,
              h: 1407,
              label: "Cover of the Oceanus Tours brochure"
            },
            {
              src: "/work/oceanus/story/ways.webp",
              w: 992,
              h: 1407,
              label: "Brochure page about ways to experience Sri Lanka"
            },
            {
              src: "/work/oceanus/story/tiers.webp",
              w: 992,
              h: 1407,
              label: "Brochure page comparing Silver, Gold and Platinum"
            }
          ]
        }
      ],
      rise: {
        title: "The logo is a sunrise",
        body: "Four simple pieces. Each one says something about the company.",
        label: "Drag the sun",
        steps: [
          [
            "Sea",
            "The company is Sri Lankan, and so is the sea. Navy stands for trust."
          ],
          [
            "Sun",
            "Warm yellow, coming up behind the wave. A trip is about to start."
          ],
          [
            "Circle",
            "One line holds it all together, and keeps it clear at small sizes."
          ],
          [
            "Bird",
            "A single bird, for the feeling of travel."
          ]
        ]
      },
      about: {
        title: "About me",
        body: [
          "I'm Akila Santhush, a product designer in Sri Lanka. I created this brand and designed the homepage.",
          "Oceanus Tours belongs to Oceanus Horizon Lanka. I work on it as a side project."
        ]
      }
    },
  },
];
