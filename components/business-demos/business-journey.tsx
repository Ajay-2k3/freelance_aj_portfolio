"use client";
import { useRef, useState } from "react";
import { m, useInView } from "framer-motion";
import { useMotionPreference } from "@/components/animation/use-motion-preference";
import { IndustryIcon } from "./industry-icon";
import type { BusinessDemo } from "@/types/business-demo";

export function BusinessJourney({
  demo,
  architecture = false,
}: {
  demo: BusinessDemo;
  architecture?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { amount: 0.15 });
  const reduced = useMotionPreference();
  const [paused, setPaused] = useState(false);
  const steps =
    architecture && demo.architecture ? demo.architecture : demo.journey;
  return (
    <div ref={ref} className={`business-journey journey-${demo.tone}`}>
      <div className="journey-heading">
        <div>
          <h3>
            {architecture ? "How the website connects" : demo.journeyTitle}
          </h3>
          <p>
            {architecture
              ? "Implemented in source; deployment depends on configured services."
              : demo.journeySummary}
          </p>
        </div>
        {!reduced && (
          <button
            type="button"
            className="journey-pause"
            aria-label={`${paused ? "Play" : "Pause"} ${demo.shortTitle} ${architecture ? "architecture" : "journey"} animation`}
            onClick={() => setPaused(!paused)}
          >
            {paused ? "Play flow" : "Pause flow"}
          </button>
        )}
      </div>
      <ol style={{ "--journey-steps": steps.length } as React.CSSProperties}>
        {steps.map((step, index) => (
          <li key={`${step.label}-${index}`}>
            <div className="journey-node">
              <IndustryIcon name={step.icon} />
              <span>{step.label}</span>
            </div>
            {index < steps.length - 1 && (
              <svg
                className="journey-connector"
                viewBox="0 0 60 24"
                aria-hidden="true"
              >
                <path
                  d={demo.tone === "energetic" ? "M0 12H60" : "M0 6H30V18H60"}
                />
                <path
                  d={
                    demo.tone === "energetic"
                      ? "M55 8L60 12L55 16"
                      : "M55 14L60 18L55 22"
                  }
                  className="journey-arrow"
                />
                {visible && !paused && !reduced && (
                  <m.circle
                    r="2.5"
                    initial={false}
                    animate={
                      demo.tone === "energetic"
                        ? { cx: [0, 60], cy: [12, 12] }
                        : { cx: [0, 30, 30, 60], cy: [6, 6, 18, 18] }
                    }
                    transition={{
                      duration: 2,
                      delay: index * 0.22,
                      repeat: Infinity,
                      repeatDelay: 1,
                      ease: "linear",
                    }}
                  />
                )}
              </svg>
            )}
          </li>
        ))}
      </ol>
      {!architecture && (
        <p className="journey-note">
          Product-flow illustration · intended experience, not measured business
          results.
        </p>
      )}
    </div>
  );
}
