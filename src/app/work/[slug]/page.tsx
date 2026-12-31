import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cursor } from "@/components/Cursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ChatThread } from "@/components/cases/ChatCase";
import { getCase, getCases, type CaseStudy, type Frame } from "@/lib/cases";
import { isUnlocked } from "@/lib/access";
import { Gate } from "@/components/cases/Gate";
import { ChargeCase } from "@/components/cases/charge/ChargeCase";
import { KeyCase } from "@/components/cases/key/KeyCase";
import { MeetCase } from "@/components/cases/meet/MeetCase";
import { PassCase } from "@/components/cases/pass/PassCase";
import { ShopCase } from "@/components/cases/shop/ShopCase";
import { SunCase } from "@/components/cases/sun/SunCase";
import { TimerCase } from "@/components/cases/timer/TimerCase";
import { WheelsCase } from "@/components/cases/wheels/WheelsCase";
import { profile } from "@/data/content";

// Only slugs present in the private data get a page; everything else 404s.
// Rendered per request, because the password cookie decides what is shown.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCase(slug);
  return {
    title: c ? `${c.name} case study, Akila Santhush` : "Case study",
    // Company work: never let search engines index these pages.
    robots: { index: false, follow: false },
  };
}

/* ---------- helpers ---------- */

function isLight(hex: string) {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = (n >> 16) & 255,
    g = (n >> 8) & 255,
    b = n & 255;
  return 0.299 * r + 0.587 * g + 0.114 * b > 160;
}

/** Desktop screens: shown whole at their real shape (never cropped), same width per section. */
function DesktopShot({ f, priority = false }: { f: Frame; priority?: boolean }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] bg-white ring-1 ring-black/10">
      <Image unoptimized src={f.src} alt={f.label} fill priority={priority} className="object-cover object-top" />
    </div>
  );
}

/** Phone screens: the real screen, rounded, no fake device frame. One fixed shape everywhere. */
function PhoneShot({ f, className = "", priority = false }: { f: Frame; className?: string; priority?: boolean }) {
  return (
    <div className={`relative aspect-[9/19.5] shrink-0 overflow-hidden rounded-[26px] bg-white ring-1 ring-black/10 ${className}`}>
      <Image unoptimized src={f.src} alt={f.label} fill priority={priority} sizes="280px" className="object-cover object-top" />
    </div>
  );
}

/** Same top bar on every case study, whatever its own design is. */
function CaseHeader({ c }: { c: CaseStudy }) {
  return (
    <header className="sticky top-0 z-40 flex h-12 items-center justify-between border-b border-black/10 bg-white px-3 text-[13px] sm:px-4">
      <div className="flex min-w-0 items-center gap-2.5">
        <Link href="/" className="grid size-7 shrink-0 place-items-center rounded-md bg-ink font-display text-sm font-bold text-white" aria-label="Home">
          a
        </Link>
        <Link href="/#work" className="text-ink-3 hover:text-ink">
          Work /
        </Link>
        <span className="truncate font-medium">{c.name}</span>
      </div>
      {c.public ? (
        <span className="rounded-md border border-ink/20 px-2 py-0.5 text-[12px] font-medium text-ink-2">Side project</span>
      ) : (
        <span className="rounded-md border border-orange px-2 py-0.5 text-[12px] font-medium text-orange">Shared privately</span>
      )}
    </header>
  );
}

/** Same ending on every case study: next project, then the footer line. */
function CaseEnd({ c, next }: { c: CaseStudy; next?: CaseStudy }) {
  return (
    <>
      {/* ---------- next project ---------- */}
      {next && next.slug !== c.slug && (
        <Link
          href={`/work/${next.slug}`}
          data-cursor="Next project"
          className="group block overflow-hidden"
          style={{ background: next.brand.canvas, color: next.brand.ink }}
        >
          <div className="wrap flex items-end justify-between gap-6 py-16 sm:py-24">
            <div className="min-w-0">
              <p className="text-[15px] font-medium">Next project</p>
              <p
              className="display mt-3 font-extrabold leading-[0.85]"
              style={{ fontSize: `clamp(2rem, ${Math.min(11, 105 / next.name.length)}vw, 10rem)` }}
            >
              {next.name}
            </p>
            </div>
            <svg
              viewBox="0 0 64 64"
              className="size-16 shrink-0 transition-transform duration-300 group-hover:translate-x-2 sm:size-24"
              fill="none"
              stroke="currentColor"
              strokeWidth="5"
              aria-hidden
            >
              <path d="M8 32h46M36 14l18 18-18 18" />
            </svg>
          </div>
        </Link>
      )}

      <div className="wrap flex flex-wrap items-center justify-between gap-3 py-8 text-sm">
        <Link href="/#work" className="font-medium underline underline-offset-4">
          Back to all work
        </Link>
        <span className="text-ink-3">Designs © their respective owners.</span>
      </div>
    </>
  );
}

/* ---------- page ---------- */

export default async function CasePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ wrong?: string }>;
}) {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) notFound();

  if (!(await isUnlocked())) {
    const { wrong } = await searchParams;
    return (
      <Gate name={c.name} kind={c.kind} canvas={c.brand.canvas} ink={c.brand.ink} next={`/work/${c.slug}`} wrong={wrong === "1"} />
    );
  }

  const all = getCases();
  const next = all[(all.findIndex((x) => x.slug === c.slug) + 1) % all.length];
  const { canvas, ink } = c.brand;
  const phone = c.device === "phone";
  const launched = ["launched", "live"].includes(c.status.toLowerCase());
  // How far the cover screens hang below the brand colour (about 45% of their height).
  const overlap = phone ? "min(27vw, 262px)" : "min(24vw, 240px)";
  // Long names shrink so the name always fits on one line.
  const nameVw = Math.min(16.5, 152 / Math.max(c.name.length, 1));

  if (c.story) {
    const me = { email: profile.email, linkedin: profile.linkedin };
    const story = c.story;
    return (
      <>
        <Cursor />
        <ScrollProgress />
        <CaseHeader c={c} />
        <main className="overflow-x-clip bg-paper">
          {story.kind === "timer" && <TimerCase story={story} {...me} />}
          {story.kind === "charge" && <ChargeCase story={story} {...me} />}
          {story.kind === "shop" && <ShopCase story={story} {...me} />}
          {story.kind === "meet" && <MeetCase story={story} {...me} />}
          {story.kind === "key" && <KeyCase story={story} {...me} />}
          {story.kind === "sun" && <SunCase story={story} {...me} />}
          {story.kind === "pass" && <PassCase story={story} {...me} />}
          {story.kind === "wheels" && <WheelsCase story={story} {...me} />}
          <CaseEnd c={c} next={next} />
        </main>
      </>
    );
  }

  const facts: [string, string][] = [
    ["Role", c.role],
    ["Client", c.client],
    ["Platform", c.platform],
    ["Year", c.year],
  ];

  return (
    <>
      <style>{`
        @keyframes case-rise { from { opacity: 0; transform: translateY(80px); } to { opacity: 1; transform: none; } }
        .case-rise { animation: case-rise 1.1s cubic-bezier(0.22, 1, 0.36, 1) both; }
      `}</style>
      <Cursor />
      <ScrollProgress />

      <CaseHeader c={c} />

      <main className="overflow-x-clip bg-paper">
        {/* ---------- cover: brand colour, giant name, screens rising over it ---------- */}
        <section className="flow-root" style={{ background: canvas, color: ink }}>
          <div className="wrap pt-8 sm:pt-12">
            <div className="flex items-baseline justify-between text-[15px] font-medium">
              <span>{c.kind}</span>
              <span>{c.year}</span>
            </div>
            {/* Fixed-height name box: every cover lines up the same, whatever the name length. */}
            <div className="mt-6 flex items-end" style={{ height: "clamp(2.4rem, 13.2vw, 13.6rem)" }}>
              <h1
                className="display whitespace-nowrap font-extrabold leading-[0.8]"
                style={{ fontSize: `clamp(3rem, ${nameVw}vw, 17rem)` }}
              >
                {c.name}
              </h1>
            </div>
          </div>

          <div className="relative z-10 mt-[3vw]" style={{ marginBottom: `calc(${overlap} * -1)` }}>
            {phone ? (
              <div className="case-rise flex items-start justify-center gap-[3vw] px-4">
                {c.hero.slice(0, 3).map((f, i) => (
                  <PhoneShot
                    key={f.src}
                    f={f}
                    priority
                    className={`w-[28vw] max-w-[250px] ${c.hero.length === 3 && i === 1 ? "" : "translate-y-[6%]"}`}
                  />
                ))}
              </div>
            ) : (
              <div className="case-rise mx-auto w-[92vw] max-w-[820px]">
                <DesktopShot f={c.hero[0]} priority />
              </div>
            )}
          </div>
        </section>

        {/* ---------- intro ---------- */}
        <section className="wrap grid gap-12 pb-24 lg:grid-cols-12 lg:gap-10" style={{ paddingTop: `calc(${overlap} + 5rem)` }}>
          <div className="lg:col-span-7">
            <p className="display text-[clamp(2rem,3.8vw,3.4rem)] font-bold leading-[1.02]">{c.tagline}</p>
            <p className="mt-8 max-w-[38rem] text-lg leading-relaxed text-ink-2">{c.overview}</p>
          </div>
          <dl className="self-end text-[15px] lg:col-span-4 lg:col-start-9">
            {facts.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-6 border-t border-ink/15 py-3">
                <dt className="text-ink-3">{k}</dt>
                <dd className="text-right font-medium">{v}</dd>
              </div>
            ))}
            <div className="flex justify-between gap-6 border-y border-ink/15 py-3">
              <dt className="text-ink-3">Status</dt>
              <dd className="flex items-center gap-2 font-medium">
                <span className="size-2 rounded-full" style={{ background: launched ? "#14ae5c" : "#ff5c35" }} aria-hidden />
                {c.status}
              </dd>
            </div>
          </dl>
        </section>

        {/* ---------- the problem ---------- */}
        <section className="wrap grid gap-8 pb-28 lg:grid-cols-12 lg:gap-10">
          <h2 className="display text-[clamp(2.4rem,4.4vw,4rem)] font-bold leading-none lg:col-span-4">The problem</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8">
            {c.problem.map((t) => (
              <p key={t} className="text-lg leading-relaxed text-ink-2">
                {t}
              </p>
            ))}
          </div>
        </section>

        {/* ---------- middle: a chat story for chat products, decisions for everything else ---------- */}
        {c.chat ? <ChatThread c={c} /> : null}
        <section className={`space-y-6 pb-28 sm:space-y-10 ${c.chat ? "hidden" : ""}`}>
          {c.details.map((d, i) => {
            const flip = i % 2 === 1;
            return (
              <article key={d.title} className="wrap grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                <div
                  className={`overflow-hidden rounded-[32px] lg:col-span-8 ${flip ? "lg:order-2" : ""}`}
                  style={{ background: canvas }}
                >
                  {phone ? (
                    <div className="flex items-end justify-center gap-6 px-[8%] pt-[9%] sm:gap-10">
                      {d.frames.slice(0, 2).map((f) => (
                        <div key={f.src} className="w-[36%] max-w-[250px] overflow-hidden rounded-t-[26px]">
                          <Image unoptimized src={f.src} alt={f.label} width={f.w} height={f.h} className="block h-auto w-full" />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="px-[8%] pt-[8%]">
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-[14px] bg-white">
                        <Image unoptimized src={d.frames[0].src} alt={d.frames[0].label} fill className="object-cover object-top" />
                      </div>
                    </div>
                  )}
                </div>
                <div className={`pb-4 lg:col-span-4 ${flip ? "lg:order-1" : ""}`}>
                  <h3 className="display text-[clamp(2rem,3.4vw,3.1rem)] font-bold leading-[0.98]">{d.title}</h3>
                  <p className="mt-5 max-w-[26rem] text-lg leading-relaxed text-ink-2">{d.body}</p>
                </div>
              </article>
            );
          })}
        </section>

        {/* ---------- colour ---------- */}
        <section className="wrap pb-28">
          <h2 className="display text-[clamp(2.4rem,4.4vw,4rem)] font-bold leading-none">Colour</h2>
          <div className="mt-10 flex flex-col overflow-hidden rounded-[32px] ring-1 ring-black/10 sm:h-64 sm:flex-row">
            {c.palette.map((p, i) => {
              const light = isLight(p.hex);
              return (
                <div
                  key={p.hex}
                  className="flex min-h-28 flex-col justify-end p-5 sm:min-h-0"
                  style={{ background: p.hex, color: light ? "#0f0f0f" : "#ffffff", flexGrow: i === 0 ? 2.2 : 1, flexBasis: 0 }}
                >
                  <p className="font-semibold">{p.name}</p>
                  <p className="text-sm tabular-nums opacity-80">{p.hex.toUpperCase()}</p>
                  <p className="mt-1 hidden text-sm opacity-80 lg:block">{p.use}</p>
                </div>
              );
            })}
          </div>
          {c.type && c.type.length > 0 && (
            <p className="mt-6 text-lg text-ink-2">
              Set in{" "}
              {c.type.map((t, i) => (
                <span key={t.family}>
                  {i > 0 && (i === c.type!.length - 1 ? " and " : ", ")}
                  <span className="font-medium text-ink">{t.family}</span> for {t.use.toLowerCase()}
                </span>
              ))}
              .
            </p>
          )}
        </section>

        <CaseEnd c={c} next={next} />
      </main>
    </>
  );
}
