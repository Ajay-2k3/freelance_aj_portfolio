import { getBusinessDemo } from "@/data/business-demos";
import { workEntries, getNextWork } from "@/data/work";
import { DemoCaseStudy } from "@/components/business-demos/demo-case-study";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ChevronDown } from "lucide-react";
import { ArchitectureDiagram } from "@/components/architecture/architecture-diagram";
import { ProjectVisual } from "@/components/projects/project-visual";
import { ReadingProgress } from "@/components/projects/reading-progress";
import { ContactCTA } from "@/components/sections/contact-cta";
import { getProject } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";
import {
  RoleEcosystemCards,
  SystemArchitectureFlow,
  KeyResultsMetrics,
  TechStackGrid,
  EngineeringPillars,
  ProjectVisualShowcase,
} from "@/components/projects/hyperlocal-case-elements";

export const dynamicParams = false;
export function generateStaticParams() {
  return workEntries.map((project) => ({ slug: project.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const demo = getBusinessDemo(slug);
  if (demo)
    return pageMetadata(
      `${demo.title} · Demo Build`,
      demo.summary,
      `/work/${slug}`,
    );
  const project = getProject(slug);
  if (!project) return { title: "Study not found" };
  if (project.slug === "hyperlocal-commerce") {
    return pageMetadata(
      "Hyperlocal Multi-Vendor Commerce & On-Demand Dispatch Platform | AJ.DEV",
      "Full-stack hyperlocal marketplace and on-demand logistics platform built with Next.js 16, TypeScript, Supabase, PostgreSQL, Razorpay and role-based access control.",
      `/work/${slug}`,
    );
  }
  return pageMetadata(
    `${project.title} — Concept Study`,
    `${project.summary} ${project.disclosure}`,
    `/work/${slug}`,
  );
}
function sectionId(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-$/, "");
}
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params,
    project = getProject(slug);
  const demo = getBusinessDemo(slug);
  if (demo) return <DemoCaseStudy demo={demo} />;
  if (!project) notFound();
  const sections = [
    ...project.sections.slice(0, 5),
    { title: "System architecture", body: "" },
    ...project.sections.slice(5),
  ];
  const next = getNextWork(slug);
  const isHyperlocal = project.slug === "hyperlocal-commerce";

  return (
    <>
      <ReadingProgress />
      <header className="case-intro shell">
        <Link href="/work" className="text-link">
          <ArrowLeft size={15} /> All systems
        </Link>
        <div className="case-heading">
          <div>
            <p className="eyebrow">{project.category}</p>
            <h1>{project.heroHeadline || project.title}</h1>
            <p>{project.summary}</p>
          </div>
          <span className="concept-tag">{project.status}</span>
        </div>
        <p className="disclosure">{project.disclosure}</p>
        <div className="case-metadata">
          <div>
            <span className="eyebrow">
              {project.role ? "Role" : "Project type"}
            </span>
            <span>{project.role || "Independent concept study"}</span>
          </div>
          <div>
            <span className="eyebrow">
              {project.timeline ? "Timeline" : "Focus"}
            </span>
            <span>{project.timeline || project.capabilities.join(" / ")}</span>
          </div>
          <div>
            <span className="eyebrow">Stack</span>
            <span>
              {isHyperlocal
                ? "Next.js 16 · TypeScript · Supabase · PostgreSQL · Razorpay"
                : project.stack.join(" · ")}
            </span>
          </div>
          {project.scope && (
            <div>
              <span className="eyebrow">Scope</span>
              <span>{project.scope}</span>
            </div>
          )}
        </div>
        <ProjectVisual kind={project.visual} />
      </header>
      <div className="case-body shell">
        <aside className="case-toc">
          <details open>
            <summary>
              Inside this study <ChevronDown size={15} />
            </summary>
            <nav aria-label="Case study sections">
              {[
                ...sections.map((section) => section.title),
                "Live application",
                "Source repository",
                "Next project",
              ].map((title, index) => (
                <a key={title} href={`#${sectionId(title)}`}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {title}
                </a>
              ))}
            </nav>
          </details>
        </aside>
        <article className="case-article">
          {sections.map((section, index) => (
            <section
              className="case-section"
              key={section.title}
              id={sectionId(section.title)}
            >
              <span className="eyebrow">
                {String(index + 1).padStart(2, "0")} /
              </span>
              <h2>{section.title}</h2>
              {section.title === "System architecture" ? (
                <>
                  <p>
                    {isHyperlocal
                      ? "Dual-pipeline dispatch and platform governance architecture connecting consumers, merchants, logistics couriers, and administrators over a unified multi-tenant database core. Select or focus a node in the interactive topology to inspect its operational role."
                      : "A proposed flow, with each component’s responsibility kept explicit. Focus or select a node to inspect its role."}
                  </p>
                  <ArchitectureDiagram {...project.architecture} />
                  {isHyperlocal && <SystemArchitectureFlow />}
                </>
              ) : (
                <>
                  {section.body && <p>{section.body}</p>}
                  {section.points && (
                    <ul>
                      {section.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                  {section.subsections && (
                    <div
                      className="case-subsections"
                      style={{ marginTop: "24px" }}
                    >
                      {section.subsections.map((sub) => (
                        <div key={sub.title} style={{ marginBottom: "20px" }}>
                          <h3
                            style={{ fontSize: "1.1rem", marginBottom: "8px" }}
                          >
                            {sub.title}
                          </h3>
                          {sub.body && <p>{sub.body}</p>}
                          {sub.points && (
                            <ul>
                              {sub.points.map((pt) => (
                                <li key={pt}>{pt}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                  {isHyperlocal && section.title === "Overview" && (
                    <ProjectVisualShowcase />
                  )}
                  {isHyperlocal &&
                    section.title ===
                      "One Platform, Four Operational Roles" && (
                      <RoleEcosystemCards />
                    )}
                  {isHyperlocal &&
                    section.title === "Engineering Behind the System" && (
                      <EngineeringPillars />
                    )}
                  {isHyperlocal &&
                    section.title === "Tech Stack Presentation" && (
                      <TechStackGrid />
                    )}
                  {isHyperlocal && section.title === "Key Results" && (
                    <KeyResultsMetrics />
                  )}
                </>
              )}
            </section>
          ))}
          <section className="case-section" id="live-application">
            <span className="eyebrow">16 /</span>
            <h2>Live application</h2>
            {project.liveUrl ? (
              <a href={project.liveUrl} className="text-link">
                Open live application <ArrowUpRight size={18} />
              </a>
            ) : (
              <p>
                {isHyperlocal
                  ? "Prepared as an investor demonstration and pilot merchant MVP. Live merchant deployments are scoped per regional cluster."
                  : "A live application has not been provided. The interface above is a synthetic concept preview."}
              </p>
            )}
          </section>
          <section className="case-section" id="source-repository">
            <span className="eyebrow">17 /</span>
            <h2>Source repository</h2>
            {project.githubUrl ? (
              <a href={project.githubUrl} className="text-link">
                View source <ArrowUpRight size={18} />
              </a>
            ) : (
              <p>
                {isHyperlocal
                  ? "Private domain repository with documented contracts, unit test suites, and Supabase migrations available for client review upon request."
                  : "A verified source repository for this study has not been published here."}
              </p>
            )}
          </section>
          <section className="case-section next-project" id="next-project">
            <span className="eyebrow">18 / Next project</span>
            <Link href={`/work/${next.slug}`}>
              <h2>{next.title}</h2>
              <ArrowUpRight size={32} />
            </Link>
            <p>{next.summary}</p>
          </section>
        </article>
      </div>
      <ContactCTA />
    </>
  );
}
