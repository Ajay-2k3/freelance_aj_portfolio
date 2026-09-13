import { AnimatedText } from "@/components/animation/animated-text";
import Link from "next/link";
import { ArrowUpRight, Braces } from "lucide-react";
export const principles = [
  {
    title: "End-to-end development",
    body: "One engineering workflow across frontend, backend, data, and deployment.",
  },
  {
    title: "Business before technology",
    body: "Each technical choice should answer a real product requirement.",
  },
  {
    title: "Built for real users",
    body: "Loading, errors, accessibility, and mobile use are part of the product.",
  },
  {
    title: "Maintainable foundations",
    body: "Clear structure and documentation make the next change easier.",
  },
];
export function AboutSection() {
  return (
    <section className="section shell about-section">
      <div className="about-mark" aria-hidden="true">
        <span className="eyebrow">THE PERSON BEHIND THE PROCESS</span>
        <span className="large-initial">
          as<span>.</span>
        </span>
        <div>
          <Braces size={20} />
          <span>Independent by design.</span>
        </div>
      </div>
      <div className="about-copy">
        <p className="eyebrow">06 / A little about me</p>
        <h2>
          <AnimatedText text="Engineer behind" />
          <br />
          <AnimatedText text="the systems." className="muted" delay={0.12} />
        </h2>
        <p>
          I’m Ajay, a full-stack developer and product engineer based in
          Chennai. I focus on useful products: clear interfaces, reliable
          business logic, and the connections that make them work together.
        </p>
        <p>
          I work with businesses and teams on websites, applications, internal
          tools, and automation, from the first requirement through deployment.
        </p>
        <div className="about-facts">
          <span>Chennai, India</span>
          <span>Remote collaboration</span>
          <span>Freelance projects</span>
        </div>
        <Link className="text-link" href="/about">
          More About Me <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  );
}
