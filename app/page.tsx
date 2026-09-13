import {
  BusinessDemoShowcase,
  IndustryGrid,
} from "@/components/business-demos/showcase";
import { IndustrySelector } from "@/components/business-demos/industry-selector";
import { AnimatedText } from "@/components/animation/animated-text";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HeroSection } from "@/components/sections/hero-section";
import { ServicesSection } from "@/components/sections/services-section";
import { EngineeringSection } from "@/components/sections/engineering-section";
import { ProcessSection } from "@/components/sections/process-section";
import { AboutSection, principles } from "@/components/sections/about-section";
import { ContactCTA } from "@/components/sections/contact-cta";
import { ProjectPanel } from "@/components/projects/project-panel";
import { Reveal } from "@/components/animation/reveal";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Systems that convert",
  "Ajay S builds websites, full-stack applications and automation systems. Explore services, engineering concept studies, and a clear process for starting a project.",
  "/",
);
export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <BusinessDemoShowcase />
      <IndustryGrid />
      <IndustrySelector />
      <section className="section featured-section">
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">03 / The thinking in practice</p>
              <h2>
                <AnimatedText text="Selected" />{" "}
                <AnimatedText text="Systems." className="muted" delay={0.12} />
              </h2>
            </div>
            <Link className="text-link" href="/work">
              Explore all work <ArrowUpRight size={18} />
            </Link>
          </div>
          <p className="work-disclosure">
            Concept studies in business websites, operations, and data products.
            Proposed systems, with no invented client results.
          </p>
          <div className="project-list">
            {projects.map((project) => (
              <Reveal key={project.slug}>
                <ProjectPanel project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <EngineeringSection />
      <ProcessSection />
      <AboutSection />
      <section
        className="shell principles-home"
        aria-label="Working principles"
      >
        <div className="principles-grid">
          {principles.map((principle, index) => (
            <article key={principle.title}>
              <span className="eyebrow">0{index + 1} /</span>
              <h3>{principle.title}</h3>
              <p>{principle.body}</p>
            </article>
          ))}
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
