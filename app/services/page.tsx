import { businessDemos } from "@/data/business-demos";
import Link from "next/link";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { PageIntro } from "@/components/ui/page-intro";
import { ContactCTA } from "@/components/sections/contact-cta";
import { services } from "@/data/services";
import { getProject } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Services",
  "Business websites, full-stack applications, workflow automation, and scoped AI prototypes. Explore outcomes, deliverables, and related concept studies.",
  "/services",
);
export default function ServicesPage() {
  return (
    <>
      <PageIntro
        number="02"
        label="Services"
        title="Start with the problem."
        accent="Build what matters."
        description="A focused website. A tool your team actually uses. A workflow that stops eating into your day. Choose the outcome; we’ll define the system."
      />
      <section className="shell service-details" aria-label="Service packages">
        {services.map((service) => (
          <article className="service-detail" key={service.id} id={service.id}>
            <div>
              <p className="eyebrow">
                /{service.number} — {service.title}
              </p>
              <h2>{service.shortTitle}</h2>
              <p>{service.description}</p>
              <p className="service-audience">
                For{" "}
                {service.audience.charAt(0).toLowerCase() +
                  service.audience.slice(1)}
              </p>
              <Link
                className="button primary"
                href={`/contact?type=${encodeURIComponent(service.type)}`}
              >
                Discuss this project <ArrowUpRight size={17} />
              </Link>
            </div>
            <div className="service-scope">
              <span className="eyebrow">What the scope can include</span>
              <ul>
                {service.features.map((feature) => (
                  <li key={feature}>
                    <Check size={16} />
                    {feature}
                  </li>
                ))}
              </ul>
              <h3>The handoff</h3>
              <p>{service.deliverables}</p>
              <div className="related-study">
                {service.id === "websites" && (
                  <div className="service-demo-examples">
                    <span className="eyebrow">See examples</span>
                    {businessDemos.map((demo) => (
                      <Link
                        key={demo.slug}
                        className="text-link"
                        href={`/work/${demo.slug}`}
                      >
                        {demo.shortTitle} <ArrowUpRight size={16} />
                      </Link>
                    ))}
                  </div>
                )}
                <span className="eyebrow">Related concept study</span>
                <Link className="text-link" href={`/work/${service.project}`}>
                  {getProject(service.project)?.shortTitle}{" "}
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>
      <section className="section shell services-faq">
        <div>
          <p className="eyebrow">Before we begin</p>
          <h2>
            Clear expectations.
            <br />
            <span className="muted">Fewer surprises.</span>
          </h2>
        </div>
        <div>
          {[
            {
              question: "How is a project priced?",
              answer:
                "Price follows scope. We first agree on the problem, deliverables, integrations, and constraints, then define a proposal. No fixed price or timeline is implied by the packages above.",
            },
            {
              question: "Can you improve an existing product?",
              answer:
                "Yes. An initial review can identify the specific workflow, interface, or integration that needs attention. Access requirements and the existing codebase are part of the scope discussion.",
            },
            {
              question: "What happens after launch?",
              answer:
                "Documentation and an agreed handoff are part of the project scope. Ongoing maintenance, monitoring, and new features can be scoped separately.",
            },
            {
              question: "Do I need to know the technology?",
              answer:
                "No. A useful starting point is the task your customer or team needs to complete, what is difficult today, and what a successful outcome would look like.",
            },
          ].map((item) => (
            <details key={item.question}>
              <summary>
                {item.question}
                <Plus size={18} />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
