import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  businessDemos,
  businessIndustries,
  plannedIndustries,
  websiteDemosHref,
} from "@/data/business-demos";
import { AnimatedText } from "@/components/animation/animated-text";
import { DemoPanel } from "./demo-panel";
import { IndustryIcon } from "./industry-icon";

export function BusinessDemoShowcase() {
  return (
    <section
      className="section business-showcase"
      id="website-demos"
      aria-labelledby="website-demos-title"
    >
      <div className="shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">02 / BUSINESS WEBSITE DEMOS</p>
            <h2 id="website-demos-title">
              <AnimatedText text="Websites Built for" />
              <br />
              <AnimatedText
                text="Different Businesses"
                className="muted"
                delay={0.12}
              />
            </h2>
          </div>
          <Link href={websiteDemosHref} className="text-link">
            Explore All Website Demos <ArrowRight size={18} />
          </Link>
        </div>
        <p className="showcase-intro">
          Different businesses need different digital experiences. I create
          industry-specific websites designed around how each business attracts,
          informs and converts its customers.
        </p>
        <p className="showcase-disclosure">
          Independent demo builds. No paid client work or business results are
          implied.
        </p>
        <div className="business-demo-list">
          {businessDemos.map((demo, index) => (
            <DemoPanel key={demo.slug} demo={demo} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
export function IndustryGrid() {
  return (
    <section
      className="section shell industry-grid-section"
      aria-labelledby="industry-grid-title"
    >
      <p className="eyebrow">A DIFFERENT BUSINESS / A DIFFERENT EXPERIENCE</p>
      <h2 id="industry-grid-title">Built for Different Industries</h2>
      <div className="industry-grid">
        {businessIndustries.map((demo) => (
          <article key={demo.slug}>
            <IndustryIcon name={demo.icon} size={32} />
            <span className="concept-tag">Demo Available</span>
            <h3>{demo.industryLabel}</h3>
            <p>{demo.designedAround.slice(0, 4).join(" · ")}</p>
            {businessDemos
              .filter((item) => item.industryId === demo.industryId)
              .map((item) => (
                <Link
                  key={item.slug}
                  className="text-link"
                  href={item.liveUrl || `/work/${item.slug}#demo`}
                  target={item.liveUrl ? "_blank" : undefined}
                  rel={item.liveUrl ? "noopener noreferrer" : undefined}
                >
                  View {item.shortTitle} Demo <ArrowRight size={16} />
                </Link>
              ))}
          </article>
        ))}
      </div>
      <details className="planned-industries">
        <summary>More industries / concepts planned</summary>
        <div>
          {plannedIndustries
            .filter(
              (industry) =>
                !businessDemos.some((demo) => demo.industryId === industry.id),
            )
            .map((industry) => (
              <div key={industry.id}>
                <span>{industry.label}</span>
                <small>Concept Planned</small>
              </div>
            ))}
        </div>
      </details>
    </section>
  );
}
