import { ArrowUpRight, MapPin } from "lucide-react";
import { PageIntro } from "@/components/ui/page-intro";
import { ContactCTA } from "@/components/sections/contact-cta";
import { EngineeringSection } from "@/components/sections/engineering-section";
import { principles } from "@/components/sections/about-section";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "About",
  "Meet Ajay S, an independent full-stack developer and product engineer in Chennai. Explore his approach to useful, maintainable business software.",
  "/about",
);
export default function AboutPage() {
  return (
    <>
      <PageIntro
        number="03"
        label="About Ajay"
        title="Think in systems."
        accent="Build for people."
        description="I’m Ajay S, a full-stack developer and product engineer in Chennai, working across interfaces, backend services, data, and automation."
      />
      <section className="shell about-page-content">
        <div className="identity-panel">
          <div className="large-initial">
            as<span>.</span>
          </div>
          <div>
            <h2>Ajay S</h2>
            <p>
              Full-Stack Developer
              <br />& Product Engineer
            </p>
            <span>
              <MapPin size={15} /> Chennai, India
            </span>
          </div>
        </div>
        <div className="about-story">
          <p className="eyebrow">Engineer behind the systems</p>
          <h2>
            A good interface is
            <br />
            only the beginning.
          </h2>
          <p>
            A useful digital product connects what a customer needs with what a
            business needs to do next. That can mean a clearer enquiry journey,
            a shared operations workspace, or an integration that removes a
            repetitive handoff.
          </p>
          <p>
            My focus is the complete path: understanding the requirement,
            shaping the user flow, building the application, and preparing it
            for deployment and future changes.
          </p>
          <p>
            I’m interested in full-stack product development, internal tools,
            workflow automation, and carefully scoped AI integrations. Remote
            collaboration and freelance project work are central to this
            practice.
          </p>
          <div className="button-group">
            <a className="text-link" href={site.github}>
              GitHub <ArrowUpRight size={16} />
            </a>
            <a className="text-link" href={site.linkedin}>
              LinkedIn <ArrowUpRight size={16} />
            </a>
            {site.resume && (
              <a className="text-link" href={site.resume}>
                Resume <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>
      </section>
      <section className="section shell">
        <p className="eyebrow">How I approach the work</p>
        <h2>
          Practical principles.
          <br />
          <span className="muted">Visible in the product.</span>
        </h2>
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
      <EngineeringSection />
      <ContactCTA />
    </>
  );
}
