"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/content";
import { scrollToId } from "./SmoothScroll";

const pages = [
  { id: "top", label: "Intro", key: "V" },
  { id: "work", label: "Work", key: "F" },
  { id: "process", label: "Process", key: "P" },
  { id: "history", label: "Experience", key: "H" },
  { id: "about", label: "About", key: "L" },
  { id: "contact", label: "Contact", key: "C" },
];

/** Figma-style file menu behind "akila-portfolio ▾": jump to a section, or reach me. */
export function FileMenu() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    menu.current?.querySelector<HTMLElement>("[role=menuitem]")?.focus();
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Up/Down arrows move between items, like a real menu.
  const onMenuKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const items = [...(menu.current?.querySelectorAll<HTMLElement>("[role=menuitem]") ?? [])];
    const i = items.indexOf(document.activeElement as HTMLElement);
    const n = e.key === "ArrowDown" ? (i + 1) % items.length : (i - 1 + items.length) % items.length;
    items[n]?.focus();
  };

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const item =
    "flex w-full items-center justify-between gap-6 rounded-[5px] px-2.5 py-1.5 text-left text-[13px] text-white outline-none hover:bg-select focus-visible:bg-select";
  const heading = "px-2.5 pb-1 pt-2 text-[11px] font-medium text-white/45";

  return (
    <div ref={wrap} className="relative">
      <button
        ref={button}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`flex items-center gap-1.5 rounded-md px-1.5 py-1 font-medium outline-none hover:bg-black/[0.06] focus-visible:ring-2 focus-visible:ring-select ${
          open ? "bg-black/[0.06]" : ""
        }`}
      >
        akila-portfolio
        <svg viewBox="0 0 10 10" className={`size-2.5 text-ink-3 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden>
          <path d="M2 3.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div
          ref={menu}
          role="menu"
          aria-label="Portfolio menu"
          onKeyDown={onMenuKey}
          className="absolute left-0 top-[calc(100%+6px)] z-50 w-60 rounded-lg bg-[#1e1e1e] p-1.5 shadow-[0_16px_40px_-12px_rgb(0_0_0/0.45)]"
        >
          <p className={heading}>Go to</p>
          {pages.map((p) => (
            <button key={p.id} type="button" role="menuitem" tabIndex={-1} className={item} onClick={() => go(p.id)}>
              {p.label}
              <kbd className="font-sans text-[12px] text-white/45">{p.key}</kbd>
            </button>
          ))}

          <div className="my-1.5 h-px bg-white/10" role="separator" />
          <p className={heading}>Reach me</p>
          <button type="button" role="menuitem" tabIndex={-1} className={item} onClick={copyEmail}>
            {copied ? "Email copied" : "Copy email"}
            <span className="text-[12px] text-white/45">{copied ? "✓" : ""}</span>
          </button>
          <a role="menuitem" tabIndex={-1} className={item} href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <span className="text-[12px] text-white/45">↗</span>
          </a>
          <a role="menuitem" tabIndex={-1} className={item} href={profile.github} target="_blank" rel="noreferrer">
            GitHub <span className="text-[12px] text-white/45">↗</span>
          </a>
          {profile.resumeUrl && (
            <a role="menuitem" tabIndex={-1} className={item} href={profile.resumeUrl} download>
              Download CV <span className="text-[12px] text-white/45">↓</span>
            </a>
          )}
        </div>
      )}
    </div>
  );
}

/** Figma-style "Share" button: native share sheet on phones, copies the link elsewhere. */
export function ShareButton() {
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const url = profile.site;
    try {
      if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
        await navigator.share({ title: `${profile.name}, ${profile.role}`, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* share sheet dismissed */
    }
  };
  return (
    <button
      type="button"
      onClick={share}
      aria-live="polite"
      className="rounded-md px-3 py-1.5 text-[13px] font-medium ring-1 ring-black/15 hover:bg-ink hover:text-white hover:ring-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-select"
    >
      {copied ? "Link copied" : "Share"}
    </button>
  );
}
