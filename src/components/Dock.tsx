"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { scrollToId } from "./SmoothScroll";

const I = {
  move: <path d="M5 3l12 6.5-5.2 1.3L9.5 16z" />,
  frame: <path d="M7 3v14M13 3v14M3 7h14M3 13h14" />,
  pen: <path d="M10 3l5 7-5 7-5-7zM10 10v0M10 3v7" />,
  history: (
    <>
      <circle cx="10" cy="10" r="6.5" />
      <path d="M10 6.5V10l2.5 1.5" />
    </>
  ),
  layers: <path d="M10 3l7 4-7 4-7-4zM3 11l7 4 7-4" />,
  comment: <path d="M4 15.5V5.5a2 2 0 012-2h8a2 2 0 012 2v6a2 2 0 01-2 2H7z" />,
};

const tools = [
  { id: "top", label: "Intro", key: "V", icon: I.move },
  { id: "work", label: "Work", key: "F", icon: I.frame },
  { id: "process", label: "Process", key: "P", icon: I.pen },
  { id: "history", label: "Experience", key: "H", icon: I.history },
  { id: "about", label: "About", key: "L", icon: I.layers },
  { id: "contact", label: "Contact", key: "C", icon: I.comment },
] as const;

export function Dock() {
  const [active, setActive] = useState("top");
  const [hint, setHint] = useState<string | null>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -45% 0px" }
    );
    tools.forEach((t) => {
      const el = document.getElementById(t.id);
      if (el) obs.observe(el);
    });

    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement).tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const t = tools.find((t) => t.key === e.key.toUpperCase());
      if (t) scrollToId(t.id);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      obs.disconnect();
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <motion.nav
      aria-label="Sections"
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.6, type: "spring", stiffness: 200, damping: 24 }}
      className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2"
    >
      <ul className="flex items-center gap-0.5 rounded-[14px] bg-[#1e1e1e] p-1.5 shadow-[0_10px_40px_-8px_rgb(0_0_0/0.45)] ring-1 ring-white/10">
        {tools.map((t, i) => {
          const on = active === t.id;
          return (
            <li key={t.id} className="relative flex items-center">
              {i === 1 || i === 5 ? <span className="mx-1 h-5 w-px bg-white/10" aria-hidden /> : null}
              <button
                type="button"
                onClick={() => scrollToId(t.id)}
                onMouseEnter={() => setHint(t.id)}
                onMouseLeave={() => setHint(null)}
                onFocus={() => setHint(t.id)}
                onBlur={() => setHint(null)}
                aria-label={t.label}
                aria-current={on ? "true" : undefined}
                data-cursor={t.label}
                className={`relative grid size-10 place-items-center rounded-[9px] transition-colors ${
                  on ? "text-white" : "text-white/60 hover:bg-white/10 hover:text-white"
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="dock-active"
                    className="absolute inset-0 rounded-[9px] bg-select"
                    transition={{ type: "spring", stiffness: 500, damping: 38 }}
                  />
                )}
                <svg viewBox="0 0 20 20" className="relative size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  {t.icon}
                </svg>
              </button>
              {hint === t.id && (
                <motion.span
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="pointer-events-none absolute -top-11 left-1/2 hidden -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-md bg-[#1e1e1e] px-2.5 py-1.5 text-xs text-white shadow-lg sm:flex"
                >
                  {t.label}
                  <kbd className="font-mono text-[10px] text-white/50">{t.key}</kbd>
                </motion.span>
              )}
            </li>
          );
        })}
      </ul>
    </motion.nav>
  );
}
