"use client";

import { Instrument_Serif, Inter } from "next/font/google";
import { useEffect, useState, type CSSProperties } from "react";
import { AboutMe, CaseSections, HeroTop, SideNav, useReading } from "@/components/cases/shared/CaseParts";
import c from "@/components/cases/shared/CaseParts.module.css";
import type { ShopStory } from "@/lib/cases";
import s from "./ShopCase.module.css";

/**
 * Case study told as a shop's day. The shutter goes up on the page, and later the reader
 * slides a busy day from one version to the other.
 *
 * Layout only. The copy and images are company work and live in private/cases.json.
 */

// Only for the type samples and the sign: the fonts the page itself is set in.
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--sc-serif", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--sc-inter", display: "swap", preload: false });

function BusyDay({ x }: { x: ShopStory["slider"] }) {
  const [at, setAt] = useState(50);
  return (
    <div className={s.day} style={{ "--at": `${at}%` } as CSSProperties}>
      {/* eslint-disable @next/next/no-img-element */}
      <picture>
        <source media="(max-width: 767px)" srcSet={x.beforePhone.src} width={x.beforePhone.w} height={x.beforePhone.h} />
        <img src={x.before.src} width={x.before.w} height={x.before.h} alt={x.before.label} loading="lazy" draggable={false} />
      </picture>
      <picture className={s.after}>
        <source media="(max-width: 767px)" srcSet={x.afterPhone.src} width={x.afterPhone.w} height={x.afterPhone.h} />
        <img src={x.after.src} width={x.after.w} height={x.after.h} alt={x.after.label} loading="lazy" draggable={false} />
      </picture>
      {/* eslint-enable @next/next/no-img-element */}
      <input type="range" min={0} max={100} step={0.5} value={at} onChange={(e) => setAt(Number(e.target.value))} aria-label={x.label} />
      <i aria-hidden>
        <svg viewBox="0 0 20 20" width="22" height="22" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 10h14M6 7l-3 3 3 3M14 7l3 3-3 3" />
        </svg>
      </i>
    </div>
  );
}

export function ShopCase({ story, email, linkedin }: { story: ShopStory; email: string; linkedin: string }) {
  const [open, setOpen] = useState(false);
  const [ids] = useState(() => story.sections.map((x) => x.id));
  const { active, progress } = useReading(ids);
  useEffect(() => {
    const id = window.setTimeout(() => setOpen(true), 1100);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div className={`${c.root} ${s.root} ${serif.variable} ${inter.variable}`}>
      {/* ---------- hero: the shutter goes up ---------- */}
      <section className={`wrap ${c.hero} ${s.hero}`}>
        <HeroTop logo={story.logo} facts={story.facts} />
        <div className={c.grid}>
          <h1 className={c.h1}>{story.line}</h1>
        </div>
        <div className={s.front} data-open={open || undefined}>
          {/* eslint-disable @next/next/no-img-element */}
          <img src={story.screen.src} width={story.screen.w} height={story.screen.h} alt={story.screen.label} />
          <div className={s.shutter}>
            <img src={story.sign.src} width={story.sign.w} height={story.sign.h} alt="" />
          </div>
          {/* eslint-enable @next/next/no-img-element */}
          <button type="button" onClick={() => setOpen(!open)}>
            {open ? "Close the shutter" : "Open the shutter"}
          </button>
        </div>
      </section>

      <div className={`wrap ${c.grid}`}>
        <SideNav sections={story.sections} active={active}>
          <div className={s.door} aria-hidden>
            <span>Open</span>
            <i style={{ transform: `translateY(${-progress * 100}%)` }} />
          </div>
        </SideNav>
        <CaseSections sections={story.sections} />
      </div>

      {/* ---------- the one moment: slide the busy day ---------- */}
      <section className={c.moment}>
        <div className={`wrap ${c.grid}`}>
          <div className={c.momentHead}>
            <h2 className={c.title}>{story.slider.title}</h2>
            <p>{story.slider.body}</p>
          </div>
        </div>
        <div className="wrap">
          <BusyDay x={story.slider} />
        </div>
      </section>

      <AboutMe {...story.about} email={email} linkedin={linkedin} />
    </div>
  );
}
