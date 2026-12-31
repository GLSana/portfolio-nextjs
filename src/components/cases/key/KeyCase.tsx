"use client";

import { Inter } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import { AboutMe, CaseSections, HeroTop, SideNav, useReading } from "@/components/cases/shared/CaseParts";
import c from "@/components/cases/shared/CaseParts.module.css";
import type { Frame, KeyStory } from "@/lib/cases";
import s from "./KeyCase.module.css";

/**
 * Case study about protected lessons. The video arrives as noise and falls into place,
 * and later the reader switches the key on and off.
 *
 * Layout only. The copy and images are company work and live in private/cases.json.
 */

// Only for the type samples: the font the product is set in.
const inter = Inter({ subsets: ["latin"], variable: "--kc-inter", display: "swap", preload: false });

const COLS = 24;
const ROWS = 14;

/** The same shuffle every time: each tile gets another tile's place. */
const PLACES = (() => {
  const a = Array.from({ length: COLS * ROWS }, (_, i) => i);
  let seed = 7;
  for (let i = a.length - 1; i > 0; i--) {
    seed = (seed * 16807) % 2147483647;
    const j = seed % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
})();

/** Draws one part of a picture in tiles. Open: in order. Closed: shuffled. */
function Tiles({ src, crop, open, ms = 1500 }: { src: string; crop?: [number, number, number, number]; open: boolean; ms?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const at = useRef(open ? 1 : 0);
  const [img, setImg] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    const i = new Image();
    i.src = src;
    i.decode().then(() => setImg(i), () => {});
  }, [src]);

  useEffect(() => {
    const cv = ref.current;
    const g = cv?.getContext("2d");
    if (!cv || !g || !img) return;
    const [sx, sy, sw, sh] = crop ? [(crop[0] / 100) * img.naturalWidth, (crop[1] / 100) * img.naturalHeight, (crop[2] / 100) * img.naturalWidth, (crop[3] / 100) * img.naturalHeight] : [0, 0, img.naturalWidth, img.naturalHeight];
    const paint = () => {
      const w = (cv.width = Math.round(cv.clientWidth * Math.min(2, window.devicePixelRatio || 1)));
      const h = (cv.height = Math.round(cv.clientHeight * Math.min(2, window.devicePixelRatio || 1)));
      if (at.current >= 1) return void g.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
      for (let i = 0; i < PLACES.length; i++) {
        const [x, y] = [i % COLS, Math.floor(i / COLS)];
        const [px, py] = [PLACES[i] % COLS, Math.floor(PLACES[i] / COLS)];
        // Tiles leave one after another, from left to right.
        const k = Math.min(1, Math.max(0, at.current * 1.6 - (x / COLS) * 0.6));
        const e = 1 - (1 - k) ** 3;
        const dx = ((px + (x - px) * e) / COLS) * w;
        const dy = ((py + (y - py) * e) / ROWS) * h;
        g.drawImage(img, sx + (x / COLS) * sw, sy + (y / ROWS) * sh, sw / COLS, sh / ROWS, Math.floor(dx), Math.floor(dy), Math.ceil(w / COLS) + 1, Math.ceil(h / ROWS) + 1);
      }
    };
    const goal = open ? 1 : 0;
    const from = at.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let raf = requestAnimationFrame(function tick(t) {
      const k = still || from === goal ? 1 : Math.min(1, Math.max(0, (t - start) / ms));
      at.current = from + (goal - from) * k;
      paint();
      if (k < 1) raf = requestAnimationFrame(tick);
    });
    const ro = new ResizeObserver(paint);
    ro.observe(cv);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [img, open, ms, crop]);

  return <canvas ref={ref} className={s.tiles} aria-hidden />;
}

function Switch({ on, off, open, set }: { on: string; off: string; open: boolean; set: (v: boolean) => void }) {
  return (
    <div className={s.switch}>
      <button type="button" aria-pressed={open} onClick={() => set(true)}>
        {on}
      </button>
      <button type="button" aria-pressed={!open} onClick={() => set(false)}>
        {off}
      </button>
    </div>
  );
}

function Screen({ shot, children, className }: { shot: Frame; children: React.ReactNode; className?: string }) {
  return (
    <div className={`${s.screen} ${className ?? ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={shot.src} width={shot.w} height={shot.h} alt={shot.label} />
      {children}
    </div>
  );
}

export function KeyCase({ story, email, linkedin }: { story: KeyStory; email: string; linkedin: string }) {
  const [ids] = useState(() => story.sections.map((x) => x.id));
  const { active, progress } = useReading(ids);
  const [playing, setPlaying] = useState(false);
  const [open, setOpen] = useState(true);
  useEffect(() => {
    const id = window.setTimeout(() => setPlaying(true), 1000);
    return () => window.clearTimeout(id);
  }, []);
  const [x, y, w, h] = story.lock.at;
  const done = Math.round(progress * 100);

  return (
    <div className={`${c.root} ${s.root} ${inter.variable}`}>
      {/* ---------- hero: noise turns into a lesson ---------- */}
      <section className={`wrap ${c.hero} ${s.hero}`}>
        <HeroTop logo={story.logo} facts={story.facts} />
        <div className={c.grid}>
          <h1 className={c.h1}>
            {story.line.split(". ").map((t, i, all) => (
              <span key={t}>{i < all.length - 1 ? `${t}.` : t}</span>
            ))}
          </h1>
        </div>
        <Screen shot={story.video}>
          <Tiles src={story.video.src} open={playing} ms={1900} />
        </Screen>
      </section>

      <div className={`wrap ${c.grid}`}>
        <SideNav sections={story.sections} active={active}>
          <div className={s.done}>
            <p>{done}% completed</p>
            <i>
              <b style={{ width: `${done}%` }} />
            </i>
          </div>
        </SideNav>
        <CaseSections sections={story.sections} />
      </div>

      {/* ---------- the one moment: with and without the key ---------- */}
      <section className={c.moment}>
        <div className={`wrap ${c.grid}`}>
          <div className={c.momentHead}>
            <h2 className={c.title}>{story.lock.title}</h2>
            <p>{story.lock.body}</p>
            <Switch on={story.lock.on} off={story.lock.off} open={open} set={setOpen} />
          </div>
        </div>
        <div className="wrap">
          <Screen shot={story.lock.screen} className={s.lesson}>
            <div style={{ position: "absolute", left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }}>
              <Tiles src={story.lock.screen.src} crop={story.lock.at} open={open} />
            </div>
          </Screen>
        </div>
      </section>

      <AboutMe {...story.about} email={email} linkedin={linkedin} />
    </div>
  );
}
