"use client";

import { Inter } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import { AboutMe, CaseSections, HeroTop, SideNav, useReading } from "@/components/cases/shared/CaseParts";
import c from "@/components/cases/shared/CaseParts.module.css";
import type { MeetStory } from "@/lib/cases";
import s from "./MeetCase.module.css";

/**
 * Case study told with the line from the logo: a fan, the platform and a dream person on one line.
 * They start far apart, and the reader brings them together in eight steps.
 *
 * Layout only. The copy and images are company work and live in private/cases.json.
 */

// Only for the type samples: the font the product is set in.
const inter = Inter({ subsets: ["latin"], variable: "--mc-inter", display: "swap", preload: false });

/** Eases a number towards its target, or jumps when the reader prefers less motion. */
function useEased(target: number, ms: number) {
  const [value, setValue] = useState(target);
  const now = useRef(target);
  useEffect(() => {
    const from = now.current;
    if (from === target) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let raf = requestAnimationFrame(function tick(t) {
      const k = still ? 1 : Math.min(1, Math.max(0, (t - start) / ms));
      const e = k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2;
      now.current = from + (target - from) * e;
      setValue(now.current);
      if (k < 1) raf = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return value;
}

/** The line. `apart` is 1 when the three stand far from each other and 0 when they form the logo. */
function Line({ apart, up = 3, names, quiet, dark, small }: { apart: number; up?: number; names?: string[]; quiet?: boolean; dark?: boolean; small?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(small ? 128 : 0);
  const [tallest, setTallest] = useState(46);
  useEffect(() => {
    const el = box.current;
    if (!el || small) return;
    const ro = new ResizeObserver(([e]) => {
      setW(e.contentRect.width);
      // Short windows get smaller people, so the names stay on the first screen.
      setTallest(window.innerHeight * 0.0345);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [small]);
  const lift = useEased(up, 450);

  // r is the radius of every bend. All sizes come from it, in the proportions of the logo.
  const r = small ? 5.5 : Math.max(17, Math.min(46, w * 0.034, Math.max(24, tallest)));
  const line = r * 1.25;
  const tall = [0, 1, 2].map((i) => {
    const base = [4.4, 6.4, 5.2][i] * r;
    const own = Math.max(0, 1 - Math.abs(lift - i)) * 1.3 * r;
    return base + (lift > 2 ? own * (3 - lift) : own);
  });
  const head = r * 0.86;
  const top = 6.4 * r + 1.3 * r + line / 2 + head * 2 + r * 0.45;
  const h = top + line / 2 + (names ? 52 : 4);
  const y = top;
  const free = Math.max(0, w - (small ? 12 : 0) - 12 * r);
  // Keep room at both sides for the names.
  const side = names ? Math.max(0, 62 - 2 * r) : 0;
  const gap = (small ? free / 2 : Math.min((free / 2) * 0.86, free / 2 - side)) * apart;
  const start = (w - (12 * r + gap * 2)) / 2;
  const at = [0, 1, 2].map((i) => start + i * (4 * r + gap));
  const arch = (i: number) =>
    `a${r} ${r} 0 0 0 ${r} ${-r} V${y - tall[i]} a${r} ${r} 0 0 1 ${2 * r} 0 V${y - r} a${r} ${r} 0 0 0 ${r} ${r}`;
  const paths = [`M${-w * 2} ${y} H${at[0]} ${arch(0)} h${gap / 2}`, `M${at[1] - gap / 2} ${y} H${at[1]} ${arch(1)} h${gap / 2}`, `M${at[2] - gap / 2} ${y} H${at[2]} ${arch(2)} H${w * 3}`];
  if (small) {
    paths[0] = `M0 ${y} H${at[0]} ${arch(0)} h${gap / 2}`;
    paths[2] = `M${at[2] - gap / 2} ${y} H${at[2]} ${arch(2)} H${w}`;
  }

  return (
    <div ref={box} className={small ? s.small : s.line} data-dark={dark || undefined}>
      {w > 0 && (
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden>
          {[0, 2, 1].map((i) => (
            <g key={i} data-mid={i === 1 || undefined}>
              <path d={paths[i]} strokeWidth={line} />
              <circle cx={at[i] + 2 * r} cy={y - tall[i] - r - line / 2 - head - r * 0.4} r={head} />
              {names && !quiet && (
                <text x={at[i] + 2 * r} y={h - 8}>
                  {names[i]}
                </text>
              )}
            </g>
          ))}
        </svg>
      )}
    </div>
  );
}

function Steps({ x, names }: { x: MeetStory["steps"]; names: string[] }) {
  const [at, setAt] = useState(0);
  const last = x.items.length - 1;
  const apart = useEased(1 - at / last, 700);
  return (
    <>
      <Line apart={apart} up={x.items[at].who} names={names} quiet={at === last} dark />
      <div className={`wrap ${c.grid}`}>
        <div className={s.now}>
          <p aria-live="polite">{x.items[at].text}</p>
          <button type="button" onClick={() => setAt(at === last ? 0 : at + 1)}>
            {at === last ? "Start again" : "Next step"}
          </button>
        </div>
        <ol className={s.steps}>
          {x.items.map((item, i) => (
            <li key={item.text}>
              <button type="button" onClick={() => setAt(i)} data-on={i <= at || undefined} aria-current={i === at ? "step" : undefined} aria-label={`Step ${i + 1}: ${item.text}`}>
                {i + 1}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}

export function MeetCase({ story, email, linkedin }: { story: MeetStory; email: string; linkedin: string }) {
  const [ids] = useState(() => story.sections.map((x) => x.id));
  const { active, progress } = useReading(ids);
  const [open, setOpen] = useState(0);
  const apart = useEased(open, 1500);
  useEffect(() => {
    const id = window.setTimeout(() => setOpen(1), 700);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div className={`${c.root} ${s.root} ${inter.variable}`}>
      {/* ---------- hero: the logo opens up into three people on one line ---------- */}
      <section className={s.stage}>
        <div className={`wrap ${c.hero} ${s.hero}`}>
          <HeroTop logo={story.logo} facts={story.facts} />
          <div className={c.grid}>
            <h1 className={c.h1}>{story.line}</h1>
          </div>
          <Line apart={apart} names={story.people} />
        </div>
      </section>

      <div className={`wrap ${c.grid}`}>
        <SideNav sections={story.sections} active={active}>
          <Line apart={1 - progress} small />
        </SideNav>
        <CaseSections sections={story.sections} />
      </div>

      {/* ---------- the one moment: bring them together ---------- */}
      <section className={`${c.moment} ${s.moment}`}>
        <div className={`wrap ${c.grid}`}>
          <div className={c.momentHead}>
            <h2 className={c.title}>{story.steps.title}</h2>
            <p>{story.steps.body}</p>
          </div>
        </div>
        <Steps x={story.steps} names={story.people} />
      </section>

      <AboutMe {...story.about} email={email} linkedin={linkedin} />
    </div>
  );
}
