"use client";

import { Lato, Open_Sans } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import { AboutMe, CaseSections, HeroTop, SideNav, useReading } from "@/components/cases/shared/CaseParts";
import c from "@/components/cases/shared/CaseParts.module.css";
import type { SunStory } from "@/lib/cases";
import { mark } from "./mark";
import s from "./SunCase.module.css";

/**
 * Case study told as a sunrise over the sea, which is also the logo. The sun comes up on the first
 * screen, and later the reader raises it again to build the mark piece by piece.
 */

// Only for the type samples: the fonts the homepage is set in.
const open = Open_Sans({ subsets: ["latin"], variable: "--uc-open", display: "swap", preload: false });
const lato = Lato({ subsets: ["latin"], weight: "400", variable: "--uc-lato", display: "swap", preload: false });

const part = (v: number, from: number, to: number) => Math.min(1, Math.max(0, (v - from) / (to - from)));

/** The real mark. `day` goes from 0 (only the sea) to 1 (the finished logo). */
function Mark({ day }: { day: number }) {
  const sun = part(day, 0.05, 0.45);
  const ring = part(day, 0.42, 0.75);
  const bird = part(day, 0.72, 1);
  return (
    <svg viewBox="146 48 108 106" className={s.mark} role="img" aria-label="Oceanus Tours logo">
      <defs>
        <clipPath id="oc-sky">
          <path d="M140 40H260V130L215.6 121.3C208 118 203 115 195.7 112C190 109.5 185 107.7 181.2 107.5L140 107.5Z" />
        </clipPath>
        <mask id="oc-ring" maskUnits="userSpaceOnUse" x="140" y="40" width="120" height="120">
          <circle cx="199.8" cy="101.5" r="46" fill="none" stroke="#fff" strokeWidth="8" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - ring * 0.62} transform="rotate(166 199.8 101.5)" />
        </mask>
      </defs>
      <g clipPath="url(#oc-sky)">
        <path d={mark.sun} fill="var(--accent)" transform={`translate(0 ${(1 - sun) * 33})`} />
      </g>
      <g mask="url(#oc-ring)">
        <path d={mark.ring} fill="var(--accent)" />
      </g>
      <path d={mark.waves} fill="#fff" />
      <path d={mark.bird} fill="#fff" opacity={bird > 0 ? 1 : 0} transform={`translate(${(1 - bird) * -34} ${(1 - bird) * 14})`} />
    </svg>
  );
}

function Rise({ x }: { x: SunStory["rise"] }) {
  const [day, setDay] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const touched = useRef(false);

  // The first time it is on screen, the sun comes up by itself.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const start = performance.now();
        raf = requestAnimationFrame(function tick(t) {
          if (touched.current) return;
          const k = still ? 1 : Math.min(1, Math.max(0, (t - start) / 4200));
          setDay(k);
          if (k < 1) raf = requestAnimationFrame(tick);
        });
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const step = day < 0.08 ? 0 : day < 0.45 ? 1 : day < 0.75 ? 2 : 3;
  return (
    <div className={`wrap ${c.grid} ${s.rise}`}>
      <div ref={box} className={s.sky}>
        <Mark day={day} />
      </div>
      <div className={s.tell}>
        <p className={s.what}>
          <b>{x.steps[step][0]}</b>
          {x.steps[step][1]}
        </p>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(day * 100)}
          aria-label={x.label}
          onChange={(e) => {
            touched.current = true;
            setDay(Number(e.target.value) / 100);
          }}
        />
        <p className={s.hint}>{x.label}</p>
      </div>
    </div>
  );
}

export function SunCase({ story, email, linkedin }: { story: SunStory; email: string; linkedin: string }) {
  const [ids] = useState(() => story.sections.map((x) => x.id));
  const { active, progress } = useReading(ids);
  return (
    <div className={`${c.root} ${s.root} ${open.variable} ${lato.variable}`}>
      {/* ---------- hero: sunrise ---------- */}
      <section className={s.stage}>
        <div className={`wrap ${c.hero} ${s.hero}`}>
          <HeroTop logo={story.logo} facts={story.facts} />
          <div className={c.grid}>
            <h1 className={c.h1}>{story.line}</h1>
          </div>
        </div>
        <svg viewBox="0 0 1440 500" preserveAspectRatio="xMaxYMax slice" className={s.sea} aria-hidden>
          <circle cx="1160" cy="244" r="188" fill="var(--accent)" className={s.sun} />
          <path d="M-600 330 C-420 330 -330 170 -40 170 C330 170 560 350 930 350 C1180 350 1330 250 1480 170 C1640 90 1800 170 2040 170 V500 H-600 Z" fill="var(--sea)" />
          <path d="M-600 408 C-420 408 -330 248 -40 248 C330 248 560 428 930 428 C1180 428 1330 328 1480 248 C1640 168 1800 248 2040 248" fill="none" stroke="var(--paper)" strokeWidth="22" />
          <path d={mark.bird} fill="var(--sea)" transform="translate(-138 -222) scale(4.6)" className={s.bird} />
        </svg>
      </section>

      <div className={`wrap ${c.grid}`}>
        <SideNav sections={story.sections} active={active}>
          <svg viewBox="0 0 128 72" width="128" height="72" aria-hidden>
            <circle cx="64" cy={92 - progress * 58} r="26" fill="var(--accent)" />
            <path d="M0 46 C22 38 40 38 64 48 S108 58 128 46 V72 H0 Z" fill="var(--sea)" />
          </svg>
        </SideNav>
        <CaseSections sections={story.sections} />
      </div>

      {/* ---------- the one moment: the logo is a sunrise ---------- */}
      <section className={c.moment}>
        <div className={`wrap ${c.grid}`}>
          <div className={c.momentHead}>
            <h2 className={c.title}>{story.rise.title}</h2>
            <p>{story.rise.body}</p>
          </div>
        </div>
        <Rise x={story.rise} />
      </section>

      <AboutMe {...story.about} email={email} linkedin={linkedin} />
    </div>
  );
}
