"use client";

import { Fragment } from "react";
import { m, useReducedMotion } from "framer-motion";

/** Real, selectable text stays visible in server HTML and without JavaScript. */
export function AnimatedText({
  text,
  className = "",
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();

  return (
    <m.span
      className={`animated-text ${className}`}
      initial={false}
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      {text.split(" ").map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          {index > 0 && " "}
          <span className="text-word-mask">
            <m.span
              className="text-word"
              variants={{
                visible: reduced
                  ? { y: 0 }
                  : {
                      y: ["0.7em", "0em"],
                      transition: {
                        duration: 0.72,
                        delay: delay + index * 0.055,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    },
              }}
            >
              {word}
            </m.span>
          </span>
        </Fragment>
      ))}
    </m.span>
  );
}
