"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { beyond, process } from "@/data/content";

const ease = [0.22, 1, 0.36, 1] as const;

function Notes() {
  const notes = [
    { t: "“where do I even export this?”", c: "#FFE066", r: -6, x: "6%", y: "10%" },
    { t: "“setup took us two days”", c: "#FF9EDB", r: 4, x: "48%", y: "6%" },
    { t: "“I just want the monthly report”", c: "#C6F432", r: -2, x: "8%", y: "50%" },
    { t: "“we lose people at step 3”", c: "#9FD5FF", r: 7, x: "54%", y: "58%" },
  ];
  return (
    <div className="relative h-full w-full">
      <span className="absolute left-4 top-3 font-mono text-[11px] uppercase tracking-wider text-white/40">
        research / interviews
      </span>
      {notes.map((n, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.6, rotate: 0 }}
          animate={{ opacity: 1, scale: 1, rotate: n.r }}
          transition={{ delay: i * 0.08, type: "spring", stiffness: 260, damping: 18 }}
          className="absolute w-[40%] p-4 font-hand text-[clamp(1.2rem,1.8vw,1.7rem)] leading-[1.05] text-ink shadow-[0_14px_30px_-10px_rgb(0_0_0/0.6)]"
          style={{ background: n.c, left: n.x, top: n.y }}
        >
          {n.t}
        </motion.div>
      ))}
    </div>
  );
}

function Doc() {
  const rows = [
    { done: true, t: "MVP · Self-serve onboarding" },
    { done: true, t: "MVP · Monthly report export" },
    { done: true, t: "MVP · Role-based access" },
    { done: false, t: "Later · Third-party integrations" },
    { done: false, t: "Later · Mobile app" },
  ];
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-md rounded-lg bg-white p-6 text-ink shadow-2xl">
        <div className="flex items-center justify-between">
          <span className="font-display text-2xl font-bold tracking-tight">BRD</span>
          <span className="rounded bg-ink/5 px-2 py-0.5 font-mono text-[11px]">v1.2 · approved</span>
        </div>
        <div className="mt-4 space-y-1.5">
          <div className="h-2 w-full rounded-full bg-ink/10" />
          <div className="h-2 w-4/5 rounded-full bg-ink/10" />
        </div>
        <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-ink-3">Scope</p>
        <ul className="mt-2 space-y-2">
          {rows.map((r, i) => (
            <motion.li
              key={r.t}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.06 }}
              className={`flex items-center gap-2.5 text-sm ${r.done ? "" : "text-ink-3"}`}
            >
              <span className={`grid size-4 place-items-center rounded-[4px] text-[10px] ${r.done ? "bg-[#14AE5C] text-white" : "ring-1 ring-ink/20"}`}>
                {r.done ? "✓" : ""}
              </span>
              {r.t}
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Design() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="relative grid w-full max-w-md grid-cols-2 overflow-hidden rounded-lg shadow-2xl">
        {/* wireframe half */}
        <div className="space-y-3 bg-[#2a2a2a] p-5">
          <div className="h-3 w-1/2 rounded-sm border border-dashed border-white/30" />
          <div className="aspect-video rounded-sm border border-dashed border-white/30" />
          <div className="h-2 w-full rounded-sm bg-white/15" />
          <div className="h-2 w-3/4 rounded-sm bg-white/15" />
          <div className="h-7 w-2/3 rounded-sm border border-dashed border-white/30" />
        </div>
        {/* hi-fi half */}
        <div className="space-y-3 bg-white p-5">
          <div className="font-display text-sm font-bold text-ink">Your reports</div>
          <div className="relative aspect-video overflow-hidden rounded-md bg-[#5B4BFF]">
            <svg viewBox="0 0 100 50" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
              <path d="M0 40 L20 30 L40 34 L60 18 L80 22 L100 8" fill="none" stroke="white" strokeWidth="2" />
            </svg>
          </div>
          <div className="text-[11px] leading-snug text-ink-2">Revenue is up 18% this month.</div>
          <div className="inline-block rounded-md bg-ink px-3 py-1.5 text-[11px] font-medium text-white">Export PDF</div>
        </div>
        <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-select" />
        <span className="absolute left-1/2 top-1/2 grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-select text-xs text-white">↔</span>
      </div>
    </div>
  );
}

function Code() {
  const lines: [string, string][][] = [
    [["#C678DD", "export function "], ["#61AFEF", "ExportButton"], ["#ABB2BF", "() {"]],
    [["#C678DD", "  return "], ["#ABB2BF", "("]],
    [["#ABB2BF", "    <"], ["#E06C75", "Button"]],
    [["#D19A66", "      variant"], ["#ABB2BF", "="], ["#98C379", '"primary"']],
    [["#D19A66", "      className"], ["#ABB2BF", "="], ["#98C379", '"rounded-md px-3"']],
    [["#ABB2BF", "    >"], ["#ABB2BF", "Export PDF"], ["#ABB2BF", "</"], ["#E06C75", "Button"], ["#ABB2BF", ">"]],
    [["#ABB2BF", "  );"]],
    [["#ABB2BF", "}"]],
  ];
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-md overflow-hidden rounded-lg bg-[#1f2329] shadow-2xl ring-1 ring-white/10">
        <div className="flex items-center gap-2 border-b border-white/5 px-4 py-2 font-mono text-[11px] text-white/50">
          <span className="size-2 rounded-full bg-[#61AFEF]" /> ExportButton.tsx
        </div>
        <pre className="overflow-hidden p-4 font-mono text-[12.5px] leading-6">
          {lines.map((l, i) => (
            <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.07 }}>
              <span className="mr-4 inline-block w-4 text-right text-white/20">{i + 1}</span>
              {l.map(([c, t], j) => (
                <span key={j} style={{ color: c }}>
                  {t}
                </span>
              ))}
            </motion.div>
          ))}
        </pre>
        <div className="flex items-center justify-between border-t border-white/5 px-4 py-3">
          <span className="font-mono text-[11px] text-[#98C379]">✓ matches the design, ready for release</span>
          <span className="rounded-md bg-white px-3 py-1.5 text-[11px] font-medium text-ink">Export PDF</span>
        </div>
      </div>
    </div>
  );
}


function Flows() {
  const box = "rounded-md bg-white px-3 py-2 text-center text-[12px] font-medium text-ink";
  const kids = [
    { t: "Browse", sub: ["Search", "Filters"] },
    { t: "Listing", sub: ["Details", "Contact"] },
    { t: "Account", sub: ["Post an ad", "Saved"] },
  ];
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center p-6">
      <span className="absolute left-4 top-3 font-mono text-[11px] uppercase tracking-wider text-white/40">sitemap / user flow</span>
      <div className={`${box} bg-lime`}>Home</div>
      <div className="h-5 w-px bg-white/40" />
      <div className="relative grid w-full max-w-md grid-cols-3 gap-4 border-t border-white/40 pt-5">
        {kids.map((k, i) => (
          <motion.div
            key={k.t}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.08 }}
            className="relative flex flex-col items-center gap-2"
          >
            <span className="absolute -top-5 h-5 w-px bg-white/40" />
            <div className={`${box} w-full`}>{k.t}</div>
            {k.sub.map((x) => (
              <div key={x} className="w-full rounded-md px-3 py-1.5 text-center text-[11px] text-white/70 ring-1 ring-white/25">
                {x}
              </div>
            ))}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function Wireframe() {
  const dash = "rounded-sm border border-dashed border-white/35";
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="relative w-full max-w-md space-y-3 rounded-lg bg-[#2a2a2a] p-5">
        <div className="flex items-center justify-between">
          <div className={`h-4 w-20 ${dash}`} />
          <div className="flex gap-2">
            <div className={`h-3 w-10 ${dash}`} />
            <div className={`h-3 w-10 ${dash}`} />
          </div>
        </div>
        <div className={`relative grid aspect-[16/7] place-items-center ${dash}`}>
          <span className="font-mono text-[11px] text-white/40">hero image</span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className={`aspect-[4/3] ${dash}`} />
          ))}
        </div>
        <div className="h-2 w-full rounded-sm bg-white/15" />
        <div className="h-2 w-2/3 rounded-sm bg-white/15" />
        <motion.div
          initial={{ opacity: 0, scale: 0.7, rotate: 0 }}
          animate={{ opacity: 1, scale: 1, rotate: 5 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 260, damping: 18 }}
          className="absolute -bottom-6 -right-4 w-36 bg-sticky p-3 font-hand text-xl leading-none text-ink"
        >
          “search before categories?”
        </motion.div>
      </div>
    </div>
  );
}

function Prototype() {
  const screens = ["Menu", "Cart", "Done"];
  return (
    <div className="flex h-full w-full items-center justify-center gap-3 p-6">
      {screens.map((t, i) => (
        <div key={t} className="flex items-center gap-3">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.12 }}
            className="relative flex aspect-[9/17] w-24 flex-col gap-1.5 rounded-xl bg-white p-2.5 sm:w-28"
          >
            <span className="text-[11px] font-semibold text-ink">{t}</span>
            <span className="h-1.5 w-full rounded-full bg-ink/10" />
            <span className="h-1.5 w-3/4 rounded-full bg-ink/10" />
            <span className="mt-auto h-5 w-full rounded-md bg-ink" />
            {i < 2 && (
              <motion.span
                className="absolute bottom-3 left-1/2 size-5 -translate-x-1/2 rounded-full border-2 border-select"
                animate={{ scale: [1, 1.6, 1], opacity: [1, 0, 1] }}
                transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.7 }}
              />
            )}
          </motion.div>
          {i < 2 && <span className="font-mono text-lg text-select">→</span>}
        </div>
      ))}
    </div>
  );
}

function Testing() {
  const people = [true, true, false, true, true];
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-md rounded-lg bg-white p-6 text-ink">
        <div className="flex items-center justify-between">
          <span className="font-display text-xl font-bold tracking-tight">Usability test</span>
          <span className="font-mono text-[11px] text-ink-3">round 2</span>
        </div>
        <p className="mt-4 text-sm text-ink-2">Task 3: order a dish and pay</p>
        <div className="mt-3 flex gap-2">
          {people.map((ok, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + i * 0.08 }}
              className={`grid size-9 place-items-center rounded-md text-[12px] font-semibold ${ok ? "bg-[#14AE5C] text-white" : "bg-orange text-white"}`}
            >
              P{i + 1}
            </motion.span>
          ))}
        </div>
        <p className="mt-4 font-mono text-[12px] text-ink-3">4 of 5 finished · P3 missed the cart icon</p>
        <div className="mt-4 rounded-md bg-sticky px-3 py-2 font-hand text-xl leading-none">fix: label the cart, retest</div>
      </div>
    </div>
  );
}

function Iterate() {
  const rows = [
    { v: "v1.0", t: "Launched", c: "bg-[#14AE5C]" },
    { v: "", t: "Client feedback + 12 support tickets", c: "bg-white/40" },
    { v: "v1.1", t: "Checkout revamp", c: "bg-select" },
    { v: "v1.2", t: "New restaurant theme", c: "bg-select" },
  ];
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <ul className="w-full max-w-md space-y-3">
        {rows.map((r, i) => (
          <motion.li
            key={r.t}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center gap-4 rounded-lg bg-white/[0.06] px-4 py-3 ring-1 ring-white/10"
          >
            <span className={`size-2.5 shrink-0 rounded-full ${r.c}`} />
            <span className="w-10 font-mono text-[12px] text-white/50">{r.v}</span>
            <span className="text-[14px] text-white/85">{r.t}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

const stages = [Doc, Notes, Flows, Wireframe, Design, Prototype, Testing, Code, Iterate];

export function Process() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        }),
      { rootMargin: "-50% 0px -50% 0px" }
    );
    refs.current.forEach((r) => r && obs.observe(r));
    return () => obs.disconnect();
  }, []);

  const Stage = stages[active];

  return (
    <section id="process" className="bg-ink text-paper">
      <div className="wrap pt-28 sm:pt-36">
        <h2 className="display max-w-5xl text-[clamp(3rem,8vw,8rem)] font-extrabold">
          Most designers start at the screen. <span className="text-white/35">I start earlier and stay after launch.</span>
        </h2>
      </div>

      <div className="wrap grid gap-10 pb-16 lg:grid-cols-2 lg:gap-20">
        <div>
          {process.map((s, i) => {
            const M = stages[i];
            return (
              <div
                key={s.n}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                data-i={i}
                className="flex min-h-[60vh] flex-col justify-center py-10 lg:min-h-[70vh]"
              >
                <div
                  className={`transition-opacity duration-500 ${active === i ? "lg:opacity-100" : "lg:opacity-30"}`}
                >
                  <span className="font-mono text-sm text-lime">{s.n}</span>
                  <h3 className="display mt-3 text-[clamp(2.8rem,5vw,4.8rem)] font-extrabold">{s.title}</h3>
                  <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/65">{s.body}</p>
                  <p className="mt-5 flex flex-wrap items-center gap-2 text-sm text-white/50">
                    With
                    {s.with.map((w) => (
                      <span key={w} className="rounded-full px-2.5 py-1 text-white/80 ring-1 ring-white/20">
                        {w}
                      </span>
                    ))}
                  </p>
                </div>
                <div className="mt-10 aspect-[4/3] overflow-hidden rounded-2xl bg-[#191919] ring-1 ring-white/10 lg:hidden">
                  <M />
                </div>
              </div>
            );
          })}
        </div>

        <div className="hidden lg:block">
          <div className="sticky top-0 flex h-screen items-center">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-[#191919] ring-1 ring-white/10">
              <div className="absolute right-4 top-4 z-10 flex gap-1.5">
                {stages.map((_, i) => (
                  <span key={i} className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? "w-6 bg-lime" : "w-1.5 bg-white/25"}`} />
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  className="absolute inset-0"
                  initial={{ opacity: 0, filter: "blur(8px)", scale: 0.97 }}
                  animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                  exit={{ opacity: 0, filter: "blur(8px)", scale: 1.02 }}
                  transition={{ duration: 0.45, ease }}
                >
                  <Stage />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap border-t border-white/10 pb-28 pt-20 sm:pb-36">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="display text-[clamp(2.4rem,4.5vw,4.2rem)] font-extrabold">{beyond.title}</h3>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-white/65">{beyond.body}</p>
          </div>
          <ul className="grid content-start gap-3 sm:grid-cols-2 lg:col-span-7">
            {beyond.items.map((t) => (
              <li key={t} className="rounded-xl px-5 py-4 text-lg font-medium ring-1 ring-white/15">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
