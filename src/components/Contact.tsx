"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { profile } from "@/data/content";
import { LocalTime } from "./LocalTime";
import { gmailHref, mailtoHref } from "./FileMenu";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const links = [
    { label: "LinkedIn", href: profile.linkedin },
    { label: "GitHub", href: profile.github },
    ...(profile.resumeUrl ? [{ label: "CV", href: profile.resumeUrl }] : []),
  ];

  return (
    <footer id="contact" className="overflow-hidden bg-lime pb-24 text-ink">
      <div className="overflow-hidden border-b border-ink/15 py-4" aria-hidden>
        <div className="marquee flex w-max gap-8 whitespace-nowrap font-display text-2xl font-bold tracking-tight">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} className="flex gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i} className="flex items-center gap-8">
                  Open to new roles &amp; freelance <span>✺</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <div className="wrap pt-20 sm:pt-28">
        <p className="font-hand text-3xl">got a product idea, a messy flow, or a role to fill?</p>
        <a href={gmailHref} target="_blank" rel="noreferrer" data-cursor="Write in Gmail" className="group mt-2 block">
          <h2 className="display flex items-end gap-[0.1em] text-[clamp(4.5rem,19vw,19rem)] font-extrabold">
            <span className="relative overflow-hidden py-[0.1em]">
              <span className="block whitespace-nowrap transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[120%]">
                Say hello
              </span>
              <span className="absolute inset-0 block translate-y-[120%] whitespace-nowrap py-[0.1em] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0">
                Let&apos;s talk
              </span>
            </span>
            <motion.svg
              viewBox="0 0 40 40"
              className="mb-[0.12em] size-[0.55em] shrink-0 transition-transform duration-500 group-hover:rotate-45"
              fill="none"
              stroke="currentColor"
              strokeWidth="5"
              aria-hidden
            >
              <path d="M8 32 L32 8 M12 8 H32 V28" strokeLinecap="square" />
            </motion.svg>
          </h2>
        </a>

        <div className="mt-16 grid gap-10 border-t border-ink/15 pt-10 md:grid-cols-3">
          <div>
            <p className="text-sm text-ink/60">Email</p>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <a href={mailtoHref} className="text-xl font-medium underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                {profile.email}
              </a>
              <a
                href={gmailHref}
                target="_blank"
                rel="noreferrer"
                className="rounded-md px-2.5 py-1 text-xs font-medium ring-1 ring-ink hover:bg-ink hover:text-lime"
              >
                Gmail ↗
              </a>
              <button
                type="button"
                onClick={copy}
                data-cursor={copied ? "Copied!" : "Copy"}
                className="rounded-md bg-ink px-2.5 py-1 text-xs font-medium text-lime"
                aria-live="polite"
              >
                {copied ? "Copied ✓" : "Copy"}
              </button>
            </div>
          </div>
          <div>
            <p className="text-sm text-ink/60">Elsewhere</p>
            <ul className="mt-2 flex gap-5 text-xl font-medium">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noreferrer" className="underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                    {l.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:text-right">
            <p className="text-sm text-ink/60">Right now in {profile.country}</p>
            <p className="mt-2 text-xl font-medium">
              <LocalTime timeZone={profile.timezone} />
            </p>
          </div>
        </div>

        <p className="mt-16 text-sm text-ink/60">
          © {new Date().getFullYear()} {profile.name}. Designed in Figma, built with Next.js by me.
        </p>
      </div>
    </footer>
  );
}
