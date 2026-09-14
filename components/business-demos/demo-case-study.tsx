import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import type { BusinessDemo } from "@/types/business-demo";
import { getNextWork } from "@/data/work";
import { websiteDemosHref } from "@/data/business-demos";
import { ReadingProgress } from "@/components/projects/reading-progress";
import { WebsitePreview } from "./website-preview";
import { BusinessJourney } from "./business-journey";
import { IndustryIcon } from "./industry-icon";
import { DemoConversion } from "./demo-panel";

const sections = [
  "Industry",
  "Business Goal",
  "Target Customer",
  "UX Strategy",
  "Website Structure",
  "Conversion Flow",
  "UI Design",
  "Development",
  "Responsive Experience",
  "Key Features",
  "System Architecture",
  "Screens",
  "Demo",
  "Build Something Similar",
];
const sectionId = (title: string) => title.toLowerCase().replaceAll(" ", "-");
function Flow({ items }: { items: string[] }) {
  return (
    <ol className="comparison-flow">
      {items.map((item, index) => (
        <li key={item}>
          <span>{item}</span>
          {index < items.length - 1 && (
            <ArrowRight size={15} aria-hidden="true" />
          )}
        </li>
      ))}
    </ol>
  );
}
export function DemoCaseStudy({ demo }: { demo: BusinessDemo }) {
  const next = getNextWork(demo.slug);
  const content: Record<string, React.ReactNode> = {
    Industry: (
      <>
        <p>{demo.industry}</p>
        <p>
          An independent business website demo, designed around an industry use
          case. The identity and content in the preview are illustrative. This
          is not a paid client engagement.
        </p>
      </>
    ),
    "Business Goal": (
      <>
        <p className="case-demo-goal">{demo.businessGoal}</p>
        <p>{demo.problem}</p>
        <p>
          This is an intended outcome. No conversion uplift or real-world
          business result is claimed.
        </p>
      </>
    ),
    "Target Customer": (
      <ul>
        {demo.audience.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    ),
    "UX Strategy": <p>{demo.uxStrategy}</p>,
    "Website Structure": (
      <ol className="website-structure">
        {demo.structure.map((item, index) => (
          <li key={item}>
            <span className="eyebrow">
              {String(index + 1).padStart(2, "0")}
            </span>
            {item}
          </li>
        ))}
      </ol>
    ),
    "Conversion Flow": (
      <>
        <BusinessJourney demo={demo} />
        <div className="business-comparison">
          <h3>Business Experience Designed To Improve</h3>
          <p>Conceptual comparison, not a measured client before-and-after.</p>
          <div>
            <h4>Traditional experience</h4>
            <Flow items={demo.traditionalFlow} />
          </div>
          <div>
            <h4>Digital flow</h4>
            <Flow items={demo.digitalFlow} />
          </div>
        </div>
      </>
    ),
    "UI Design": <p>{demo.design}</p>,
    Development: (
      <>
        <p>{demo.development}</p>
        <ul className="business-feature-tags">
          {demo.technologies.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <p>{demo.implementationNote}</p>
        {demo.githubUrl && (
          <a
            className="text-link"
            href={demo.githubUrl}
            target="_blank"
            rel="noreferrer"
          >
            View source repository <ArrowUpRight size={17} />
          </a>
        )}
      </>
    ),
    "Responsive Experience": (
      <>
        <p>{demo.responsive}</p>
        <WebsitePreview demo={demo} link={false} />
      </>
    ),
    "Key Features": (
      <ul className="demo-feature-grid">
        {demo.features.map((feature) => (
          <li key={feature.label}>
            <IndustryIcon name={feature.icon} />
            <span>{feature.label}</span>
          </li>
        ))}
      </ul>
    ),
    "System Architecture": demo.architecture ? (
      <BusinessJourney demo={demo} architecture />
    ) : (
      <>
        <p>{demo.implementationNote}</p>
        <Flow items={demo.journey.map((step) => step.label)} />
      </>
    ),
    Screens: (
      <div className="demo-screens">
        {demo.screens.map((screen) => (
          <figure key={screen.image}>
            <div className="demo-screen-image">
              <Image
                src={screen.image}
                alt={`${demo.title} · ${screen.title}`}
                width={1440}
                height={1080}
                sizes="(max-width: 768px) 90vw, 70vw"
              />
            </div>
            <figcaption>
              <h3>{screen.title}</h3>
              <p>{screen.description}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    ),
    Demo: (
      <>
        <p>{demo.previewNote}</p>
        <WebsitePreview demo={demo} link={false} />
        {demo.liveUrl ? (
          <a
            className="button primary"
            href={demo.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open Live Demo <ArrowUpRight size={17} />
          </a>
        ) : (
          <p className="demo-link-status">
            Website preview available above. A public live-demo URL has not been
            linked yet.
          </p>
        )}
        {demo.githubUrl && (
          <a
            className="text-link"
            href={demo.githubUrl}
            target="_blank"
            rel="noreferrer"
          >
            Explore the source <ArrowUpRight size={17} />
          </a>
        )}
      </>
    ),
    "Build Something Similar": (
      <>
        <h3>Need a website like this for your business?</h3>
        <DemoConversion demo={demo} />
        <Link
          className="text-link"
          href={`/contact?type=Business%20Website&industry=${encodeURIComponent(demo.industryLabel)}`}
        >
          Start a Project <ArrowRight size={16} />
        </Link>
      </>
    ),
  };
  return (
    <>
      <ReadingProgress />
      <header className="case-intro shell demo-case-intro">
        <Link href={websiteDemosHref} className="text-link">
          <ArrowLeft size={15} /> Business Website Demos
        </Link>
        <div className="case-heading">
          <div>
            <p className="eyebrow">{demo.industry}</p>
            <h1>{demo.title}</h1>
            <p>{demo.summary}</p>
          </div>
          <span className="concept-tag">{demo.status}</span>
        </div>
        <p className="disclosure">
          Business Website Demo · Independent build · No client or measured
          results claimed
        </p>
        <p className="case-demo-goal">{demo.businessGoal}</p>
        {demo.liveUrl && (
          <div className="button-group">
            <a
              className="button primary"
              href={demo.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Demo Website <ArrowUpRight size={17} />
            </a>
            <a className="text-link" href="#industry">
              Explore the build <ArrowRight size={16} />
            </a>
          </div>
        )}
        <WebsitePreview demo={demo} link={false} />
      </header>
      <div className="case-body shell">
        <aside className="case-toc">
          <details open>
            <summary>
              Inside this demo <ChevronDown size={15} />
            </summary>
            <nav aria-label="Case study sections">
              {sections.map((title, index) => (
                <a key={title} href={`#${sectionId(title)}`}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {title}
                </a>
              ))}
            </nav>
          </details>
        </aside>
        <article className="case-article">
          {sections.map((title, index) => (
            <section
              className="case-section demo-case-section"
              key={title}
              id={sectionId(title)}
            >
              <span className="eyebrow">
                {String(index + 1).padStart(2, "0")} /
              </span>
              <h2>{title}</h2>
              {content[title]}
            </section>
          ))}
        </article>
      </div>
      <nav className="shell demo-next" aria-label="Project navigation">
        <span className="eyebrow">NEXT PROJECT</span>
        <Link href={`/work/${next.slug}`}>
          <span>{next.title}</span>
          <ArrowUpRight size={30} />
        </Link>
        <p>{next.summary}</p>
      </nav>
    </>
  );
}
