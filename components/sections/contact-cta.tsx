import { AnimatedText } from "@/components/animation/animated-text";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
export function ContactCTA() {
  return (
    <section className="contact-cta shell">
      <div className="cta-top">
        <span className="eyebrow">LET’S CONNECT THE DOTS</span>
        <span className="cta-cross">+</span>
      </div>
      <div className="cta-content">
        <h2>
          <AnimatedText text="Have a problem" />
          <br />
          <AnimatedText text="worth" delay={0.12} />{" "}
          <AnimatedText text="solving?" className="cta-accent" delay={0.18} />
        </h2>
        <div>
          <p>
            Tell me what you’re trying to build, automate, or improve. Let’s
            turn it into a practical technical solution.
          </p>
          <div className="button-group">
            <Link href="/contact" className="button primary">
              Start a Project <ArrowUpRight size={18} />
            </Link>
            <a className="button cta-email" href={`mailto:${site.email}`}>
              Email Me <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </div>
      <div className="cta-bottom">
        <span>Good systems start with a conversation.</span>
        <span>CHENNAI ↔ EVERYWHERE</span>
      </div>
    </section>
  );
}
