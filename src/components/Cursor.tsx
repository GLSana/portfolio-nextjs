"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

/**
 * Figma-style multiplayer cursor for the visitor: an arrow with a "You" tag.
 * Any element with data-cursor="Label" swaps the tag text while hovered.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("You");
  const [visible, setVisible] = useState(false);
  const [down, setDown] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 900, damping: 50, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 900, damping: 50, mass: 0.3 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      setLabel(target?.dataset.cursor ?? "You");
    };
    let last = { x: -1, y: -1 };
    const pick = (t: Element | null) =>
      setLabel((t as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "You");
    const track = (e: PointerEvent) => (last = { x: e.clientX, y: e.clientY });
    let ticking = false;
    const onScroll = () => {
      if (ticking || last.x < 0) return;
      ticking = true;
      requestAnimationFrame(() => {
        pick(document.elementFromPoint(last.x, last.y));
        ticking = false;
      });
    };
    window.addEventListener("pointermove", track);
    window.addEventListener("scroll", onScroll, { passive: true });
    const leave = () => setVisible(false);
    const pd = () => setDown(true);
    const pu = () => setDown(false);
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", pd);
    window.addEventListener("pointerup", pu);
    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointermove", track);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", pd);
      window.removeEventListener("pointerup", pu);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[200]"
      style={{ x: sx, y: sy, opacity: visible ? 1 : 0 }}
    >
      <motion.svg
        width="22"
        height="22"
        viewBox="0 0 22 22"
        className="-translate-x-[3px] -translate-y-[2px] drop-shadow-[0_1px_2px_rgb(0_0_0/0.3)]"
        animate={{ scale: down ? 0.85 : 1 }}
      >
        <path d="M3 2 L19 10.5 L11.2 12.2 L7.6 19.5 Z" fill="#0D99FF" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
      </motion.svg>
      <motion.div
        layout
        className="ml-4 -mt-1 overflow-hidden whitespace-nowrap rounded-[6px] rounded-tl-[2px] bg-select px-2 py-[3px] text-[12px] font-medium text-white shadow-sm"
        transition={{ type: "spring", stiffness: 500, damping: 35 }}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={label}
            className="block"
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            {label}
          </motion.span>
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
