"use client";

import { useRef } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";

/** Track a stationary wrapper so the animation cannot change its own progress. */
export function ScrollSurface({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [24, -24]);

  return (
    <div ref={ref} className="scroll-surface">
      <m.div className="scroll-surface-content" style={{ y: reduced ? 0 : y }}>
        {children}
      </m.div>
    </div>
  );
}
