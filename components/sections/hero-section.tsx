import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ArchitectureDiagram } from "@/components/architecture/architecture-diagram";
import { heroArchitecture } from "@/data/architecture";
import { Reveal } from "@/components/animation/reveal";
import { Magnetic } from "@/components/animation/magnetic";
export function HeroSection() {
  return (
    <>
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <Reveal>
            <p className="eyebrow">
              <span className="status-dot" /> Full-stack product engineer ·
              Chennai
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 id="hero-title">
              I build digital
              <br />
              <span className="accent-text">systems</span> that
              <br />
              move businesses
              <br className="desktop-break" /> forward.
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="hero-description">
              Websites, applications, and automation.
              <br className="desktop-break" /> From the first business problem
              to the final deployment.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="button-group">
              <Magnetic>
                <Link className="button primary" href="/contact">
                  Start a Project <ArrowUpRight size={18} />
                </Link>
              </Magnetic>
              <Link className="button text-button" href="/work">
                Explore My Work <ArrowUpRight size={18} />
              </Link>
            </div>
          </Reveal>
          <p className="availability">
            <span className="status-dot" /> Available for selected freelance
            projects
          </p>
        </div>
        <div className="hero-visual">
          <div className="diagram-caption">
            <span>FIG. 01 — THE CONNECTED BUSINESS</span>
            <span className="crosshair">+</span>
          </div>
          <ArchitectureDiagram
            nodes={heroArchitecture.nodes}
            connections={heroArchitecture.connections}
            hero
          />
          <div className="diagram-caption">
            <span>ONE PROBLEM. ONE CONNECTED SYSTEM.</span>
            <span>01 / 01</span>
          </div>
        </div>
        <div className="hero-bottom">
          <span>Strategy → Design → Engineering → Launch</span>
          <a href="#services">
            Explore what’s possible <ArrowDown size={15} />
          </a>
        </div>
      </section>
      <div className="outcome-strip">
        <div className="shell">
          {[
            "Lead generation",
            "Operational automation",
            "Custom business tools",
            "AI-enabled products",
          ].map((item) => (
            <span key={item}>
              <span className="strip-mark">+</span>
              {item}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
