"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, useState } from "react";
import { layers, profile } from "@/data/content";

const statement =
  "I'm Akila, a UI/UX engineer from Ambalangoda, Sri Lanka. I spend my days between a founder's idea, a user's frustration and a developer's sprint board. My job is getting all three to agree. Sometimes that's a BRD. Sometimes a prototype. Sometimes a pull request.";

const highlight = new Set(["founder's", "user's", "developer's", "BRD.", "prototype.", "request."]);

function Word({ w, range, progress }: { w: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <span className="relative mr-[0.25em] inline-block">
      <motion.span style={{ opacity }} className={highlight.has(w) ? "text-orange" : undefined}>
        {w}
      </motion.span>
    </span>
  );
}

function LayersPanel() {
  const [open, setOpen] = useState<string>("Design");
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-xl bg-white text-[13px] shadow-[0_20px_50px_-20px_rgb(0_0_0/0.3)] ring-1 ring-black/5">
      <div className="flex items-center justify-between border-b border-black/5 px-4 py-3">
        <span className="font-semibold">Layers</span>
        <span className="text-ink-3">Toolkit</span>
      </div>
      <ul className="py-1.5">
        {layers.map((g) => {
          const isOpen = open === g.group;
          return (
            <li key={g.group}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? "" : g.group)}
                aria-expanded={isOpen}
                data-cursor={isOpen ? "Collapse" : "Expand"}
                className={`flex w-full items-center gap-2 px-3 py-2 text-left ${isOpen ? "bg-select/10" : "hover:bg-black/[0.03]"}`}
              >
                <span className={`text-[10px] text-ink-3 transition-transform ${isOpen ? "rotate-90" : ""}`}>▶</span>
                <svg viewBox="0 0 12 12" className="size-3 text-ink-2" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
                  <path d="M3.5 1v10M8.5 1v10M1 3.5h10M1 8.5h10" />
                </svg>
                <span className="font-medium">{g.group}</span>
                <span className="ml-auto text-ink-3">{g.items.length}</span>
              </button>
              {isOpen && (
                <ul>
                  {g.items.map((it, i) => (
                    <motion.li
                      key={it}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.03 }}
                      className="flex items-center gap-2 py-1.5 pl-11 pr-3 text-ink-2 hover:bg-black/[0.03]"
                    >
                      <span className="grid size-3 place-items-center text-[9px] text-[#9747FF]">◆</span>
                      {it}
                    </motion.li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = statement.split(" ");

  return (
    <section id="about" className="dot-grid py-28 sm:py-36">
      <div className="wrap">
        <p ref={ref} className="display max-w-6xl text-[clamp(2.2rem,5.2vw,5.2rem)] font-bold !leading-[1.02] !tracking-[-0.04em]">
          {words.map((w, i) => (
            <Word key={i} w={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
          ))}
        </p>

        <div className="mt-24 grid items-start gap-14 md:grid-cols-2">
          <div className="relative flex justify-center md:justify-start">
            <motion.figure
              initial={{ rotate: -10, y: 40, opacity: 0 }}
              whileInView={{ rotate: -4, y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ type: "spring", stiffness: 120, damping: 16 }}
              className="w-72 bg-white p-3 pb-4 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.35)] sm:w-80"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#eee]">
                <Image src="/akila-2026.jpg" alt={`Portrait of ${profile.name}`} fill sizes="320px" className="object-cover object-[50%_55%]" />
              </div>
              <figcaption className="mt-3 text-center font-hand text-3xl leading-none">Nalanda → Sabaragamuwa → Qriomatrix</figcaption>
            </motion.figure>
            <span className="absolute -right-2 top-6 hidden rotate-6 rounded-full bg-pink px-4 py-2 font-display text-base font-bold shadow-md sm:block md:right-4">
              GPA 3.66 ✦
            </span>
          </div>

          <div className="flex flex-col gap-8">
            <p className="max-w-md text-lg leading-relaxed text-ink-2">
              I studied Computing &amp; Information Systems, so I know how products get built. Working with founders taught me
              why they get built, and what makes them survive contact with real users. Outside client work I make brand
              identities, landing pages and the odd pitch deck.
            </p>
            <LayersPanel />
          </div>
        </div>
      </div>
    </section>
  );
}
