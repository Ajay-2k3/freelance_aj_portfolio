import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { BusinessDemo } from "@/types/business-demo";
import { websiteDemosHref } from "@/data/business-demos";
import { WebsitePreview } from "./website-preview";
import { BusinessJourney } from "./business-journey";
import { IndustryIcon } from "./industry-icon";

export function DemoConversion({ demo }: { demo: BusinessDemo }) {
  return (
    <div className="demo-conversion">
      <div>
        <h3>Want something similar for your business?</h3>
        <p>
          Your website shouldn’t be a copy of this demo. I’ll adapt the
          structure, design and functionality around your business, customers
          and goals.
        </p>
      </div>
      <div className="button-group">
        <Link
          className="button primary"
          href={`/contact?type=Business%20Website&industry=${encodeURIComponent(demo.industryLabel)}`}
        >
          Discuss My Website <ArrowUpRight size={16} />
        </Link>
        <Link className="text-link" href={websiteDemosHref}>
          View More Demos <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
export function DemoPanel({
  demo,
  index = 0,
  journey = true,
}: {
  demo: BusinessDemo;
  index?: number;
  journey?: boolean;
}) {
  return (
    <article
      className={`business-demo ${index % 2 ? "demo-reversed" : ""}`}
      aria-labelledby={`demo-${demo.slug}`}
    >
      <div className="demo-editorial">
        <div className="demo-artwork">
          <WebsitePreview demo={demo} />
        </div>
        <div className="demo-copy">
          <div className="demo-industry">
            <IndustryIcon name={demo.icon} />
            <span className="eyebrow">{demo.industry}</span>
            <span className="concept-tag">{demo.status}</span>
          </div>
          <h3 id={`demo-${demo.slug}`}>{demo.title}</h3>
          <p className="demo-goal">{demo.businessGoal}</p>
          <p>{demo.summary}</p>
          <ul className="business-feature-tags">
            {demo.features.slice(0, 6).map((feature) => (
              <li key={feature.label}>
                <IndustryIcon name={feature.icon} size={16} />
                {feature.label}
              </li>
            ))}
          </ul>
          <div className="button-group">
            <Link
              className="button primary"
              href={demo.liveUrl || `/work/${demo.slug}#demo`}
              target={demo.liveUrl ? "_blank" : undefined}
              rel={demo.liveUrl ? "noopener noreferrer" : undefined}
            >
              View Demo Website <ArrowUpRight size={16} />
            </Link>
            <Link className="text-link" href={`/work/${demo.slug}`}>
              Explore Case Study <ArrowRight size={16} />
            </Link>
          </div>
          <p className="demo-stack">
            <span>BUILT WITH</span>
            {demo.technologies.join(" · ")}
          </p>
        </div>
      </div>
      {journey && <BusinessJourney demo={demo} />}
      <DemoConversion demo={demo} />
    </article>
  );
}
