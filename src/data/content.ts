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

/** Big stacked posters — strongest, most recent work first */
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
    kind: "SaaS platform",
    company: "Qriomatrix",
    year: "2025",
    line: "Stakeholder requirements in, a scoped MVP and a dashboard people can actually read out.",
    role: ["Business analysis", "BRD", "IA", "UI"],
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
    role: ["Product design", "Mobile UI", "Components"],
    device: "phone",
    bg: "#2B4BFF",
    fg: "#FFFFFF",
    accent: "#FF9EDB",
    image: "/work/jabburr.jpg",
    href: "https://www.jabburr.com",
  },
];

/** Index list with hover previews */
export const more: Project[] = [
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
    device: "phone",
    bg: "#F6B6D8",
    fg: "#3A0B25",
    accent: "#FFFFFF",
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
    when: "Dec 2025 → now",
    title: "UI/UX Engineer",
    where: "Qriomatrix Technologies, Colombo",
    note: "Owning products end to end: research, BRDs, MVP scope and roadmaps through to UI and design systems, across SaaS, AI, marketplace and enterprise products.",
    current: true,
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
