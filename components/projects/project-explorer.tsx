"use client";
import { useState } from "react";
import { ProjectPanel } from "./project-panel";
import { DemoPanel } from "@/components/business-demos/demo-panel";
import { businessDemos } from "@/data/business-demos";
import { workFilters } from "@/data/work";
import type { Project } from "@/types/content";
export function ProjectExplorer({
  projects,
  initialFilter = "all",
}: {
  projects: Project[];
  initialFilter?: string;
}) {
  const [filter, setFilter] = useState(initialFilter);
  const demos = ["all", "business-websites"].includes(filter)
    ? businessDemos
    : [];
  const visible =
    filter === "business-websites"
      ? []
      : filter === "automation"
        ? projects.filter((project) =>
            project.capabilities.includes("Automation"),
          )
        : filter === "ai-projects"
          ? projects.filter((project) => project.capabilities.includes("AI"))
          : projects;
  const count = demos.length + visible.length;
  function select(value: string) {
    setFilter(value);
    window.history.replaceState(
      null,
      "",
      value === "all" ? "/work" : `/work?category=${value}`,
    );
  }
  return (
    <>
      <div
        className="project-filters"
        role="group"
        aria-label="Filter projects by category"
      >
        {workFilters.map((item) => (
          <button
            type="button"
            key={item.id}
            aria-pressed={filter === item.id}
            onClick={() => select(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <p className="filter-count" role="status">
        {count} {count === 1 ? "project" : "projects"} /{" "}
        {workFilters.find((item) => item.id === filter)?.label}
      </p>
      {!!demos.length && (
        <div
          className="business-demo-list work-demo-list"
          aria-label="Business Website Demos"
        >
          {demos.map((demo, index) => (
            <DemoPanel
              key={demo.slug}
              demo={demo}
              index={index}
              journey={false}
            />
          ))}
        </div>
      )}
      {!!visible.length && (
        <div className="project-list">
          {visible.map((project) => (
            <ProjectPanel project={project} key={project.slug} />
          ))}
        </div>
      )}
      {!count && (
        <div className="empty-state">
          <h3>No projects in this category yet.</h3>
          <p>New work will appear here when a demo is available.</p>
          <button
            type="button"
            className="text-link"
            onClick={() => select("all")}
          >
            View all projects
          </button>
        </div>
      )}
    </>
  );
}
