"use client";

import { motion } from "motion/react";
import { awards, education, history } from "@/data/content";

export function History() {
  return (
    <section id="history" className="bg-paper py-28 sm:py-36">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <h2 className="display text-[clamp(3.5rem,8vw,7.5rem)] font-extrabold">
              Version
              <br />
              history
            </h2>
            <p className="mt-6 max-w-sm text-lg leading-snug text-ink-2">
              Every designer is a work in progress. Here&apos;s the changelog so far, plus where it started.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
        <ol className="relative">
          <span className="absolute bottom-3 left-[7px] top-3 w-px bg-line" aria-hidden />
          {history.map((h, i) => (
            <motion.li
              key={h.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="group relative pb-10 pl-10 last:pb-0"
            >
              <span
                className={`absolute left-0 top-2 size-[15px] rounded-full border-[3px] border-paper ${
                  h.current || h.parallel ? "bg-select ring-4 ring-select/20" : "bg-ink/25 group-hover:bg-ink"
                } transition-colors`}
                aria-hidden
              />
              <div className="rounded-2xl p-5 transition-colors -m-5 group-hover:bg-white">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-sm text-ink-3">{h.when}</span>
                  {h.current && (
                    <span className="rounded-[4px] bg-select px-1.5 py-0.5 text-[11px] font-medium text-white">
                      Current version
                    </span>
                  )}
                  {h.parallel && (
                    <span className="rounded-[4px] px-1.5 py-0.5 text-[11px] font-medium text-select ring-1 ring-select">
                      Running in parallel
                    </span>
                  )}
                </div>
                <h3 className="mt-2 font-display text-[clamp(1.6rem,2.6vw,2.4rem)] font-bold leading-tight tracking-tight">
                  {h.title}
                </h3>
                <p className="mt-1 text-ink-2">{h.where}</p>
                {h.note && <p className="mt-3 max-w-xl leading-relaxed text-ink-3">{h.note}</p>}
              </div>
            </motion.li>
          ))}
        </ol>

        <div className="mt-16 grid gap-10 sm:grid-cols-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-ink-3">Education</p>
            <div className="mt-4 rounded-2xl border border-ink/15 bg-white p-5">
              <span className="font-mono text-sm text-ink-3">{education.when}</span>
              <h3 className="mt-2 font-display text-xl font-bold leading-tight tracking-tight">{education.title}</h3>
              <p className="mt-1 text-ink-2">{education.where}</p>
              <span className="mt-4 inline-block rounded-[4px] bg-ink px-2 py-1 font-mono text-xs text-paper">{education.note}</span>
            </div>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-ink-3">Awards &amp; recognition</p>
            <ul className="mt-4 space-y-3">
              {awards.map((a) => (
                <li key={a.title} className="rounded-2xl border border-ink/15 bg-white p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-sm text-ink-3">{a.when}</span>
                    <span className="rounded-[4px] bg-lime px-1.5 py-0.5 text-[11px] font-medium text-ink">{a.place}</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold leading-tight tracking-tight">{a.title}</h3>
                  <p className="mt-1 text-sm text-ink-2">{a.where}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
