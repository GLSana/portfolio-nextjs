"use client";

import { motion, useScroll } from "motion/react";

/** Thin Figma-blue bar along the top edge showing how far down the page you are. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[150] h-[3px] origin-left bg-select"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
