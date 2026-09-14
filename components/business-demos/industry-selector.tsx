"use client";
import { useId, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  businessDemos,
  businessIndustries,
  plannedIndustries,
} from "@/data/business-demos";
import { WebsitePreview } from "./website-preview";
import { IndustryIcon } from "./industry-icon";

export function IndustrySelector() {
  const [selected, setSelected] = useState(
    businessDemos[0]?.industryId || "other",
  );
  const id = useId();
  const [selectedDemo, setSelectedDemo] = useState("");
  const available = businessDemos.filter(
    (demo) => demo.industryId === selected,
  );
  const active =
    available.find((demo) => demo.slug === selectedDemo) || available[0];
  const options = [
    ...businessIndustries.map((demo) => ({
      id: demo.industryId,
      label: demo.shortTitle,
    })),
    ...plannedIndustries.filter(
      (industry) =>
        !businessDemos.some((demo) => demo.industryId === industry.id),
    ),
    { id: "other", label: "Other" },
  ];
  return (
    <section
      className="section shell industry-selector"
      aria-labelledby="choose-industry-title"
    >
      <p className="eyebrow">YOUR BUSINESS / YOUR WEBSITE</p>
      <h2 id="choose-industry-title">
        What type of business
        <br />
        <span className="muted">do you run?</span>
      </h2>
      <div
        className="industry-options"
        role="group"
        aria-label="Choose your industry"
      >
        {options.map((option) => (
          <button
            type="button"
            key={option.id}
            aria-pressed={selected === option.id}
            aria-controls={id}
            onClick={() => setSelected(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {active
          ? `${active.industryLabel} demo selected.`
          : `${options.find((option) => option.id === selected)?.label}: a tailored project can be discussed.`}
      </p>
      <div
        id={id}
        className={`industry-selection ${active ? "" : "industry-unbuilt"}`}
      >
        {active ? (
          <>
            <div>
              <IndustryIcon name={active.icon} size={36} />
              <span className="concept-tag">Demo Build</span>
              <h3>{active.title}</h3>
              {available.length > 1 && (
                <div
                  className="industry-options"
                  role="group"
                  aria-label="Choose a demo for this industry"
                >
                  {available.map((demo) => (
                    <button
                      type="button"
                      key={demo.slug}
                      aria-pressed={active.slug === demo.slug}
                      onClick={() => setSelectedDemo(demo.slug)}
                    >
                      {demo.shortTitle}
                    </button>
                  ))}
                </div>
              )}
              <p>Designed around:</p>
              <ul>
                {active.designedAround.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link
                className="text-link"
                href={active.liveUrl || `/work/${active.slug}#demo`}
                target={active.liveUrl ? "_blank" : undefined}
                rel={active.liveUrl ? "noopener noreferrer" : undefined}
              >
                View {active.shortTitle} Demo <ArrowUpRight size={17} />
              </Link>
            </div>
            <WebsitePreview key={active.slug} demo={active} />
          </>
        ) : (
          <div>
            <span className="eyebrow">A NEW BUSINESS / A NEW BRIEF</span>
            <h3>Need a website for this industry?</h3>
            <p>I can design a solution around your business.</p>
            <p>No demo is available for this industry yet.</p>
            <Link
              className="button primary"
              href={`/contact?type=Business%20Website&industry=${encodeURIComponent(options.find((option) => option.id === selected)?.label || "Other")}`}
            >
              Discuss Your Project <ArrowUpRight size={17} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
