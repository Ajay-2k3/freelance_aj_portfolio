"use client";
import { useId, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { BusinessDemo } from "@/types/business-demo";

export function WebsitePreview({
  demo,
  link = true,
}: {
  demo: BusinessDemo;
  link?: boolean;
}) {
  const [device, setDevice] = useState<"desktop" | "mobile" | null>(null);
  const id = useId();
  const frames = (
    <>
      <div className="browser-frame">
        <div className="browser-toolbar">
          <span className="browser-lights" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>{demo.shortTitle} / demo website</span>
          <ArrowUpRight size={12} aria-hidden="true" />
        </div>
        <div className="browser-viewport">
          <Image
            className="website-capture"
            src={demo.desktopImage}
            alt={`${demo.title}: desktop website preview`}
            width={1440}
            height={1080}
            sizes="(max-width: 768px) 90vw, 60vw"
          />
        </div>
      </div>
      <div className="phone-frame">
        <div className="phone-speaker" aria-hidden="true" />
        <div className="phone-viewport">
          <Image
            className="website-capture"
            src={demo.mobileImage}
            alt={`${demo.title}: mobile website preview`}
            width={390}
            height={1100}
            sizes="(max-width: 768px) 270px, 180px"
          />
        </div>
        <div className="phone-home" aria-hidden="true" />
      </div>
    </>
  );
  return (
    <figure
      className={`website-preview preview-${demo.tone}`}
      data-device={device || "auto"}
    >
      <div
        className="preview-controls"
        role="group"
        aria-label={`Preview device for ${demo.title}`}
      >
        <span>VIEWPORT</span>
        {(["desktop", "mobile"] as const).map((item) => (
          <button
            key={item}
            type="button"
            className={`device-${item}`}
            aria-pressed={
              device === item || (device === null && item === "mobile")
            }
            aria-controls={id}
            onClick={() => setDevice(item)}
          >
            {item === "desktop" ? "Desktop" : "Mobile"}
          </button>
        ))}
      </div>
      <div className="preview-stage" id={id}>
        {link ? (
          <a
            className="preview-open"
            href={demo.liveUrl || `/work/${demo.slug}#demo`}
            target={demo.liveUrl ? "_blank" : undefined}
            rel={demo.liveUrl ? "noopener noreferrer" : undefined}
            aria-label={`${demo.liveUrl ? "Open live website" : "View website demo"}: ${demo.title}`}
          >
            {frames}
            <span className="preview-open-label">
              {demo.liveUrl ? "Open Live Website" : "Explore Website Demo"}
              <ArrowUpRight size={18} />
            </span>
          </a>
        ) : (
          <div className="preview-open">{frames}</div>
        )}
      </div>
      <figcaption>Demo Build · Desktop + mobile experience</figcaption>
    </figure>
  );
}
