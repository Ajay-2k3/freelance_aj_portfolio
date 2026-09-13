import { projects } from "./projects";
import { businessDemos } from "./business-demos";

export const workEntries = [...businessDemos, ...projects].map(
  ({ slug, title, summary }) => ({ slug, title, summary }),
);
export const getNextWork = (slug: string) =>
  workEntries[
    (workEntries.findIndex((entry) => entry.slug === slug) + 1) %
      workEntries.length
  ];
export const workFilters = [
  { id: "all", label: "All" },
  { id: "business-websites", label: "Business Websites" },
  { id: "web-applications", label: "Web Applications" },
  { id: "automation", label: "Automation" },
  { id: "ai-projects", label: "AI Projects" },
];
