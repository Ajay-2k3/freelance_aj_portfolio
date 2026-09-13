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
  return project
    ? pageMetadata(
        `${project.title} — Concept Study`,
        `${project.summary} ${project.disclosure}`,
        `/work/${slug}`,
      )
    : { title: "Study not found" };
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
            <h1>{project.title}</h1>
            <p>{project.summary}</p>
          </div>
          <span className="concept-tag">{project.status}</span>
        </div>
        <p className="disclosure">{project.disclosure}</p>
        <div className="case-metadata">
          <div>
            <span className="eyebrow">Project type</span>
            <span>Independent concept study</span>
          </div>
          <div>
            <span className="eyebrow">Focus</span>
            <span>{project.capabilities.join(" / ")}</span>
          </div>
          <div>
            <span className="eyebrow">Proposed stack</span>
            <span>{project.stack.join(" · ")}</span>
          </div>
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
                    A proposed flow, with each component’s responsibility kept
                    explicit. Focus or select a node to inspect its role.
                  </p>
                  <ArchitectureDiagram {...project.architecture} />
                </>
              ) : (
                <>
                  <p>{section.body}</p>
                  {section.points && (
                    <ul>
                      {section.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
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
                A live application has not been provided. The interface above is
                a synthetic concept preview.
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
                A verified source repository for this study has not been
                published here.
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
