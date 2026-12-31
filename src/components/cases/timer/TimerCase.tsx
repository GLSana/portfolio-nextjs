"use client";

import { DM_Mono, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import { AboutMe, CaseSections, HeroTop } from "@/components/cases/shared/CaseParts";
import c from "@/components/cases/shared/CaseParts.module.css";
import type { TimerStory } from "@/lib/cases";
import s from "./TimerCase.module.css";

/**
 * Case study told by a real timer. It starts when the reader arrives, tracks each section
 * as one entry, and hands them their own timesheet at the end. Nothing is stored or sent.
 *
 * This file is layout only. The copy, images and mascot are company work, so they live in
 * private/cases.json (sealed for the live site), never here: the repo is public.
 */

const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--tc-mono", display: "swap" });
// Only for the type samples: the fonts the project itself is set in.
const sampleSans = Instrument_Sans({ subsets: ["latin"], variable: "--tc-instrument", display: "swap", preload: false });
const sampleMono = JetBrains_Mono({ subsets: ["latin"], variable: "--tc-jetbrains", display: "swap", preload: false });

const SHEET = "sheet";

function clock(ms: number) {
  const t = Math.floor(ms / 1000);
  const h = Math.floor(t / 3600);
  const m = String(Math.floor((t % 3600) / 60)).padStart(2, "0");
  const sec = String(t % 60).padStart(2, "0");
  return h ? `${h}:${m}:${sec}` : `${m}:${sec}`;
}

/** Whole seconds per section that always add up to the total shown above them. */
function wholeSeconds(ids: string[], spent: Record<string, number>, total: number) {
  const out: Record<string, number> = {};
  for (const id of ids) out[id] = Math.floor((spent[id] ?? 0) / 1000);
  let left = Math.floor(total / 1000) - Object.values(out).reduce((a, b) => a + b, 0);
  const byRest = [...ids].sort((a, b) => ((spent[b] ?? 0) % 1000) - ((spent[a] ?? 0) % 1000));
  for (const id of byRest) {
    if (left <= 0) break;
    out[id] += 1;
    left -= 1;
  }
  return out;
}

function PauseIcon({ running }: { running: boolean }) {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" fill="currentColor" aria-hidden>
      {running ? <path d="M5 3h3.6v14H5zM11.4 3H15v14h-3.6z" /> : <path d="M5.5 3v14L17 10z" />}
    </svg>
  );
}

/** The mascot. `beat` changes make it play its one-shot animation. */
function Mascot({ svg, beat, className = "" }: { svg: string; beat: number; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const play = () => {
    const el = box.current?.querySelector("svg");
    if (!el || el.classList.contains("is-playing")) return;
    el.classList.add("is-playing");
    window.setTimeout(() => el.classList.remove("is-playing"), 1320);
  };
  useEffect(() => {
    if (beat > 0) play();
  }, [beat]);
  return <div ref={box} className={className} onPointerEnter={play} dangerouslySetInnerHTML={{ __html: svg }} />;
}

function useReadingTimer(ids: string[]) {
  const spent = useRef<Record<string, number>>({});
  const [, tick] = useState(0);
  const [active, setActive] = useState(ids[0]);
  const [paused, setPaused] = useState(false);
  const [seen, setSeen] = useState<string[]>([ids[0]]);
  const pausedRef = useRef(false);
  pausedRef.current = paused;

  useEffect(() => {
    let last = performance.now();
    let shown = -1;
    const step = () => {
      const now = performance.now();
      const dt = now - last;
      last = now;
      // The section crossing the middle of the screen is the one being read.
      const line = window.innerHeight * 0.5;
      let cur = ids[0];
      for (const id of [...ids, SHEET]) {
        const el = document.getElementById(`t-${id}`);
        if (el && el.getBoundingClientRect().top <= line) cur = id;
      }
      setActive(cur);
      if (cur !== SHEET) setSeen((v) => (v.includes(cur) ? v : [...v, cur]));
      // Like a good timer, it stops when you look away.
      if (cur !== SHEET && !pausedRef.current && !document.hidden && dt < 2000) {
        spent.current[cur] = (spent.current[cur] ?? 0) + dt;
      }
      const total = Math.floor(Object.values(spent.current).reduce((a, b) => a + b, 0) / 1000);
      if (total !== shown) {
        shown = total;
        tick((n) => n + 1);
      }
    };
    const iv = window.setInterval(step, 200);
    return () => window.clearInterval(iv);
  }, [ids]);

  const total = Object.values(spent.current).reduce((a, b) => a + b, 0);
  return { spent: spent.current, total, active, seen, paused, setPaused };
}

export function TimerCase({ story, email, linkedin }: { story: TimerStory; email: string; linkedin: string }) {
  const [ids] = useState(() => ["hero", ...story.sections.map((x) => x.id)]);
  const names: Record<string, string> = { hero: story.heroEntry };
  for (const x of story.sections) names[x.id] = x.title;
  const t = useReadingTimer(ids);
  const stopped = t.active === SHEET;
  const running = !t.paused && !stopped;

  const [beat, setBeat] = useState(0);
  const [stopBeat, setStopBeat] = useState(0);
  useEffect(() => {
    const id = window.setTimeout(() => setBeat(1), 700);
    return () => window.clearTimeout(id);
  }, []);
  useEffect(() => {
    if (stopped) setStopBeat((n) => n + 1);
  }, [stopped]);

  const longest = Math.max(1, ...ids.map((id) => t.spent[id] ?? 0));
  const rows = wholeSeconds(ids, t.spent, t.total);
  const mineLongest = Math.max(...story.mine.rows.map((r) => r.minutes));
  const toggle = () => t.setPaused(!t.paused);
  const digits = clock(t.total);

  return (
    <div className={`${c.root} ${s.root} ${mono.variable} ${sampleSans.variable} ${sampleMono.variable}`}>
      {/* ---------- hero: the reader's own timer, very large ---------- */}
      <section id="t-hero" className={`wrap ${c.hero} ${s.hero}`}>
        <HeroTop logo={story.logo} facts={story.facts} />
        <div className={`${c.grid} ${s.heroMid}`}>
          <h1 className={`${c.h1} ${s.h1}`}>{story.line}</h1>
          <Mascot svg={story.mascot} beat={beat} className={s.heroMascot} />
        </div>
        <div className={s.digits} data-long={digits.length > 5 || undefined} role="timer" aria-label="Time you have spent on this page">
          {digits.split("").map((d, i) => (
            <span key={i}>{d}</span>
          ))}
        </div>
      </section>

      {/* ---------- the story, with the timesheet filling in beside it ---------- */}
      <div className={`wrap ${c.grid}`}>
        <aside className={c.side} aria-label="Your reading time">
          <div className={c.sideInner}>
            <div className={s.sideTotal}>
              <span>{digits}</span>
              <button type="button" onClick={toggle} aria-label={t.paused ? "Resume timer" : "Pause timer"}>
                <PauseIcon running={!t.paused} />
              </button>
            </div>
            <ol className={s.entries}>
              {ids
                .filter((id) => t.seen.includes(id))
                .map((id) => (
                  <li key={id} data-on={(id === t.active && running) || undefined}>
                    <a href={`#t-${id}`}>{names[id]}</a>
                    <span>{clock(rows[id] * 1000)}</span>
                  </li>
                ))}
            </ol>
          </div>
        </aside>

        <CaseSections sections={story.sections} anchor={(id) => `t-${id}`} />
      </div>

      {/* ---------- the one moment: the timer stops and the reader gets their timesheet ---------- */}
      <section id={`t-${SHEET}`} className={s.sheet}>
        <div className={`wrap ${c.grid}`}>
          <Mascot svg={story.mascot} beat={stopBeat} className={s.sheetMascot} />
          <div className={s.sheetHead}>
            <h2 className={c.title}>{story.sheet.title}</h2>
            <p>{story.sheet.body}</p>
          </div>
          <div className={s.you}>
            <h3>{story.sheet.you}</h3>
            <p className={s.total}>{digits}</p>
            <ul>
              {ids.map((id) => {
                const v = t.spent[id] ?? 0;
                return (
                  <li key={id} data-top={(v === longest && v > 0) || undefined}>
                    <span>{names[id]}</span>
                    <b>{clock(rows[id] * 1000)}</b>
                    <i style={{ transform: `scaleX(${v / longest})` }} />
                  </li>
                );
              })}
            </ul>
          </div>
          <div className={s.me}>
            <h3>{story.mine.title}</h3>
            <p className={s.total}>{story.mine.total}</p>
            <ul>
              {story.mine.rows.map((r) => (
                <li key={r.day} data-top={r.minutes === mineLongest || undefined}>
                  <span>{r.day}</span>
                  <b>{r.time}</b>
                  <i style={{ transform: `scaleX(${r.minutes / mineLongest})` }} />
                </li>
              ))}
            </ul>
            <p className={s.note}>{story.mine.note}</p>
          </div>
        </div>
      </section>

      <AboutMe {...story.about} email={email} linkedin={linkedin} />

      {/* ---------- phones: the timer travels along as one small bar ---------- */}
      <div className={s.bar} data-show={(t.active !== "hero" && !stopped) || undefined}>
        <span>{names[t.active] ?? ""}</span>
        <b>{digits}</b>
        <button type="button" onClick={toggle} aria-label={t.paused ? "Resume timer" : "Pause timer"}>
          <PauseIcon running={!t.paused} />
        </button>
      </div>
    </div>
  );
}
