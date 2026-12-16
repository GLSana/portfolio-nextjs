"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef, useState } from "react";
import { featured as baseFeatured, more as baseMore, type Project } from "@/data/content";

/** Where a card goes: its private case study if one exists, else its live site. */
type LinkInfo = { href: string; internal: boolean } | null;
function linkFor(p: Project, cases: string[]): LinkInfo {
  if (cases.includes(p.slug)) return { href: `/work/${p.slug}`, internal: true };
  if (p.href) return { href: p.href, internal: false };
  return null;
}
function linkProps(l: LinkInfo) {
  if (!l) return {};
  return l.internal ? { href: l.href } : { href: l.href, target: "_blank", rel: "noreferrer" };
}

/* ---------- device frame showing a screenshot or a branded splash ---------- */
export function Screen({ p, className = "", swap = false }: { p: Project; className?: string; swap?: boolean }) {
  const bg = swap ? p.bg : p.accent;
  const fg = swap ? p.fg : p.bg;
  const inner = p.image ? (
    <Image src={p.image} alt={`${p.name} screen`} fill unoptimized className="object-cover object-top" />
  ) : (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3" style={{ background: bg, color: fg }}>
      <span className="display text-center text-[clamp(1.6rem,3.4vw,3.2rem)] font-extrabold">{p.name}</span>
      <span className="h-1 w-10 rounded-full" style={{ background: fg, opacity: 0.3 }} />
    </div>
  );

  if (p.device === "phone" && p.image) {
    // Real screen, no fake bezel: the export itself, rounded like a phone display.
    return (
      <div className={`relative aspect-[9/19.5] overflow-hidden rounded-[26px] bg-white ring-1 ring-black/10 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.5)] ${className}`}>
        <Image src={p.image} alt={`${p.name} screen`} fill unoptimized className="object-cover object-top" />
      </div>
    );
  }

  if (p.device === "phone") {
    return (
      <div className={`relative aspect-[9/19] rounded-[2.2rem] bg-[#0b0b0b] p-[7px] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)] ${className}`}>
        <div className="relative h-full w-full overflow-hidden rounded-[1.8rem]">
          {inner}
          <span className="absolute left-1/2 top-2 h-5 w-16 -translate-x-1/2 rounded-full bg-[#0b0b0b]" />
        </div>
      </div>
    );
  }
  return (
    <div className={`overflow-hidden rounded-xl bg-white shadow-[0_40px_80px_-30px_rgb(0_0_0/0.55)] ring-1 ring-black/10 ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-black/5 bg-[#f3f3f3] px-3 py-2">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="mx-auto h-4 w-1/3 rounded bg-black/[0.06]" />
      </div>
      <div className="relative aspect-[16/10]">{inner}</div>
    </div>
  );
}

/* ---------- stacked poster card ---------- */
function Poster({
  p,
  i,
  total,
  progress,
  link,
}: {
  p: Project;
  i: number;
  total: number;
  progress: MotionValue<number>;
  link: LinkInfo;
}) {
  const start = i / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - i) * 0.045]);
  const Tag = link ? "a" : "div";

  return (
    <div className="sticky top-0 flex h-[100svh] items-center justify-center">
      <motion.div
        style={{ scale, background: p.bg, color: p.fg, top: `calc(${i * 14}px)` }}
        className="relative h-[84svh] w-full origin-top overflow-hidden rounded-[28px]"
      >
        <Tag
          {...linkProps(link)}
          data-cursor={link ? (link.internal ? "Open case study" : "Visit site") : p.name}
          className="grid h-full grid-rows-[auto_1fr_auto] gap-6 p-6 sm:p-10"
        >
          <div className="flex items-start justify-between font-mono text-xs uppercase tracking-wider opacity-70">
            <span>
              {p.kind} · {p.company}
            </span>
            <span>
              {String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
          </div>

          <div className="relative grid items-center gap-8 lg:grid-cols-12">
            <h3 className="display relative z-10 text-[clamp(3.2rem,9.5vw,10rem)] font-extrabold lg:col-span-7">
              {p.name}
            </h3>
            <div className={`flex justify-center lg:col-span-5 ${p.device === "phone" ? "" : "lg:-mr-24"}`}>
              <motion.div
                initial={{ y: 60, rotate: p.device === "phone" ? -6 : -3, opacity: 0 }}
                whileInView={{ y: 0, rotate: p.device === "phone" ? -4 : -2, opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className={p.device === "phone" ? "w-[38vw] sm:w-[min(15rem,26vw)]" : "w-[88%] sm:w-[min(36rem,48vw)]"}
              >
                <Screen p={p} />
              </motion.div>
            </div>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-md text-lg leading-snug sm:text-xl">{p.line}</p>
            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm opacity-75">
              {p.role.map((r) => (
                <li key={r}>{r}</li>
              ))}
              <li className="font-mono">{p.year}</li>
            </ul>
          </div>
        </Tag>
      </motion.div>
    </div>
  );
}

/* ---------- index list with cursor-following preview ---------- */
function Index({ more, offset, cases }: { more: Project[]; offset: number; cases: string[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 30 });
  const sy = useSpring(y, { stiffness: 300, damping: 30 });

  return (
    <div
      className="relative"
      onPointerMove={(e) => {
        x.set(e.clientX);
        y.set(e.clientY);
      }}
    >
      <ul className="border-t border-ink">
        {more.map((p, i) => {
          const link = linkFor(p, cases);
          const Tag = link ? "a" : "div";
          return (
            <li key={p.slug} className="border-b border-ink">
              <Tag
                {...linkProps(link)}
                onPointerEnter={() => setHover(i)}
                onPointerLeave={() => setHover(null)}
                data-cursor={link?.internal ? "Open case study" : p.kind}
                className="group relative grid grid-cols-12 items-center gap-4 overflow-hidden py-5 sm:py-7"
              >
                <span
                  className="absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
                  style={{ background: p.bg }}
                  aria-hidden
                />
                <span
                  className="relative col-span-2 font-mono text-sm transition-colors duration-300 sm:col-span-1 sm:pl-3"
                  style={{ color: hover === i ? p.fg : undefined }}
                >
                  {String(offset + i + 1).padStart(2, "0")}
                </span>
                <span
                  className="display relative col-span-10 text-[clamp(2.2rem,6vw,5.5rem)] font-bold transition-[color,transform] duration-500 group-hover:translate-x-3 sm:col-span-6"
                  style={{ color: hover === i ? p.fg : undefined }}
                >
                  {p.name}
                </span>
                <span
                  className="relative col-span-6 col-start-3 text-sm transition-colors duration-300 sm:col-span-3 sm:col-start-auto"
                  style={{ color: hover === i ? p.fg : undefined }}
                >
                  {p.kind}
                </span>
                <span
                  className="relative col-span-4 text-right font-mono text-sm transition-colors duration-300 sm:col-span-2 sm:pr-3"
                  style={{ color: hover === i ? p.fg : undefined }}
                >
                  {p.year}
                </span>
              </Tag>
            </li>
          );
        })}
      </ul>

      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-40 hidden md:block"
        style={{ x: sx, y: sy }}
      >
        <AnimatePresence>
          {hover !== null && (
            <motion.div
              key={more[hover].slug}
              initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: -4 }}
              exit={{ opacity: 0, scale: 0.7, rotate: 4 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className={`absolute ${more[hover].device === "phone" ? "-left-16 -top-72 w-36" : "-left-40 -top-56 w-80"}`}
            >
              <Screen p={more[hover]} swap />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

export function Work({
  cases = [],
  extra = [],
  cardImages = {},
  featuredOrder,
}: {
  /** Slugs that have a private case study page. */
  cases?: string[];
  /** Private, unlaunched project cards (local only). */
  extra?: Project[];
  /** Private card images (and their device frame) keyed by slug. */
  cardImages?: Record<string, { image: string; device?: Project["device"] }>;
  /** Local-only order for the top stacked cards; falls back to the public order. */
  featuredOrder?: string[];
}) {
  const withImage = (p: Project): Project => {
    const o = cardImages[p.slug];
    return o ? { ...p, image: o.image, device: o.device ?? p.device } : p;
  };
  const all = [...baseFeatured, ...baseMore, ...extra].map(withImage);
  const order = featuredOrder?.filter((s) => all.some((p) => p.slug === s)) ?? baseFeatured.map((p) => p.slug);
  const featured = order.map((s) => all.find((p) => p.slug === s) as Project);
  const more = all.filter((p) => !order.includes(p.slug));
  const stack = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stack, offset: ["start start", "end end"] });

  return (
    <section id="work" className="bg-paper pt-28 sm:pt-36">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 className="display text-[clamp(4rem,14vw,14rem)] font-extrabold lg:col-span-8">
            Work<span className="text-orange">.</span>
          </h2>
          <p className="max-w-sm pb-4 text-lg leading-snug text-ink-2 lg:col-span-4 lg:justify-self-end">
            {featured.length + more.length} products in two years. AI, SaaS, social, commerce and B2B. Here are a few I&apos;m proud of.
          </p>
        </div>

        <div ref={stack} className="relative mt-10">
          {featured.map((p, i) => (
            <Poster key={p.slug} p={p} i={i} total={featured.length} progress={scrollYProgress} link={linkFor(p, cases)} />
          ))}
        </div>

        <div className="pb-28 pt-24 sm:pb-36">
          <div className="mb-8 flex items-end justify-between">
            <h3 className="display text-4xl font-bold sm:text-6xl">More things I&apos;ve made</h3>
            <span className="hidden font-mono text-sm text-ink-3 sm:block">hover to peek</span>
          </div>
          <Index more={more} offset={featured.length} cases={cases} />
        </div>
      </div>
    </section>
  );
}
