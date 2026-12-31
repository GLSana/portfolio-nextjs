"use client";

import { useEffect, useState } from "react";
import { AboutMe, CaseSections, HeroTop, SideNav, useReading } from "@/components/cases/shared/CaseParts";
import c from "@/components/cases/shared/CaseParts.module.css";
import type { WheelsStory } from "@/lib/cases";
import s from "./WheelsCase.module.css";

/**
 * Case study with one car. It drives in on the first screen. Later the reader picks what to list,
 * and the same car stands whole, comes apart, or goes up on a lift.
 *
 * Layout only. The copy and images are company work and live in private/cases.json.
 */

const STATES = ["whole", "apart", "lift"] as const;

function Wheel({ x, part }: { x: number; part: string }) {
  return (
    <g data-part={part}>
      <g transform={`translate(${x} 312)`}>
        <g data-spin>
          <circle r="74" fill="var(--ink)" />
          <circle r="47" fill="#fff" />
          {[0, 72, 144, 216, 288].map((a) => (
            <path key={a} d="M-8 -14 L-5.5 -46 H5.5 L8 -14 Z" fill="var(--ink)" transform={`rotate(${a})`} />
          ))}
          <circle r="15" fill="var(--ink)" />
          <circle r="5.5" fill="#fff" />
        </g>
      </g>
    </g>
  );
}

/** One generic car, in eight parts. Flat colour and an even outline. */
function Car({ state = "whole", className }: { state?: (typeof STATES)[number]; className?: string }) {
  return (
    <svg viewBox="60 40 1080 350" className={`${s.car} ${className ?? ""}`} data-state={state} aria-hidden>
      <g data-lift>
        <rect x="560" y="392" width="80" height="420" fill="#fff" />
        <rect x="180" y="386" width="840" height="24" rx="6" fill="#fff" />
      </g>
      <g data-car>
        <g data-part="base">
          <path d="M376 316 H824 V338 H376 Z" fill="var(--ink)" />
        </g>
        <g data-part="roof">
          <path d="M160 190 L224 88 Q238 66 266 66 H602 Q628 66 650 80 L800 190 Z" fill="var(--accent)" />
          <path d="M208 174 L250 104 Q255 96 265 96 H384 V174 Z M402 96 H578 V174 H402 Z M596 96 H602 Q618 96 632 106 L726 174 H596 Z" fill="#fff" />
        </g>
        <g data-part="rear">
          <path d="M96 300 V222 Q96 186 132 186 H394 V318 H384 A95 95 0 0 0 196 318 H114 Q96 318 96 300 Z" fill="var(--accent)" />
          <path d="M96 214 H126 V252 H96 Z" fill="var(--ink)" />
        </g>
        <g data-part="door1">
          <path d="M394 186 H587 V318 H394 Z" fill="var(--accent)" />
          <path d="M536 212 H570" />
        </g>
        <g data-part="door2">
          <path d="M587 186 H796 V318 H587 Z" fill="var(--accent)" />
          <path d="M612 212 H646" />
        </g>
        <g data-part="front">
          <path d="M796 186 H900 Q1040 190 1090 214 Q1110 224 1110 258 V300 Q1110 318 1092 318 H1004 A95 95 0 0 0 816 318 H796 Z" fill="var(--accent)" />
          <path d="M1042 216 L1106 236 V258 L1052 246 Z" fill="#fff" />
        </g>
        <Wheel x={290} part="wheel1" />
        <Wheel x={910} part="wheel2" />
      </g>
    </svg>
  );
}

export function WheelsCase({ story, email, linkedin }: { story: WheelsStory; email: string; linkedin: string }) {
  const [ids] = useState(() => story.sections.map((x) => x.id));
  const { active, progress } = useReading(ids);
  const [here, setHere] = useState(false);
  const [pick, setPick] = useState(0);
  useEffect(() => {
    const id = window.setTimeout(() => setHere(true), 150);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div className={`${c.root} ${s.root}`}>
      {/* ---------- hero: the car drives in ---------- */}
      <section className={s.stage}>
        <div className={`wrap ${c.hero} ${s.hero}`}>
          <HeroTop logo={story.logo} facts={story.facts} />
          <div className={c.grid}>
            <h1 className={c.h1}>{story.line}</h1>
          </div>
          <div className={s.drive} data-here={here || undefined}>
            <Car />
          </div>
        </div>
        <div className={s.road} />
      </section>

      <div className={`wrap ${c.grid}`}>
        <SideNav sections={story.sections} active={active}>
          <div className={s.trip}>
            <div style={{ transform: `translateX(${progress * 100}%)` }}>
              <Car />
            </div>
          </div>
        </SideNav>
        <CaseSections sections={story.sections} />
      </div>

      {/* ---------- the one moment: one car, three kinds of listing ---------- */}
      <section className={`${c.moment} ${s.moment}`}>
        <div className={`wrap ${c.grid}`}>
          <div className={c.momentHead}>
            <h2 className={c.title}>{story.pick.title}</h2>
            <p>{story.pick.body}</p>
          </div>
          <div className={s.picks}>
            {story.pick.items.map((x, i) => (
              <button key={x.name} type="button" aria-pressed={i === pick} onClick={() => setPick(i)}>
                <b>{x.name}</b>
                {x.text}
              </button>
            ))}
          </div>
        </div>
        <div className="wrap">
          <div className={s.garage}>
            <Car state={STATES[pick]} />
          </div>
        </div>
      </section>

      <AboutMe {...story.about} email={email} linkedin={linkedin} />
    </div>
  );
}
