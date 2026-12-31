/**
 * Private case studies.
 *
 * Company work lives in /private/cases.json and /public/cases/, both gitignored.
 * `npm run seal` encrypts them into /sealed (safe to commit); Vercel decrypts that
 * with CASES_KEY, and visitors need CASES_PASSWORD to open a case study.
 *
 * To remove a project immediately: delete its entry from private/cases.json,
 * run `npm run seal`, and push. (Or delete /sealed and push to remove them all.)
 */
import fs from "node:fs";
import { hasSealed, readSealedData } from "./sealed";
import { publicCases } from "@/data/public-cases";
import path from "node:path";
import type { Project } from "@/data/content";

export type Frame = {
  src: string;
  w: number;
  h: number;
  /** Frame name, shown above it like on the Figma canvas. */
  label: string;
};

export type ChatScreen = Frame;

/** A case study told as a chat (used for chat products). */
export type ChatStory = {
  greeting: string;
  /** soft: a light tint of the colour, for backgrounds. */
  product: { name: string; color: string; soft: string };
  client?: { name: string; color: string; soft: string };
  hero: ChatScreen[];
  thread: {
    q: string;
    answers: string[];
    theme?: "product" | "client";
    screens?: ChatScreen[];
    compare?: ChatScreen[];
    points?: { title: string; body: string }[];
    palette?: boolean;
  }[];
};

/**
 * One section of a case study. Every project uses the same sections in the same order:
 * the short version, colour and type, then 3 to 5 screens (problem + decision).
 */
export type CaseSection = {
  id: string;
  title: string;
  /** The short version: three label and text pairs. */
  short?: [string, string][];
  /** For a screen: what was wrong, and what I decided. One sentence or two each. */
  problem?: string;
  decision?: string;
  body?: string[];
  /** wide: full width screens, panel: one tall cut-out, phones: three in a row, pages: three cards or printed pages, pair: two phones beside the text. */
  kind?: "wide" | "panel" | "phones" | "pages" | "pair";
  shots?: Frame[];
  colours?: { name: string; hex: string; ink: string; share: number }[];
  /** `image`: a cut-out from the real screen, for fonts that cannot be loaded here. */
  type?: { family: string; use: string; css: string; weight: number; sample: string; image?: Frame }[];
  caption?: string;
};

/** What every case study page has. `line` is the big headline. */
type StoryBase = {
  line: string;
  logo: Frame;
  facts: [string, string][];
  sections: CaseSection[];
  about: { title: string; body: string[] };
};

/** Told by a real timer that tracks the reader. */
export type TimerStory = StoryBase & {
  kind: "timer";
  /** Name of the first timesheet entry. */
  heroEntry: string;
  /** Inline SVG, so its parts can move. */
  mascot: string;
  sheet: { title: string; body: string; you: string };
  mine: { title: string; total: string; rows: { day: string; time: string; minutes: number }[]; note: string };
};

/** A cable plugs into the phone, then phones park in charging bays. */
export type ChargeStory = StoryBase & {
  kind: "charge";
  before: Frame;
  after: Frame;
  bays: { title: string; body: string; items: { name: string; text: string; shot: Frame }[] };
};

/** A shop shutter opens on the page, then the reader slides between two versions of a busy day. */
export type ShopStory = StoryBase & {
  kind: "shop";
  screen: Frame;
  /** The logo in one colour, painted on the shutter. */
  sign: Frame;
  slider: { title: string; body: string; label: string; before: Frame; after: Frame; beforePhone: Frame; afterPhone: Frame };
};

/** Two people and the platform between them, on one line taken from the logo. They come together in eight steps. */
export type MeetStory = StoryBase & {
  kind: "meet";
  people: [string, string, string];
  /** `who`: 0 the fan, 1 the platform, 2 the dream person, 3 everyone. */
  steps: { title: string; body: string; items: { who: number; text: string }[] };
};

/** A lesson video that only makes sense with the key. */
export type KeyStory = StoryBase & {
  kind: "key";
  video: Frame;
  /** `at`: where the video sits on the screen, in percent: left, top, width, height. */
  lock: { title: string; body: string; on: string; off: string; screen: Frame; at: [number, number, number, number] };
};

/** A car that drives in, comes apart and goes up on a lift. */
export type WheelsStory = StoryBase & {
  kind: "wheels";
  pick: { title: string; body: string; items: { name: string; text: string }[] };
};

/** The logo as a sunrise: sea, sun, circle and bird come together. */
export type SunStory = StoryBase & {
  kind: "sun";
  rise: { title: string; body: string; label: string; steps: [string, string][] };
};

/** A name made of two words, and a profile that hangs like a site pass. */
export type PassStory = StoryBase & {
  kind: "pass";
  /** The two Sinhala words, how they sound and what they mean. */
  words: { text: string; sound: string; meaning: string }[];
  pass: { title: string; body: string; points: [string, string][]; swing: string; shot: Frame };
};

export type Story = SunStory | PassStory | TimerStory | ChargeStory | ShopStory | MeetStory | KeyStory | WheelsStory;

export type CaseStudy = {
  /** A page with its own creative world. Replaces the standard sections between the header and the footer. */
  story?: Story;
  /** Which page design to use. Default: cover + decisions. */
  /** Own, already-public work: no password, lives in the repo. */
  public?: boolean;
  layout?: "chat";
  chat?: ChatStory;
  slug: string;
  name: string;
  kind: string;
  tagline: string;
  client: string;
  role: string;
  status: string;
  platform: string;
  year: string;
  device: "phone" | "desktop";
  /** canvas: cover and panel colour, ink: text on it. */
  brand: { canvas: string; ink: string };
  /** 1 desktop screen or 2–3 phone screens for the cover. */
  hero: Frame[];
  overview: string;
  problem: string[];
  /**
   * Design decisions. One desktop frame can be shown as a close-up:
   * crop x, y, w are fractions of the frame (the crop is always 16:10).
   */
  details: {
    title: string;
    body: string;
    frames: Frame[];
    crop?: { x: number; y: number; w: number };
    /** Fill the panel edge to edge (for screens whose background matches the brand colour). */
    fill?: boolean;
  }[];
  palette: { name: string; hex: string; use: string }[];
  type?: { family: string; use: string }[];
  /** Card image to use on the home page instead of the public one. */
  cardImage?: string;
  /** Device frame for that card. */
  cardDevice?: "phone" | "browser";
};

type PrivateData = {
  cases: CaseStudy[];
  /** Extra project cards (unlaunched work) shown only locally. */
  cards?: Project[];
  /** Local-only order for the top stacked cards on the home page. */
  featured?: string[];
};

function normalise(data: Partial<PrivateData> | unknown[]): PrivateData {
  if (Array.isArray(data)) return { cases: data as CaseStudy[] };
  return { cases: data.cases ?? [], cards: data.cards ?? [], featured: data.featured };
}

/** Rewrites /cases/... image paths to the protected /media/... route (sealed mode only). */
function toMedia<T>(x: T): T {
  if (typeof x === "string") return (x.startsWith("/cases/") ? "/media/" + x.slice(7) : x) as T;
  if (Array.isArray(x)) return x.map(toMedia) as T;
  if (x && typeof x === "object") {
    return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, toMedia(v)])) as T;
  }
  return x;
}

let cache: PrivateData | null = null;

/**
 * Local: reads private/cases.json (gitignored), images served from public/cases.
 * Vercel: decrypts sealed/data.bin with CASES_KEY, images go through /media (password checked).
 * Neither present: no case studies at all.
 */
function load(): PrivateData {
  if (cache && process.env.NODE_ENV === "production") return cache;
  const file = path.join(process.cwd(), "private", "cases.json");
  let out: PrivateData = { cases: [] };
  try {
    if (fs.existsSync(file)) {
      out = normalise(JSON.parse(fs.readFileSync(file, "utf8")));
    } else if (hasSealed()) {
      out = toMedia(normalise(readSealedData() as Partial<PrivateData>));
    }
  } catch {
    out = { cases: [] };
  }
  // Public case studies are always there, even without the private data.
  const own = new Set(out.cases.map((c) => c.slug));
  out = { ...out, cases: [...out.cases, ...publicCases.filter((c) => !own.has(c.slug))] };
  cache = out;
  return out;
}

/** Original /cases/... paths that anyone may load: the cover image of every project (home page cards). */
export function publicMedia(): Set<string> {
  const set = new Set<string>();
  for (const c of load().cases) {
    if (!c.cardImage) continue;
    set.add(c.cardImage.replace(/^\/media\//, "/cases/"));
  }
  return set;
}

export function isLaunched(c: CaseStudy) {
  return ["launched", "live"].includes(c.status.toLowerCase());
}

export function getCases(): CaseStudy[] {
  return load().cases;
}

export function getCase(slug: string): CaseStudy | undefined {
  return load().cases.find((c) => c.slug === slug);
}

/** Local-only override for the top stacked cards (can include private cards). */
export function getFeaturedOrder(): string[] | undefined {
  return load().featured;
}

export function getPrivateCards(): Project[] {
  return load().cards ?? [];
}
