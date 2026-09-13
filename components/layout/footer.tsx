import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import { ThemeToggle } from "./theme-toggle";
export function Footer() {
  return (
    <footer className="site-footer shell">
      <div className="footer-top">
        <div>
          <Link className="wordmark" href="/">
            AJAY<span>.</span>
          </Link>
          <p>
            Independent engineer.
            <br />
            Connected thinking. Useful products.
          </p>
        </div>
        <nav aria-label="Footer navigation">
          {["Work", "Services", "About", "Contact"].map((label) => (
            <Link key={label} href={`/${label.toLowerCase()}`}>
              {label} <ArrowUpRight size={14} />
            </Link>
          ))}
        </nav>
        <div className="footer-links">
          <a href={site.github}>
            GitHub <ArrowUpRight size={14} />
          </a>
          <a href={site.linkedin}>
            LinkedIn <ArrowUpRight size={14} />
          </a>
          {site.resume && (
            <a href={site.resume}>
              Resume <ArrowUpRight size={14} />
            </a>
          )}
          <a href={`mailto:${site.email}`}>
            Email <ArrowUpRight size={14} />
          </a>
          <span className="eyebrow">Chennai, India · Remote collaboration</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} Ajay S. Designed & engineered by Ajay S.
        </span>
        <span>
          Systems that convert <ThemeToggle />
        </span>
      </div>
    </footer>
  );
}
