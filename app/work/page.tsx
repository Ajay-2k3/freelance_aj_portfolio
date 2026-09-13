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
export default function WorkPage() {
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
          These are concept studies based on the project brief. They demonstrate
          proposed approaches; client engagements, deployments, and results are
          not claimed.
        </p>
        <ProjectExplorer projects={projects} />
      </section>
      <ContactCTA />
    </>
  );
}
