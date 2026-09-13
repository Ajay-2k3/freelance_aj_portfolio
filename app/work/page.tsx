import { workFilters } from "@/data/work";
import { ProjectExplorer } from "@/components/projects/project-explorer";
import { ContactCTA } from "@/components/sections/contact-cta";
import { PageIntro } from "@/components/ui/page-intro";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Selected Systems",
  "Explore Ajay’s concept studies across websites, operations platforms, automation, and data products. Proposed architecture is clearly distinguished from verified results.",
  "/work",
);
export default async function WorkPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const initialFilter = workFilters.some((item) => item.id === category)
    ? category!
    : "all";
  return (
    <>
      <PageIntro
        number="01"
        label="Selected Systems"
        title="The thinking."
        accent="The whole system."
        description="A closer look at business problems, product decisions, and the architecture that connects them."
      />
      <section className="work-content shell" aria-label="Project explorer">
        <p className="disclosure">
          Business website demos show independent builds. System concept studies
          describe proposed architecture. Neither category represents paid
          client work or measured business results.
        </p>
        <ProjectExplorer
          key={initialFilter}
          projects={projects}
          initialFilter={initialFilter}
        />
      </section>
      <ContactCTA />
    </>
  );
}
