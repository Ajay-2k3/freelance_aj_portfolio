import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/content";
import { ProjectVisual } from "./project-visual";
export function ProjectPanel({ project }: { project: Project }) {
  return (
    <article className="project-panel">
      <Link
        className="project-visual-link"
        href={`/work/${project.slug}`}
        aria-label={`Explore ${project.title} concept study`}
      >
        <ProjectVisual kind={project.visual} />
        <span className="project-hover-arrow" aria-hidden="true">
          <ArrowUpRight />
        </span>
      </Link>
      <div className="project-info">
        <div className="project-meta">
          <span className="eyebrow">{project.category}</span>
          <span className="concept-tag">{project.status}</span>
        </div>
        <h3>
          <Link href={`/work/${project.slug}`}>{project.title}</Link>
        </h3>
        <p className="project-summary">{project.summary}</p>
        <dl className="project-problem">
          <div>
            <dt>Problem</dt>
            <dd>{project.problem}</dd>
          </div>
          <div>
            <dt>Approach</dt>
            <dd>{project.solution}</dd>
          </div>
        </dl>
        <div className="tech-chips">
          {project.stack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
        <div className="project-links">
          <Link className="text-link" href={`/work/${project.slug}`}>
            Explore Case Study <ArrowUpRight size={16} />
          </Link>
          {project.liveUrl && (
            <a className="text-link" href={project.liveUrl}>
              Live Product <ArrowUpRight size={16} />
            </a>
          )}
          {project.githubUrl && (
            <a className="text-link" href={project.githubUrl}>
              Source <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
