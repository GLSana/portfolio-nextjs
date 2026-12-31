"use client";

import { Stick_No_Bills } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import { AboutMe, CaseSections, HeroTop, SideNav, useReading } from "@/components/cases/shared/CaseParts";
import c from "@/components/cases/shared/CaseParts.module.css";
import type { PassStory } from "@/lib/cases";
import s from "./PassCase.module.css";

/**
 * Case study told through a name. Two Sinhala words join into one on the first screen, and later
 * a profile hangs from the top of the page like a site pass.
 *
 * Layout only. The copy and images are client work and live in private/cases.json.
 */

// Only for the name: the lettering used in this project's own presentation.
const stick = Stick_No_Bills({ subsets: ["latin", "sinhala"], weight: "700", variable: "--pc-stick", display: "swap" });

/** A small wall beside the story. One brick is laid for each part you read. */
const BRICKS = [0, 1, 2, 3].flatMap((row) => (row % 2 ? [[0, 18], [20, 38], [60, 38], [100, 28]] : [[0, 38], [40, 38], [80, 48]]).map(([x, w]) => ({ x, w, y: 54 - row * 18 })));

export function PassCase({ story, email, linkedin }: { story: PassStory; email: string; linkedin: string }) {
  const [ids] = useState(() => story.sections.map((x) => x.id));
  const { active, progress } = useReading(ids);
  const [joined, setJoined] = useState(false);
  const [swing, setSwing] = useState(0);
  const pass = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = window.setTimeout(() => setJoined(true), 900);
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSwing(1), io.disconnect()), { threshold: 0.3 });
    if (pass.current) io.observe(pass.current);
    return () => {
      window.clearTimeout(id);
      io.disconnect();
    };
  }, []);

  return (
    <div className={`${c.root} ${s.root} ${stick.variable}`}>
      {/* ---------- hero: two words become one name ---------- */}
      <section className={`wrap ${c.hero} ${s.hero}`}>
        <HeroTop logo={story.logo} facts={story.facts} />
        <div className={c.grid}>
          <h1 className={c.h1}>{story.line}</h1>
        </div>
        <div className={s.words} data-joined={joined || undefined}>
          {story.words.map((w) => (
            <div key={w.text}>
              <b lang="si">{w.text}</b>
              <p>
                <strong>{w.sound}</strong> {w.meaning}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className={`wrap ${c.grid}`}>
        <SideNav sections={story.sections} active={active}>
          <svg viewBox="0 0 128 70" width="128" height="70" aria-hidden>
            {BRICKS.map((b, i) => (
              <rect key={i} x={b.x} y={b.y} width={b.w} height="16" fill={progress * BRICKS.length > i + 0.05 ? "var(--accent)" : "#e7e5e4"} />
            ))}
          </svg>
        </SideNav>
        <CaseSections sections={story.sections} />
      </div>

      {/* ---------- the one moment: the profile is a site pass ---------- */}
      <section className={`${c.moment} ${s.moment}`}>
        <div className={`wrap ${c.grid}`}>
          <div className={s.text}>
            <h2 className={c.title}>{story.pass.title}</h2>
            <p className={s.body}>{story.pass.body}</p>
            <dl className={s.points}>
              {story.pass.points.map(([a, b]) => (
                <div key={a}>
                  <dt>{a}</dt>
                  <dd>{b}</dd>
                </div>
              ))}
            </dl>
            <button type="button" onClick={() => setSwing(swing + 1)} className={s.again}>
              {story.pass.swing}
            </button>
          </div>
          <div ref={pass} className={s.hang}>
            <div key={swing} className={s.pass} data-swing={swing > 0 || undefined}>
              <i className={s.strap} />
              <i className={s.clip} />
              <div className={s.card}>
                <i />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={story.pass.shot.src} width={story.pass.shot.w} height={story.pass.shot.h} alt={story.pass.shot.label} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <AboutMe {...story.about} email={email} linkedin={linkedin} />
    </div>
  );
}
