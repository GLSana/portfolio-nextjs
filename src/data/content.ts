/**
 * All site copy lives here. Components only read from this file.
 */

export const profile = {
  name: "Akila Santhush",
  first: "Akila",
  last: "Santhush",
  role: "UI/UX Engineer",
  company: "Qriomatrix",
  country: "Sri Lanka",
  timezone: "Asia/Colombo",
  email: "akilasanthushgl@gmail.com",
  github: "https://github.com/GLSana",
  linkedin: "https://www.linkedin.com/in/akila-santhush-6095631bb/",
  site: "https://akilasanthush.vercel.app",
  // Drop a PDF in /public and set e.g. "/Akila_Santhush_CV.pdf" to show a CV link.
  resumeUrl: "",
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

/** Big stacked posters */
export const featured: Project[] = [
  {
    slug: "qriobot-ai",
    name: "QrioBot AI",
    kind: "AI assistant",
    company: "Qriomatrix",
    year: "2025",
    line: "Making an AI product feel like a conversation, not a control panel.",
    role: ["UX strategy", "Conversation flows", "UI", "Design system"],
    device: "browser",
    bg: "#16132B",
    fg: "#F3F0FF",
    accent: "#C6F432",
  },
  {
    slug: "the-fine-qbit",
    name: "The Fine Qbit",
    kind: "SaaS platform",
    company: "Qriomatrix",
    year: "2025",
    line: "Stakeholder requirements in, a scoped MVP and a dashboard people can read out.",
    role: ["Business analysis", "BRD", "IA", "UI"],
    device: "browser",
    bg: "#0E3B2E",
    fg: "#EAF5EE",
    accent: "#FFB547",
  },
  {
    slug: "jabburr",
    name: "Jabburr",
    kind: "Social platform",
    company: "Qriomatrix",
    year: "2025",
    line: "Feeds, replies and reactions, designed to keep people talking.",
    role: ["Product design", "Mobile UI", "Components"],
    device: "phone",
    bg: "#2B4BFF",
    fg: "#FFFFFF",
    accent: "#FF9EDB",
  },
  {
    slug: "mft-gateway",
    name: "MFT Gateway",
    kind: "B2B file transfer",
    company: "Aayu Technologies",
    year: "2024",
    line: "Partner setup, SFTP and AS2 configuration made approachable for non-experts.",
    role: ["UI design", "Usability testing", "Branding", "Angular"],
    device: "browser",
    bg: "#E9E4D8",
    fg: "#1A1A1A",
    accent: "#FF5C35",
  },
];

/** Index list with hover previews */
export const more: Project[] = [
  {
    slug: "qriocharge",
    name: "QrioCharge",
    kind: "Product design",
    company: "Qriomatrix",
    year: "2025",
    line: "Concept to production.",
    role: ["Requirements", "Prototyping", "UI"],
    device: "browser",
    bg: "#FF6B2C",
    fg: "#1A0A00",
    accent: "#FFF1E8",
  },
  {
    slug: "dreammeets",
    name: "DreamMeets",
    kind: "Mobile app",
    company: "Qriomatrix",
    year: "2025",
    line: "Onboarding and flows.",
    role: ["Research", "Onboarding", "Mobile UI"],
    device: "phone",
    bg: "#F6B6D8",
    fg: "#3A0B25",
    accent: "#FFFFFF",
  },
  {
    slug: "basunnahe",
    name: "Basunnahe",
    kind: "Product design",
    company: "Qriomatrix",
    year: "2025",
    line: "End-to-end product.",
    role: ["User flows", "Wireframes", "UI"],
    device: "browser",
    bg: "#F1D27A",
    fg: "#2A2000",
    accent: "#FFFFFF",
  },
  {
    slug: "qrflash",
    name: "QRFlash",
    kind: "Web app",
    company: "Qriomatrix",
    year: "2025",
    line: "A fast utility.",
    role: ["UX", "UI", "Landing page"],
    device: "phone",
    bg: "#111111",
    fg: "#F5F5F5",
    accent: "#E8FF4A",
  },
  {
    slug: "qriomatrix-site",
    name: "Qriomatrix.com",
    kind: "Corporate website",
    company: "Qriomatrix",
    year: "2025",
    line: "Positioning and brand.",
    role: ["IA", "Visual design", "Marketing"],
    device: "browser",
    bg: "#5B4BFF",
    fg: "#FFFFFF",
    accent: "#C6F432",
  },
];

export const process = [
  {
    n: "01",
    title: "Listen",
    body: "I sit with founders, users and whoever answers the support emails. Stakeholder interviews, user studies, competitor teardowns. Most design problems are actually unclear-requirement problems.",
  },
  {
    n: "02",
    title: "Write it down",
    body: "Before any pixels: a BRD, an MVP scope everyone signs off on, and a roadmap that says what we're not building yet. This is where a lot of designers stop being invited to the room. I like the room.",
  },
  {
    n: "03",
    title: "Design",
    body: "Flows, then wireframes, then high-fidelity UI on top of a design system, so screen 40 looks like it belongs with screen 4. Prototypes go in front of people early.",
  },
  {
    n: "04",
    title: "Ship it",
    body: "I write React, Next.js and Tailwind, so handoff is a conversation in the pull request, not a 60-page spec. What gets built is what got designed.",
  },
];

export const history = [
  {
    when: "May 2025 → now",
    title: "UI/UX Engineer",
    where: "Qriomatrix Technologies, Colombo",
    note: "Joined as Associate, promoted to UI/UX Engineer. End-to-end design across SaaS, AI, marketplace and enterprise products: research, BRDs, MVP scope, roadmaps, UI, design systems, plus landing pages, branding and investor decks.",
    current: true,
  },
  {
    when: "2025",
    title: "Graduated, BSc (Hons) Computing & IS",
    where: "Sabaragamuwa University of Sri Lanka",
    note: "GPA 3.66.",
  },
  {
    when: "Feb → Jul 2024",
    title: "Intern UI/UX Engineer",
    where: "Aayu Technologies, Mount Lavinia",
    note: "MFT Gateway, AS2 Gateway, EDI Generator. Product UI in Figma and XD, brand identities, usability testing, SEO, and Angular frontends.",
  },
  {
    when: "Nov 2023",
    title: "BITCODE V 4.0, 1st runner-up",
    where: "Inter-university coding contest, Rajarata University",
  },
  {
    when: "Sep 2023",
    title: "INNOVA 2023, 2nd runner-up",
    where: "Intra-university innovation competition",
  },
  {
    when: "2020",
    title: "Initial commit",
    where: "Started at Sabaragamuwa University",
  },
];

export const layers = [
  { group: "Design", items: ["Figma", "Adobe XD", "Illustrator", "After Effects", "Canva"] },
  { group: "Product", items: ["UX research", "BRDs", "MVP scoping", "Roadmaps", "Jira", "Power BI"] },
  { group: "Code", items: ["React", "Next.js", "TypeScript", "Tailwind", "Angular", "Laravel"] },
];
