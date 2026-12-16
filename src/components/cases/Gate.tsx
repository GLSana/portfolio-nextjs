import Link from "next/link";
import { unlock } from "@/app/work/actions";
import { profile } from "@/data/content";

/** Password screen shown in place of a case study until the visitor unlocks it. */
export function Gate({
  name,
  kind,
  canvas,
  ink,
  next,
  wrong,
}: {
  name: string;
  kind: string;
  canvas: string;
  ink: string;
  next: string;
  wrong: boolean;
}) {
  return (
    <div className="flex min-h-[100svh] flex-col bg-paper">
      <header className="flex h-12 items-center gap-2.5 border-b border-black/10 bg-white px-3 text-[13px] sm:px-4">
        <Link href="/" className="grid size-7 place-items-center rounded-md bg-ink font-display text-sm font-bold text-white" aria-label="Home">
          a
        </Link>
        <Link href="/#work" className="text-ink-3 hover:text-ink">
          Work /
        </Link>
        <span className="font-medium">{name}</span>
      </header>

      <section style={{ background: canvas, color: ink }}>
        <div className="wrap pb-10 pt-10 sm:pt-14">
          <p className="text-[15px] font-medium">{kind}</p>
          <h1 className="display mt-4 text-[clamp(3rem,11vw,10rem)] font-extrabold leading-[0.85]">{name}</h1>
        </div>
      </section>

      <main className="wrap grid flex-1 gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="display text-[clamp(2rem,3.6vw,3.2rem)] font-bold leading-[1.02]">This case study is password protected.</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-2">
            It&apos;s company work, so I share it on request. If you don&apos;t have the password, email me and I&apos;ll send it.
          </p>
          <a href={`mailto:${profile.email}?subject=Portfolio%20password`} className="mt-4 inline-block text-lg font-medium underline underline-offset-4">
            {profile.email}
          </a>
        </div>

        <form action={unlock} className="self-start lg:col-span-5 lg:col-start-8">
          <input type="hidden" name="next" value={next} />
          <label htmlFor="password" className="text-[15px] font-medium">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            autoFocus
            autoComplete="current-password"
            aria-invalid={wrong || undefined}
            aria-describedby={wrong ? "pw-error" : undefined}
            className={`mt-2 block w-full rounded-xl border-2 bg-white px-4 py-3.5 text-lg outline-none focus:border-select ${
              wrong ? "border-orange" : "border-ink/15"
            }`}
          />
          {wrong && (
            <p id="pw-error" className="mt-2 text-[15px] font-medium text-orange">
              That password didn&apos;t work. Check it and try again.
            </p>
          )}
          <button
            type="submit"
            className="mt-4 w-full rounded-xl bg-ink px-5 py-3.5 text-lg font-medium text-white hover:bg-select focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-select"
          >
            Open case study
          </button>
          <p className="mt-3 text-sm text-ink-3">One password opens every case study on this site.</p>
        </form>
      </main>
    </div>
  );
}
