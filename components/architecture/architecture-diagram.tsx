"use client";
import { useId, useRef, useState } from "react";
import { m, useInView, useReducedMotion } from "framer-motion";
import {
  Bell,
  Braces,
  Cloud,
  Database,
  Globe,
  HardDrive,
  Network,
  Sparkles,
  User,
  Zap,
} from "lucide-react";
import type { Architecture } from "@/types/content";
const icons = {
  client: User,
  frontend: Globe,
  backend: Braces,
  database: Database,
  cache: HardDrive,
  ai: Sparkles,
  cloud: Cloud,
  "external-service": Zap,
  notification: Bell,
};
export function ArchitectureDiagram({
  nodes,
  connections,
  hero = false,
}: Architecture & { hero?: boolean }) {
  const id = useId(),
    ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 }),
    reduced = useReducedMotion();
  const [active, setActive] = useState<string | null>(null),
    [paused, setPaused] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const current = nodes.find((node) => node.id === active);
  return (
    <div
      className={`architecture ${hero ? "architecture-hero" : ""}`}
      ref={ref}
    >
      <m.div
        className="architecture-canvas"
        animate={reduced ? { x: 0, y: 0 } : offset}
        transition={{ type: "spring", stiffness: 90, damping: 24 }}
        onPointerMove={(event) => {
          if (!reduced && event.pointerType === "mouse") {
            const bounds = event.currentTarget.getBoundingClientRect();
            setOffset({
              x: ((event.clientX - bounds.left) / bounds.width - 0.5) * 5,
              y: ((event.clientY - bounds.top) / bounds.height - 0.5) * 5,
            });
          }
        }}
        onPointerLeave={() => {
          setOffset({ x: 0, y: 0 });
          setActive(null);
        }}
      >
        <svg
          className="architecture-paths"
          viewBox="0 0 500 520"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {connections.map((edge, index) => {
            const from = nodes.find((node) => node.id === edge.from),
              to = nodes.find((node) => node.id === edge.to);
            if (!from || !to) return null;
            const x1 = from.x * 5,
              y1 = from.y * 5.2,
              x2 = to.x * 5,
              y2 = to.y * 5.2;
            const path = `M ${x1} ${y1} V ${(y1 + y2) / 2} Q ${x1} ${(y1 + y2) / 2 + 8} ${x1 + (x2 - x1) / 2} ${(y1 + y2) / 2 + 8} T ${x2} ${(y1 + y2) / 2 + 16} V ${y2}`;
            return (
              <g
                key={`${edge.from}-${edge.to}`}
                className={
                  active === edge.from || active === edge.to
                    ? "path-active"
                    : ""
                }
              >
                <path d={path} className="diagram-line" />
                {inView && !reduced && !paused && (
                  <m.circle
                    r="2.5"
                    fill="var(--accent)"
                    style={{ offsetPath: `path('${path}')` }}
                    initial={{ offsetDistance: "0%", opacity: 0 }}
                    animate={{
                      offsetDistance: ["0%", "100%"],
                      opacity: [0, 0.9, 0.9, 0],
                    }}
                    transition={{
                      duration: 3.5,
                      repeat: Infinity,
                      repeatDelay: 3,
                      delay: index * 0.4,
                      ease: "linear",
                    }}
                  />
                )}
              </g>
            );
          })}
        </svg>
        <div className="architecture-nodes">
          {nodes.map((node, index) => {
            const Icon = icons[node.kind] || Network;
            return (
              <button
                type="button"
                key={node.id}
                className={`system-node node-${node.kind} ${active === node.id ? "is-active" : ""}`}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                onPointerEnter={() => setActive(node.id)}
                onFocus={() => setActive(node.id)}
                onBlur={() => setActive(null)}
                onClick={() => setActive(node.id)}
                aria-describedby={`${id}-detail`}
              >
                <span className="node-step" aria-hidden="true">
                  0{index + 1}
                </span>
                <Icon size={19} strokeWidth={1.5} />
                <span>{node.label}</span>
                <span className="mobile-node-source">
                  {connections.some((edge) => edge.to === node.id)
                    ? `From: ${connections
                        .filter((edge) => edge.to === node.id)
                        .map(
                          (edge) =>
                            nodes.find((item) => item.id === edge.from)?.label,
                        )
                        .join(", ")}`
                    : "The starting point"}
                </span>
                {hero && node.kind === "frontend" && (
                  <span className="browser-wireframe" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <b />
                    <b />
                    <b />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </m.div>
      <div className="diagram-controls">
        <p id={`${id}-detail`} className="diagram-detail" aria-live="polite">
          {current
            ? current.description
            : "Explore a component to see how it connects."}
        </p>
        <button
          type="button"
          className="motion-toggle"
          aria-pressed={paused}
          onClick={() => setPaused(!paused)}
        >
          {paused ? "Play flow" : "Pause flow"}
        </button>
      </div>
    </div>
  );
}
