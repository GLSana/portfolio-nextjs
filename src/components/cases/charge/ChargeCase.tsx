"use client";

import { Onest } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import { AboutMe, CaseSections, HeroTop, SideNav, useReading } from "@/components/cases/shared/CaseParts";
import c from "@/components/cases/shared/CaseParts.module.css";
import type { ChargeStory } from "@/lib/cases";
import s from "./ChargeCase.module.css";

/**
 * Case study told by a charging cable. It runs across the first screen and plugs into the phone,
 * and the app connects. Later, four phones park in four charging bays.
 *
 * Layout only. The copy and images are company work and live in private/cases.json.
 */

// Only for the type samples: the font the app is set in.
const onest = Onest({ subsets: ["latin"], variable: "--cc-onest", display: "swap", preload: false });

/** Draws the cable from the left edge of the page, around one loop, up into the phone. */
function useCable() {
  const hero = useRef<HTMLElement>(null);
  const plug = useRef<HTMLDivElement>(null);
  const [cable, setCable] = useState<{ w: number; h: number; d: string } | null>(null);

  useEffect(() => {
    const box = hero.current;
    const end = plug.current;
    if (!box || !end) return;
    const draw = () => {
      const b = box.getBoundingClientRect();
      const p = end.getBoundingClientRect();
      const x = p.left - b.left + p.width / 2;
      const y = p.bottom - b.top - 2;
      const low = b.height - Math.min(44, (b.height - y) * 0.42);
      const bend = Math.min(low - y, 90);
      // One loop in the space on the left, where there is room for it.
      const wide = b.width > 1023;
      const r = wide ? Math.min(b.width * 0.075, 120) : 0;
      const at = b.width * 0.135;
      const loop = r ? `L${at} ${low} a${r} ${r} 0 0 0 0 ${-2 * r} a${r} ${r} 0 0 0 0 ${2 * r}` : "";
      setCable({
        w: b.width,
        h: b.height,
        d: `M-40 ${low} ${loop} L${x - bend} ${low} Q${x} ${low} ${x} ${y}`,
      });
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(box);
    return () => ro.disconnect();
  }, []);
  return { hero, plug, cable };
}

/** The battery from the app's home screen. One bar for each part of the story. */
function Battery({ level, bars }: { level: number; bars: number }) {
  return (
    <div className={s.battery} role="img" aria-label={`${Math.round(level * 100)}% of the story read`}>
      {Array.from({ length: bars }, (_, i) => (
        <i key={i} data-on={level * bars > i + 0.02 || undefined} />
      ))}
      <b />
    </div>
  );
}

export function ChargeCase({ story, email, linkedin }: { story: ChargeStory; email: string; linkedin: string }) {
  const { hero, plug, cable } = useCable();
  const [ids] = useState(() => story.sections.map((x) => x.id));
  const { active, progress } = useReading(ids);

  const bays = useRef<HTMLDivElement>(null);
  const [parked, setParked] = useState(false);
  useEffect(() => {
    const el = bays.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setParked(true), io.disconnect()), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`${c.root} ${s.root} ${onest.variable}`}>
      {/* ---------- hero: the cable plugs in ---------- */}
      <section ref={hero} className={s.stage}>
        <div className={`wrap ${c.hero} ${s.hero}`}>
          <HeroTop logo={story.logo} facts={story.facts} />
          <div className={`${c.grid} ${s.heroMid}`}>
            <h1 className={c.h1}>
              {story.line.split(". ").map((x, i, all) => (
                <span key={x}>{i < all.length - 1 ? `${x}.` : x}</span>
              ))}
            </h1>
            <div className={s.phone}>
              <div className={s.screen}>
                {/* eslint-disable @next/next/no-img-element */}
                <img src={story.before.src} width={story.before.w} height={story.before.h} alt={story.before.label} />
                <img src={story.after.src} width={story.after.w} height={story.after.h} alt={story.after.label} className={cable ? s.live : s.off} />
                {/* eslint-enable @next/next/no-img-element */}
              </div>
              <div ref={plug} className={s.plug} data-in={!!cable || undefined}>
                <i />
                <b />
              </div>
            </div>
          </div>
        </div>
        {cable && (
          <svg className={s.cable} viewBox={`0 0 ${cable.w} ${cable.h}`} width={cable.w} height={cable.h} aria-hidden>
            <path d={cable.d} pathLength={1} />
          </svg>
        )}
      </section>

      <div className={`wrap ${c.grid}`}>
        <SideNav sections={story.sections} active={active}>
          <Battery level={progress} bars={6} />
        </SideNav>
        <CaseSections sections={story.sections} />
      </div>

      {/* ---------- the one moment: four phones park in four bays ---------- */}
      <section className={c.moment}>
        <div className={`wrap ${c.grid}`}>
          <div className={c.momentHead}>
            <h2 className={c.title}>{story.bays.title}</h2>
            <p>{story.bays.body}</p>
          </div>
        </div>
        <div className="wrap">
          <div ref={bays} className={s.bays} data-parked={parked || undefined}>
            {story.bays.items.map((x) => (
              <figure key={x.name}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={x.shot.src} width={x.shot.w} height={x.shot.h} alt={x.shot.label} loading="lazy" decoding="async" />
                <figcaption>
                  <b>{x.name}</b>
                  {x.text}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <AboutMe {...story.about} email={email} linkedin={linkedin} />
    </div>
  );
}
