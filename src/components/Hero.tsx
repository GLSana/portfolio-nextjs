"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { profile } from "@/data/content";
import { LocalTime } from "./LocalTime";
import { FileMenu, ShareButton } from "./FileMenu";

const ease = [0.22, 1, 0.36, 1] as const;

/* ---------- selection box with live W × H, like a selected Figma layer ---------- */
function Selection({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<[number, number] | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(([e]) =>
      setSize([Math.round(e.contentRect.width), Math.round(e.contentRect.height)])
    );
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);

  const handle = "absolute size-[9px] border-[1.5px] border-select bg-white";
  return (
    <div ref={ref} className="relative inline-block">
      {children}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -inset-x-3 -inset-y-2 border-[1.5px] border-select"
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.05, duration: 0.5, ease }}
      >
        <span className={`${handle} -left-[5px] -top-[5px]`} />
        <span className={`${handle} -right-[5px] -top-[5px]`} />
        <span className={`${handle} -bottom-[5px] -left-[5px]`} />
        <span className={`${handle} -bottom-[5px] -right-[5px]`} />
        {size && (
          <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 rounded-[4px] bg-select px-1.5 py-0.5 font-mono text-[11px] tabular-nums text-white">
            {size[0]} × {size[1]}
          </span>
        )}
      </motion.div>
    </div>
  );
}

/* ---------- draggable canvas objects ---------- */
function Draggable({
  children,
  bounds,
  className,
  rotate = 0,
  delay = 0,
}: {
  children: ReactNode;
  bounds: RefObject<HTMLElement | null>;
  className: string;
  rotate?: number;
  delay?: number;
}) {
  return (
    <motion.div
      drag
      dragConstraints={bounds}
      dragElastic={0.12}
      dragMomentum={false}
      whileDrag={{ scale: 1.06, rotate: 0, zIndex: 40 }}
      whileHover={{ scale: 1.02 }}
      initial={{ opacity: 0, scale: 0.6, rotate: rotate * 2 }}
      animate={{ opacity: 1, scale: 1, rotate }}
      transition={{ delay, type: "spring", stiffness: 260, damping: 18 }}
      data-cursor="Drag me"
      className={`absolute z-20 touch-none select-none ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* ---------- fake collaborators wandering around ---------- */
function Collaborator({
  name,
  color,
  path,
  says,
  className,
  duration = 14,
  delay = 0,
}: {
  name: string;
  color: string;
  path: { x: number[]; y: number[] };
  says: string;
  className: string;
  duration?: number;
  delay?: number;
}) {
  return (
    <motion.div
      aria-hidden
      className={`pointer-events-none absolute z-30 hidden lg:block ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, x: path.x, y: path.y }}
      transition={{
        opacity: { delay: delay + 1.4, duration: 0.4 },
        x: { delay: delay + 1.4, duration, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" },
        y: { delay: delay + 1.4, duration, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" },
      }}
    >
      <svg width="20" height="20" viewBox="0 0 22 22" className="drop-shadow-[0_1px_2px_rgb(0_0_0/0.25)]">
        <path d="M3 2 L19 10.5 L11.2 12.2 L7.6 19.5 Z" fill={color} stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      <div className="ml-4 -mt-1 flex flex-col items-start gap-1">
        <span className="rounded-[6px] rounded-tl-[2px] px-2 py-[3px] text-xs font-medium text-white" style={{ background: color }}>
          {name}
        </span>
        <motion.span
          className="max-w-56 rounded-xl rounded-tl-[3px] bg-white px-3 py-2 text-[13px] leading-snug text-ink shadow-[0_6px_20px_-6px_rgb(0_0_0/0.25)]"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: [0, 0, 1, 1, 0], scale: [0.8, 0.8, 1, 1, 0.9] }}
          transition={{ delay: delay + 2.4, duration: duration, times: [0, 0.15, 0.22, 0.75, 0.82], repeat: Infinity }}
          style={{ transformOrigin: "top left" }}
        >
          {says}
        </motion.span>
      </div>
    </motion.div>
  );
}

function Letters({ text, delay }: { text: string; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <span className="block overflow-hidden pb-[0.06em]" aria-hidden>
      {text.split("").map((c, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={reduce ? false : { y: "110%", rotate: 8 }}
          animate={{ y: 0, rotate: 0 }}
          transition={{ delay: delay + i * 0.035, duration: 0.9, ease }}
        >
          {c}
        </motion.span>
      ))}
    </span>
  );
}

export function Hero() {
  const canvas = useRef<HTMLElement>(null);

  return (
    <section id="top" ref={canvas} className="dot-grid relative flex min-h-[100svh] flex-col overflow-hidden">
      {/* file header bar */}
      <header className="relative z-40 flex h-12 items-center justify-between border-b border-black/10 bg-white px-3 text-[13px] sm:px-4">
        <div className="flex items-center gap-1.5">
          <a href="#top" aria-label="Back to top" className="grid size-7 place-items-center rounded-md bg-ink font-display text-sm font-bold text-white">
            a
          </a>
          <span className="text-ink-3">Drafts /</span>
          <FileMenu />
        </div>
        <div className="hidden items-center gap-1 text-ink-3 md:flex">
          <LocalTime timeZone={profile.timezone} /> in {profile.country}
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden -space-x-1.5 sm:flex" aria-hidden>
            <span className="relative size-7 overflow-hidden rounded-full ring-2 ring-white">
              <Image src="/akila-2026.jpg" alt="" fill sizes="28px" className="scale-150 object-cover object-[50%_55%]" />
            </span>
            <span className="grid size-7 place-items-center rounded-full bg-orange text-[11px] font-semibold text-white ring-2 ring-white">F</span>
            <span className="grid size-7 place-items-center rounded-full bg-[#14AE5C] text-[11px] font-semibold text-white ring-2 ring-white">D</span>
          </div>
          <span className="hidden sm:block">
            <ShareButton />
          </span>
          <a
            href={`mailto:${profile.email}`}
            data-cursor="Say hi"
            className="rounded-md bg-select px-3 py-1.5 text-[13px] font-medium text-white transition hover:brightness-110"
          >
            Hire me
          </a>
        </div>
      </header>

      <div className="wrap relative flex flex-1 flex-col justify-between pb-24 pt-14 sm:pt-20">
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-3 text-[13px] font-medium text-select"
          >
            Frame 1 — hello
          </motion.p>
          <Selection>
            <h1 className="display text-[21vw] font-extrabold sm:text-[clamp(4.2rem,15.5vw,15rem)]" aria-label={profile.name}>
              <Letters text={profile.first} delay={0.15} />
              <Letters text={profile.last} delay={0.35} />
            </h1>
          </Selection>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8, ease }}
          className="mt-16 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <p className="max-w-md text-xl leading-snug tracking-tight text-ink-2 sm:text-2xl">
            Product designer at {profile.company}. I turn messy business ideas into products people get on the{" "}
            <span className="relative whitespace-nowrap text-ink">
              first try
              <svg viewBox="0 0 120 12" className="absolute -bottom-2 left-0 w-full text-orange" aria-hidden>
                <motion.path
                  d="M2 8 C 30 2, 60 2, 118 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 1.9, duration: 0.7, ease }}
                />
              </svg>
            </span>
            .
          </p>
          {profile.available && (
            <p className="flex items-center gap-2 self-start rounded-full bg-white px-3.5 py-2 text-sm shadow-sm sm:self-auto">
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-[#14AE5C] opacity-60" />
                <span className="relative size-2 rounded-full bg-[#14AE5C]" />
              </span>
              Open to roles &amp; freelance
            </p>
          )}
        </motion.div>
      </div>

      {/* canvas objects */}
      <Draggable bounds={canvas} rotate={5} delay={0.9} className="right-[5%] top-[38%] md:right-[4%] md:top-[17%]">
        <figure className="w-32 bg-white sm:w-44 p-2.5 pb-3 shadow-[0_18px_40px_-12px_rgb(0_0_0/0.35)] lg:w-52">
          <div className="relative aspect-square overflow-hidden bg-[#eee]">
            <Image src="/akila-2026.jpg" alt={`Photo of ${profile.name}`} fill sizes="208px" className="object-cover" priority draggable={false} />
          </div>
          <figcaption className="mt-2 text-center font-hand text-2xl leading-none text-ink">hi, that&apos;s me</figcaption>
        </figure>
      </Draggable>

      <Draggable bounds={canvas} rotate={-4} delay={1.05} className="right-[20%] top-[54%] hidden lg:block">
        <div className="w-48 bg-sticky p-4 font-hand text-[1.6rem] leading-[1.05] text-ink shadow-[0_14px_30px_-12px_rgb(0_0_0/0.35)]">
          strategy + UX + code, one person
        </div>
      </Draggable>

      <Draggable bounds={canvas} rotate={0} delay={1.2} className="right-[6%] top-[62%] hidden md:block">
        <div className="flex items-center gap-2 rounded-md bg-white px-3 py-2 text-sm shadow-md ring-1 ring-[#9747FF]/40">
          <svg viewBox="0 0 12 12" className="size-3 text-[#9747FF]" aria-hidden>
            <path d="M6 0l6 6-6 6-6-6z" fill="currentColor" />
          </svg>
          <span className="text-[#9747FF]">Role</span>
          <span className="text-ink-3">/</span>
          <span className="font-medium">{profile.role}</span>
        </div>
      </Draggable>

      <Draggable bounds={canvas} rotate={-8} delay={1.3} className="left-[46%] top-[11%] hidden xl:block">
        <span className="block rounded-full bg-lime px-4 py-2 font-display text-lg font-bold tracking-tight shadow-md">
          made in {profile.country} ☀
        </span>
      </Draggable>

      {/* scribbled hint */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="pointer-events-none absolute right-[19%] top-[12%] hidden items-start gap-1 font-hand text-2xl text-ink-2 lg:flex"
      >
        psst, drag things
        <svg width="54" height="40" viewBox="0 0 54 40" className="mt-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M2 4 C 22 2, 42 10, 48 32" />
          <path d="M40 27 L48 33 L51 23" />
        </svg>
      </motion.div>

      <Collaborator
        name="Founder"
        color="#FF5C35"
        says="can we ship the MVP by friday? 👀"
        className="left-[34%] top-[16%]"
        path={{ x: [0, 120, 60, 180], y: [0, 40, 110, 70] }}
        duration={13}
      />
      <Collaborator
        name="Developer"
        color="#14AE5C"
        says="is this in the design system?"
        className="left-[56%] top-[66%]"
        path={{ x: [0, -120, -60, 40], y: [0, -40, 30, -10] }}
        duration={16}
        delay={3}
      />
    </section>
  );
}
