"use client";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ProjectPanel } from "./project-panel";
import type { Project } from "@/types/content";
const filters = [
  "All systems",
  "Frontend",
  "Backend",
  "Database",
  "Automation",
  "AI",
  "Performance",
];
export function ProjectExplorer({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState("All systems");
  const visible =
    filter === "All systems"
      ? projects
      : projects.filter((project) => project.capabilities.includes(filter));
  return (
    <>
      <div
        className="project-filters"
        role="group"
        aria-label="Filter projects by capability"
      >
        {filters.map((item) => (
          <button
            type="button"
            key={item}
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <p className="filter-count" role="status">
        {visible.length} {visible.length === 1 ? "study" : "studies"}
        {filter === "All systems"
          ? " / all capabilities"
          : ` / ${filter.toLowerCase()}`}
      </p>
      <div className="project-list">
        {visible.map((project) => (
          <ProjectPanel project={project} key={project.slug} />
        ))}
      </div>
      {!visible.length && (
        <div className="empty-state">
          <span className="eyebrow">No published evidence yet</span>
          <h3>No studies for this capability.</h3>
          <p>
            Performance results will appear when a verified benchmark is
            available.
          </p>
          <button
            type="button"
            className="text-link"
            onClick={() => setFilter("All systems")}
          >
            View all studies <ArrowUpRight size={18} />
          </button>
        </div>
      )}
    </>
  );
}
