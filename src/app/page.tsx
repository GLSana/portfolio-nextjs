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
import { getCases, getFeaturedOrder, getPrivateCards } from "@/lib/cases";

export default function Home() {
  // Case data (decrypted from /sealed on Vercel). Every project shows on the home page;
  // the case study pages themselves ask for the password.
  const cases = getCases();
  const caseSlugs = cases.map((c) => c.slug);
  const cardImages = Object.fromEntries(
    cases
      .filter((c) => c.cardImage)
      .map((c) => [c.slug, { image: c.cardImage as string, device: c.cardDevice }]),
  );
  const extra = getPrivateCards();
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
