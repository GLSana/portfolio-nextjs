"use client";

/**
 * Shared parts of every case study, so readers always know where they are:
 * the short version, colour and type, each screen with its problem and my decision, the one moment, then about me.
 * Copy and images come from private/cases.json. Nothing about a client belongs in this file.
 */
import { useEffect, useState, type ReactNode } from "react";
import type { CaseSection, Frame } from "@/lib/cases";
import s from "./CaseParts.module.css";

function Pairs({ items, className }: { items: [string, string][]; className: string }) {
  return (
    <dl className={className}>
      {items.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Shots({ x }: { x: CaseSection }) {
  return (
    <div className={s.shots} data-kind={x.kind}>
      {x.shots!.map((f) => {
        // eslint-disable-next-line @next/next/no-img-element
        const img = <img key={f.src} src={f.src} width={f.w} height={f.h} alt={f.label} loading="lazy" decoding="async" />;
        // Wide screens are shown whole; tapping one opens it at full size.
        return x.kind === "wide" ? (
          <a key={f.src} href={f.src} target="_blank" rel="noreferrer" data-cursor="Open full size" aria-label={`Open full size: ${f.label}`}>
            {img}
          </a>
        ) : (
          img
        );
      })}
    </div>
  );
}

/** Top of every hero: the product logo, then the three facts. */
export function HeroTop({ logo, facts }: { logo: Frame; facts: [string, string][] }) {
  return (
    <div className={`${s.grid} ${s.heroTop}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logo.src} width={logo.w} height={logo.h} alt={logo.label} className={s.logo} />
      <Pairs items={facts} className={s.facts} />
    </div>
  );
}

/** How far the reader is through the story (0 to 1), and which section they are in. */
export function useReading(ids: string[]) {
  const [state, setState] = useState({ active: "", progress: 0 });
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const line = window.innerHeight * 0.5;
      let active = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) active = id;
      }
      const main = document.getElementById(ids[0])?.parentElement?.getBoundingClientRect();
      const progress = main ? Math.min(1, Math.max(0, (line - main.top) / (main.height - line))) : 0;
      setState((v) => (v.active === active && Math.abs(v.progress - progress) < 0.004 ? v : { active, progress }));
    };
    const ask = () => {
      raf ||= requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
    };
  }, [ids]);
  return state;
}

/** The column beside the story: one small thing from the project, then the list of sections. */
export function SideNav({ sections, active, children }: { sections: CaseSection[]; active: string; children: ReactNode }) {
  return (
    <aside className={s.side} aria-label="Sections">
      <div className={s.sideInner}>
        {children}
        <ol className={s.nav}>
          {sections.map((x) => (
            <li key={x.id} data-on={x.id === active || undefined}>
              <a href={`#${x.id}`}>{x.title}</a>
            </li>
          ))}
        </ol>
      </div>
    </aside>
  );
}

export function CaseSections({ sections, anchor = (id) => id }: { sections: CaseSection[]; anchor?: (id: string) => string }) {
  return (
    <div className={s.main}>
      {sections.map((x) => (
        <section key={x.id} id={anchor(x.id)} className={s.section} data-split={x.kind === "panel" || x.kind === "pair" || undefined}>
          <div>
            <h2 className={s.title}>{x.title}</h2>
            {x.short && <Pairs items={x.short} className={s.short} />}
            {x.problem && x.decision && (
              <Pairs
                items={[
                  ["Problem", x.problem],
                  ["My decision", x.decision],
                ]}
                className={s.why}
              />
            )}
            {x.body && (
              <div className={s.body}>
                {x.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            )}
          </div>
          {x.shots && <Shots x={x} />}
          {x.colours && (
            <div className={s.colours}>
              {x.colours.map((c) => (
                <div key={c.hex} style={{ background: c.hex, color: c.ink, flexGrow: c.share }}>
                  <b>{c.name}</b>
                  <span>{c.hex}</span>
                  <span>{c.share}%</span>
                </div>
              ))}
            </div>
          )}
          {x.caption && <p className={s.caption}>{x.caption}</p>}
          {x.type && (
            <div className={s.type}>
              {x.type.map((f) => (
                <div key={f.sample}>
                  {f.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={f.image.src} width={f.image.w} height={f.image.h} alt={f.sample} loading="lazy" />
                  ) : (
                    <p style={{ fontFamily: `var(${f.css})`, fontWeight: f.weight }} data-display={f.css === "--font-bricolage" || undefined}>
                      {f.sample}
                    </p>
                  )}
                  <span>
                    {f.family}, {f.use}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  );
}

export function AboutMe({ title, body, email, linkedin }: { title: string; body: string[]; email: string; linkedin: string }) {
  return (
    <section className={`wrap ${s.grid} ${s.about}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/akila-2026.jpg" alt="Akila Santhush" loading="lazy" className={s.portrait} />
      <div className={s.main}>
        <h2 className={s.title}>{title}</h2>
        <div className={s.body}>
          {body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className={s.links}>
          <a href={`mailto:${email}`}>{email}</a>
          <a href={linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
