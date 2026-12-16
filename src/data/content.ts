/**
 * All site copy lives here. Components only read from this file.
 */

export const profile = {
  name: "Akila Santhush",
  first: "Akila",
  last: "Santhush",
  role: "Product Designer",
  company: "Qriomatrix",
  country: "Sri Lanka",
  timezone: "Asia/Colombo",
  email: "akilasanthushgl@gmail.com",
  github: "https://github.com/GLSana",
  linkedin: "https://www.linkedin.com/in/akila-santhush-6095631bb/",
  site: "https://akilasanthush.vercel.app",
  // Drop a PDF in /public and set e.g. "/Akila_Santhush_CV.pdf" to show a CV link.
  resumeUrl: "/Akila_Santhush_Product_Designer_CV.pdf",
  available: true,
};

export type Device = "browser" | "phone";

export type Project = {
  slug: string;
  name: string;
  kind: string;
  company: string;
  year: string;
  /** One honest sentence. TODO(Akila): replace with problem → what you did → result. */
  line: string;
  role: string[];
  device: Device;
  bg: string;
  fg: string;
  accent: string;
  /** Optional real screenshot in /public, shown inside the device frame. */
  image?: string;
  /** Optional case study / live link. */
  href?: string;
};

/** Big stacked posters — strongest, most recent work first */
const firstSet: Project[] = [
  {
    slug: "qriobot-ai",
    name: "QrioBot AI",
    kind: "AI ordering bot",
    company: "Qriomatrix",
    year: "2025",
    line: "Restaurant ordering through an AI bot that feels like a conversation, not a control panel.",
    role: ["UX strategy", "Conversation flows", "UI", "Design system"],
    device: "phone",
    bg: "#16132B",
    fg: "#F3F0FF",
    accent: "#C6F432",
  },
  {
    slug: "qrflash",
    name: "DOMSpeed",
    kind: "QR ordering platform",
    company: "Qriomatrix",
    year: "2026",
    line: "QR ordering that links customers, kitchens and the till. Rebranded from QR Flash: brand, website and trade-show booth.",
    role: ["Brand system", "Web design", "Landing page", "Print collateral"],
    device: "browser",
    bg: "#F3ECDF",
    fg: "#15120F",
    accent: "#D9551F",
    image: "/work/domspeed.jpg",
    href: "https://domspeed.com",
  },
  {
    slug: "the-fine-qbit",
    name: "The Fine Qbit",
    kind: "E-learning platform",
    company: "Qriomatrix",
    year: "2025",
    line: "E-learning with advanced DRM and video streaming, designed so learners never notice the protection.",
    role: ["Product design", "IA", "Business analysis"],
    device: "browser",
    bg: "#0E3B2E",
    fg: "#EAF5EE",
    accent: "#FFB547",
  },
  {
    slug: "jabburr",
    name: "Jabburr",
    kind: "Social super app",
    company: "Qriomatrix",
    year: "2025",
    line: "A privacy-first social app: posts, video and a marketplace in one, with no pay-to-play reach.",
    role: ["Product design", "Web app", "Design system"],
    device: "phone",
    bg: "#D4002C",
    fg: "#FFFFFF",
    accent: "#00A8F4",
    image: "/work/jabburr.jpg",
    href: "https://www.jabburr.com",
  },
];

/** Index list with hover previews */
const secondSet: Project[] = [
  {
    slug: "mft-gateway",
    name: "MFT Gateway",
    kind: "B2B file transfer",
    company: "Aayu Technologies",
    year: "2024",
    line: "A serverless AS2 and EDI gateway. Trading-partner setup made approachable for non-experts.",
    role: ["UI design", "Usability testing", "Branding", "Angular"],
    device: "browser",
    bg: "#E9E4D8",
    fg: "#1A1A1A",
    accent: "#FF5C35",
    image: "/work/mft-gateway.jpg",
    href: "https://www.mftgateway.com",
  },
  {
    slug: "basunnahe",
    name: "Basunnahe.lk",
    kind: "Construction marketplace",
    company: "Qriomatrix",
    year: "2025",
    line: "Classifieds where Sri Lankans find and hire verified construction workers, in Sinhala and English.",
    role: ["User flows", "Wireframes", "UI"],
    device: "browser",
    bg: "#F1D27A",
    fg: "#2A2000",
    accent: "#FFFFFF",
    image: "/work/basunnahe.jpg",
    href: "https://basunnahe.lk",
  },
  {
    slug: "qriocharge",
    name: "QrioCharge",
    kind: "EV charging app",
    company: "Qriomatrix",
    year: "2026",
    line: "Scan, charge and pay: affordable EV charging for Sri Lankan cars, bikes and three-wheelers.",
    role: ["Requirements", "Prototyping", "Mobile UI"],
    device: "phone",
    bg: "#FF6B2C",
    fg: "#1A0A00",
    accent: "#FFF1E8",
  },
  {
    slug: "dreammeets",
    name: "DreamMeets",
    kind: "Time marketplace",
    company: "Qriomatrix",
    year: "2025",
    line: "Fans book short, secure meetings with verified celebrities and experts.",
    role: ["Research", "Onboarding", "Mobile UI"],
    device: "browser",
    bg: "#F6B6D8",
    fg: "#3A0B25",
    accent: "#FFFFFF",
  },
  {
    slug: "oceanus-tours",
    name: "Oceanus Tours",
    kind: "Travel brand",
    company: "Side project",
    year: "2026",
    line: "Brand, homepage design and product strategy for a Sri Lankan tour operator selling to European travellers.",
    role: ["Brand identity", "Web design", "Product strategy"],
    device: "browser",
    bg: "#023E8A",
    fg: "#FFFFFF",
    accent: "#EDC531",
    image: "/work/oceanus/hero.jpg",
  },
  {
    slug: "qrio-ewings",
    name: "Qrio eWings",
    kind: "Assistive tech brand",
    company: "Qrio Innovations",
    year: "2025",
    line: "Branding and marketing for products built for people with disabilities.",
    role: ["Branding", "Marketing", "Visual design"],
    device: "browser",
    bg: "#0F5C4D",
    fg: "#F2FBF8",
    accent: "#FFD23F",
  },
  {
    slug: "qriomatrix-site",
    name: "Qriomatrix.com",
    kind: "Company website",
    company: "Qriomatrix",
    year: "2025",
    line: "The company's own site and social campaigns, including Sinhala posts for its learning platform.",
    role: ["IA", "Visual design", "Social content"],
    device: "browser",
    bg: "#5B4BFF",
    fg: "#FFFFFF",
    accent: "#C6F432",
    image: "/work/qriomatrix.jpg",
    href: "https://www.qriomatrix.com",
  },
];

const allProjects = [...firstSet, ...secondSet];
/** The big stacked cards at the top of Work, in this order. */
export const featuredOrder = ["basunnahe", "qriocharge", "the-fine-qbit"];
export const featured: Project[] = featuredOrder
  .map((slug) => allProjects.find((p) => p.slug === slug))
  .filter((p): p is Project => Boolean(p));
export const more: Project[] = allProjects.filter((p) => !featuredOrder.includes(p.slug));

/** My workflow, in order. Every product goes through all of it. */
export const process = [
  {
    n: "01",
    title: "Requirements",
    body: "I sit with the client, the PM and the business side to pin down what the product must do, who it is for and what is out of scope. It ends as a BRD everyone signs off on.",
    with: ["Client", "PM", "Business"],
  },
  {
    n: "02",
    title: "Research",
    body: "User interviews, competitor teardowns and watching how people do the job today. Most design problems turn out to be unclear-requirement problems.",
    with: ["Users", "PM"],
  },
  {
    n: "03",
    title: "Flows & structure",
    body: "User flows and information architecture, so every screen has a reason to exist before anything gets drawn.",
    with: ["PM", "Developers"],
  },
  {
    n: "04",
    title: "Wireframes",
    body: "Low-fidelity layouts to agree on structure fast. They are cheap to change, so the arguments happen here, not in high fidelity.",
    with: ["PM", "Client"],
  },
  {
    n: "05",
    title: "UI design",
    body: "High-fidelity UI on a design system: components, colour, type and every state, so screen 40 still looks like screen 4.",
    with: ["Design team"],
  },
  {
    n: "06",
    title: "Prototype",
    body: "Clickable prototypes of the key flows, for client demos, sign-off and testing.",
    with: ["Client", "Stakeholders"],
  },
  {
    n: "07",
    title: "Usability testing",
    body: "Real people try real tasks. I watch where they hesitate, fix it and test again before anything goes to development.",
    with: ["Users", "QA"],
  },
  {
    n: "08",
    title: "Handoff & build",
    body: "Specs, components and design reviews with the developers. I read React and Next.js, so handoff is a conversation, and I check the build against the design before release.",
    with: ["Developers", "QA"],
  },
  {
    n: "09",
    title: "Launch & improve",
    body: "After launch I keep listening. Client feedback, support tickets and usage turn into fixes, revamps and the next version.",
    with: ["Client", "Support", "Marketing"],
  },
];

/** Work outside the product screens. */
export const beyond = {
  title: "And the things that sell it",
  body: "A product still has to reach people. I design the launch side too, so the product and its marketing look like one brand.",
  items: [
    "Landing pages",
    "Brand identities",
    "Social campaigns",
    "Pitch & investor decks",
    "Brochures & print",
    "Trade-show material",
  ],
};

export const history = [
  {
    when: "Dec 2025 → now",
    title: "UI/UX Engineer",
    where: "Qriomatrix Technologies, Colombo",
    note: "The product designer on most projects: requirements, research, UX and UI, testing, developer handoff and the marketing that launches them, across SaaS, AI, marketplace and enterprise products.",
    current: true,
  },
  {
    when: "2026 → now",
    title: "Product Strategist",
    where: "Oceanus Tours, side project",
    note: "Alongside Qriomatrix: built the brand and logo, designed the website homepage and lead product and marketing strategy for a Sri Lankan tour operator.",
    parallel: true,
  },
  {
    when: "May → Dec 2025",
    title: "Associate UI/UX Engineer",
    where: "Qriomatrix Technologies, Colombo",
    note: "Joined to design product UI and marketing work: landing pages, branding, social content and investor decks, alongside the product team.",
  },
  {
    when: "Feb → Jul 2024",
    title: "Intern UI/UX Engineer",
    where: "Aayu Technologies, Mount Lavinia",
    note: "MFT Gateway, AS2 Gateway, EDI Generator. Product UI in Figma and XD, brand identities, usability testing, SEO, and Angular frontends.",
  },
];

export const education = {
  when: "2020 → 2025",
  title: "BSc (Hons) Computing & Information Systems",
  where: "Sabaragamuwa University of Sri Lanka",
  note: "GPA 3.66",
};

export const awards = [
  {
    when: "2026",
    title: "NEXUS 2026",
    place: "Evaluator",
    where: "UI/UX competition, University of Moratuwa",
  },
  {
    when: "Nov 2023",
    title: "BITCODE V 4.0",
    place: "1st runner-up",
    where: "Inter-university coding contest, Rajarata University",
  },
  {
    when: "Sep 2023",
    title: "INNOVA 2023",
    place: "2nd runner-up",
    where: "Intra-university innovation competition",
  },
];

export const layers = [
  { group: "Design", items: ["Figma", "Adobe XD", "Illustrator", "After Effects", "Canva"] },
  { group: "Product", items: ["UX research", "BRDs", "MVP scoping", "Roadmaps", "Jira", "Power BI"] },
  { group: "Code", items: ["React", "Next.js", "TypeScript", "Tailwind", "Angular", "Laravel"] },
];
