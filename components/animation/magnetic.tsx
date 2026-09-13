"use client";
import { m, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
export function Magnetic({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0),
    y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 22 }),
    springY = useSpring(y, { stiffness: 220, damping: 22 });
  function reset() {
    x.set(0);
    y.set(0);
  }
  return (
    <m.span
      className="magnetic"
      style={{
        display: "inline-flex",
        x: reduced ? 0 : springX,
        y: reduced ? 0 : springY,
      }}
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== "mouse") return;
        const box = event.currentTarget.getBoundingClientRect();
        x.set(((event.clientX - box.left) / box.width - 0.5) * 8);
        y.set(((event.clientY - box.top) / box.height - 0.5) * 8);
      }}
      onPointerLeave={reset}
      onFocus={reset}
    >
      {children}
    </m.span>
  );
}
