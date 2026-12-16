import { SmoothScroll } from "@/components/SmoothScroll";
import { Cursor } from "@/components/Cursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Dock } from "@/components/Dock";
import { Hero } from "@/components/Hero";
import { Work } from "@/components/Work";
import { Process } from "@/components/Process";
import { History } from "@/components/History";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { getCases, getFeaturedOrder, getPrivateCards, isLaunched } from "@/lib/cases";
import { isUnlocked } from "@/lib/access";

export default async function Home() {
  // Private case data (decrypted from /sealed on Vercel). Until a visitor enters the
  // password, only products that are already live show their screenshots.
  const unlocked = await isUnlocked();
  const cases = getCases();
  const caseSlugs = cases.map((c) => c.slug);
  const cardImages = Object.fromEntries(
    cases
      .filter((c) => c.cardImage && (unlocked || isLaunched(c)))
      .map((c) => [c.slug, { image: c.cardImage as string, device: c.cardDevice }]),
  );
  const extra = getPrivateCards().map((p) => (unlocked ? p : { ...p, image: undefined }));
  const featuredOrder = getFeaturedOrder();

  return (
    <>
      <SmoothScroll />
      <Cursor />
      <ScrollProgress />
      <main>
        <Hero />
        <Work cases={caseSlugs} extra={extra} cardImages={cardImages} featuredOrder={featuredOrder} />
        <Process />
        <History />
        <About />
      </main>
      <Contact />
      <Dock />
    </>
  );
}
