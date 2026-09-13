"use client";
import { AnimatedText } from "@/components/animation/animated-text";
import { useRef } from "react";
import { m, useReducedMotion, useScroll } from "framer-motion";
import { processSteps } from "@/data/process";
export function ProcessSection() {
  const ref = useRef<HTMLElement>(null),
    reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start .8", "end .5"],
  });
  return (
    <section className="section process-section" id="process" ref={ref}>
      <div className="shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">05 / A clear way forward</p>
            <h2>
              <AnimatedText text="From idea" />
              <br />
              <AnimatedText
                text="to shipped product."
                className="muted"
                delay={0.12}
              />
            </h2>
          </div>
          <p>
            A shared plan. Visible progress.
            <br />A practical handoff.
          </p>
        </div>
        <div className="process-timeline">
          <div className="timeline-line" aria-hidden="true">
            <m.div style={{ scaleX: reduced ? 1 : scrollYProgress }} />
          </div>
          <div className="timeline-line-mobile" aria-hidden="true">
            <m.div style={{ scaleY: reduced ? 1 : scrollYProgress }} />
          </div>
          <ol>
            {processSteps.map((step, index) => (
              <li key={step.title}>
                <span className="process-number">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <span className="process-output">{step.output}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
