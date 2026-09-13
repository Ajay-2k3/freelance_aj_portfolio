import { businessDemos } from "@/data/business-demos";
import { AnimatedText } from "@/components/animation/animated-text";
import Link from "next/link";
import { ArrowUpRight, Braces, Globe, Sparkles, Workflow } from "lucide-react";
import { services } from "@/data/services";
import { Reveal } from "@/components/animation/reveal";
const icons = [Globe, Braces, Workflow, Sparkles];
export function ServicesSection() {
  return (
    <section id="services" className="section shell">
      <div className="section-heading">
        <div>
          <p className="eyebrow">01 / What I can build for your business</p>
          <h2>
            <AnimatedText text="What can we" />
            <br />
            <AnimatedText
              text="build together?"
              className="muted"
              delay={0.12}
            />
          </h2>
        </div>
        <p>
          Choose the outcome your business needs.
          <br />
          The technology comes afterward.
        </p>
      </div>
      <div className="services-grid">
        {services.map((service, index) => {
          const Icon = icons[index];
          return (
            <Reveal key={service.id} delay={index * 0.05}>
              <article className="service-item">
                <div className="service-top">
                  <span className="eyebrow">/{service.number}</span>
                  <Icon size={25} strokeWidth={1.3} />
                </div>
                <h3>
                  <Link href={`/services#${service.id}`}>{service.title}</Link>
                </h3>
                <p>{service.description}</p>
                {service.id === "websites" && (
                  <div className="service-demo-examples">
                    <span className="eyebrow">See examples</span>
                    {businessDemos.map((demo) => (
                      <Link
                        className="text-link"
                        key={demo.slug}
                        href={`/work/${demo.slug}`}
                      >
                        {demo.shortTitle} <ArrowUpRight size={14} />
                      </Link>
                    ))}
                  </div>
                )}
                <Link className="text-link" href={`/services#${service.id}`}>
                  Explore solution <ArrowUpRight size={16} />
                </Link>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
