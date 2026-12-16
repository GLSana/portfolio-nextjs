import Image from "next/image";
import type { CaseStudy, ChatScreen } from "@/lib/cases";

/**
 * A case study told as a chat, for chat products (QrioBot).
 * Visitor questions are quick replies; answers come back as bubbles with
 * screens attached, in the product's own colours.
 */

type Theme = { name: string; color: string; soft: string };

function Avatar() {
  return (
    <Image
          unoptimized
      src="/akila-2026.jpg"
      alt=""
      width={40}
      height={40}
      className="size-9 shrink-0 rounded-full object-cover object-[50%_55%] ring-2 ring-white sm:size-10"
    />
  );
}

/** Akila's answer: left side, white bubble. */
function Answer({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <div className="flex items-end gap-3">
      <Avatar />
      <div className={`rounded-[22px] rounded-bl-[6px] border border-black/10 bg-white px-5 py-4 text-[17px] leading-relaxed sm:px-6 sm:text-lg ${wide ? "max-w-3xl" : "max-w-xl"}`}>
        {children}
      </div>
    </div>
  );
}

/** The visitor's question: right side, solid theme colour. */
function Question({ text, theme }: { text: string; theme: Theme }) {
  return (
    <div className="flex justify-end">
      <p className="max-w-md rounded-[22px] rounded-br-[6px] px-5 py-3 text-[17px] font-medium text-white sm:text-lg" style={{ background: theme.color }}>
        {text}
      </p>
    </div>
  );
}

/** Screens sent as attachments under an answer. Same size every time. */
function Screens({ screens, theme }: { screens: ChatScreen[]; theme: Theme }) {
  return (
    <div className="ml-12 overflow-x-auto pb-2 [scrollbar-width:none] sm:ml-[3.25rem]">
      <div className="flex w-max gap-4 sm:gap-6">
        {screens.map((s) => (
          <figure key={s.src} className="w-[170px] shrink-0 sm:w-[196px]">
            <Image unoptimized src={s.src} alt={s.label} width={s.w} height={s.h} sizes="240px" className="h-auto w-full rounded-[18px] border border-black/10" />
            <figcaption className="mt-2.5 flex items-center gap-2 text-sm text-ink-2">
              <span className="size-2 rounded-full" style={{ background: theme.color }} aria-hidden />
              {s.label}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

/** The chat section that sits in the middle of a normal case page. */
export function ChatThread({ c }: { c: CaseStudy }) {
  const chat = c.chat!;
  const product: Theme = chat.product;
  const client: Theme | undefined = chat.client;

  return (
    <section className="pb-28">
      <div className="wrap">
        <div className="mx-auto max-w-5xl rounded-[32px] bg-[#f2f2f4] px-4 py-14 sm:px-10 sm:py-16">
          <div className="flex items-end gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full text-sm font-bold text-white" style={{ background: product.color }} aria-hidden>
              {c.name.slice(0, 1)}
            </span>
            <p
              className="display max-w-3xl rounded-[28px] rounded-bl-[8px] px-7 py-6 text-[clamp(2rem,4.4vw,3.6rem)] font-extrabold leading-[0.98] text-white"
              style={{ background: product.color }}
            >
              {chat.greeting}
            </p>
          </div>

          {/* quick replies, exactly like the product's own chips */}
          <nav className="mt-10 flex flex-wrap justify-end gap-2.5" aria-label="Jump to a question">
            {chat.thread.map((t, i) => {
              const th = t.theme === "client" && client ? client : product;
              return (
                <a
                  key={t.q}
                  href={`#q${i}`}
                  className="rounded-full border-[1.5px] border-[var(--c)] bg-white px-4 py-2 text-[15px] font-medium text-[var(--c)] transition-colors hover:bg-[var(--c)] hover:text-white"
                  style={{ "--c": th.color } as React.CSSProperties}
                >
                  {t.q}
                </a>
              );
            })}
          </nav>

          {chat.thread.map((t, i) => {
            const theme = t.theme === "client" && client ? client : product;
            return (
              <div key={t.q} id={`q${i}`} className="scroll-mt-24 space-y-5 pt-16">
                <Question text={t.q} theme={theme} />
                {t.answers.map((a) => (
                  <Answer key={a} wide={!!t.screens}>
                    {a}
                  </Answer>
                ))}
                {t.points && (
                  <div className="ml-12 grid gap-4 sm:ml-[3.25rem] sm:grid-cols-2">
                    {t.points.map((p) => (
                      <div key={p.title} className="rounded-[22px] border border-black/10 bg-white p-6">
                        <p className="font-display text-2xl font-bold leading-tight" style={{ color: theme.color }}>
                          {p.title}
                        </p>
                        <p className="mt-2 leading-relaxed text-ink-2">{p.body}</p>
                      </div>
                    ))}
                  </div>
                )}
                {t.screens && <Screens screens={t.screens} theme={theme} />}
                {t.compare && (
                  <div className="ml-12 grid grid-cols-2 gap-4 sm:ml-[3.25rem] sm:max-w-[540px] sm:gap-6">
                    {t.compare.map((s, k) => {
                      const th = k === 0 ? product : client ?? product;
                      return (
                        <figure key={s.src}>
                          <div className="rounded-[26px] p-3" style={{ background: th.soft }}>
                            <Image unoptimized src={s.src} alt={s.label} width={s.w} height={s.h} sizes="260px" className="h-auto w-full rounded-[18px] border border-black/10" />
                          </div>
                          <figcaption className="mt-3 font-medium" style={{ color: th.color }}>
                            {s.label}
                          </figcaption>
                        </figure>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
