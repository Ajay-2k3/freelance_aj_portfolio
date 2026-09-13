"use client";
import { m, useScroll } from "framer-motion";
import { useMotionPreference } from "@/components/animation/use-motion-preference";
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const reduced = useMotionPreference();
  return reduced ? null : (
    <m.div
      className="reading-progress"
      style={{ scaleX: scrollYProgress }}
      aria-hidden="true"
    />
  );
}
