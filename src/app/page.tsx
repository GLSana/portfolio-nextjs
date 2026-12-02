import { SmoothScroll } from "@/components/SmoothScroll";
import { Cursor } from "@/components/Cursor";
import { Dock } from "@/components/Dock";
import { Hero } from "@/components/Hero";
import { Work } from "@/components/Work";
import { Process } from "@/components/Process";
import { History } from "@/components/History";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Cursor />
      <main>
        <Hero />
        <Work />
        <Process />
        <History />
        <About />
      </main>
      <Contact />
      <Dock />
    </>
  );
}
