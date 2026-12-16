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

export type CaseStudy = {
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

/** Original /cases/... paths that anyone may load: cover images of products that are already live. */
export function publicMedia(): Set<string> {
  const set = new Set<string>();
  for (const c of load().cases) {
    if (!isLaunched(c) || !c.cardImage) continue;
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
