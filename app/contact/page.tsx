import { ArrowUpRight, ArrowRight } from "lucide-react";
import { PageIntro } from "@/components/ui/page-intro";
import { ContactForm } from "@/components/sections/contact-form";
import { CopyEmail } from "@/components/ui/copy-email";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
export const dynamic = "force-dynamic";
export const metadata = pageMetadata(
  "Start a Project",
  "Tell Ajay what you’re building. Share a project brief for a website, full-stack application, automation, or product improvement.",
  "/contact",
);
export default function ContactPage() {
  return (
    <>
      <PageIntro
        number="04"
        label="Start a conversation"
        title="Tell me what"
        accent="you’re building."
        description="A product idea. A workflow that needs fixing. A website ready for its next chapter. Start with what you know."
      />
      <section className="contact-layout shell">
        <aside className="contact-sidebar">
          <p className="eyebrow">Prefer a direct conversation?</p>
          <CopyEmail email={site.email} />
          <div className="contact-location">
            <span className="status-dot" />
            <p>
              Based in Chennai, India.
              <br />
              Open to remote collaboration.
            </p>
          </div>
          <div className="contact-next">
            <h2>What happens next</h2>
            <ol>
              <li>
                <span>01</span>
                <p>You share the problem and context.</p>
              </li>
              <li>
                <span>02</span>
                <p>We discuss the requirements and fit.</p>
              </li>
              <li>
                <span>03</span>
                <p>We agree on a scope before building.</p>
              </li>
            </ol>
          </div>
          <div className="contact-social">
            <a className="text-link" href={site.github}>
              GitHub <ArrowUpRight size={16} />
            </a>
            <a className="text-link" href={site.linkedin}>
              LinkedIn <ArrowUpRight size={16} />
            </a>
          </div>
          <p className="small-copy">
            Not sure about the scope yet?
            <br />
            That’s a valid starting point.{" "}
            <ArrowRight size={14} className="inline-arrow" />
          </p>
        </aside>
        <ContactForm
          email={site.email}
          directDelivery={Boolean(
            process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL,
          )}
        />
      </section>
    </>
  );
}
