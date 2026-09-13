"use client";
import { businessDemos, plannedIndustries } from "@/data/business-demos";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { m } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  LoaderCircle,
} from "lucide-react";
import {
  budgetRanges,
  contactSchema,
  formatBrief,
  projectTypes,
  timelines,
  type ContactValues,
} from "@/lib/contact-schema";

export function ContactForm({
  email,
  directDelivery,
}: {
  email: string;
  directDelivery: boolean;
}) {
  const [stage, setStage] = useState<"form" | "prepared" | "received">("form");
  const [error, setError] = useState(""),
    [copyStatus, setCopyStatus] = useState("");
  const [brief, setBrief] = useState("");
  const statusHeading = useRef<HTMLHeadingElement>(null);
  const pendingRequest = useRef({ payload: "", key: "" });
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      projectType: "Business Website",
      budget: "Not sure yet",
      timeline: "Flexible / exploring",
      description: "",
      website: "",
    },
  });
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const type = params.get("type");
    const industry = params.get("industry");
    const industries = [
      ...businessDemos.map((demo) => demo.industryLabel),
      ...plannedIndustries.map((item) => item.label),
      "Other",
    ];
    if (industry && industries.includes(industry)) {
      setValue(
        "description",
        `I would like a website for my ${industry} business.\n\nMy goals and requirements: `,
      );
    }
    if (projectTypes.includes(type as ContactValues["projectType"]))
      setValue("projectType", type as ContactValues["projectType"]);
  }, [setValue]);
  useEffect(() => {
    if (stage !== "form") statusHeading.current?.focus();
  }, [stage]);
  async function submit(values: ContactValues) {
    setError("");
    setBrief(formatBrief(values));
    if (!directDelivery) {
      setStage("prepared");
      return;
    }
    const payload = JSON.stringify(values);
    if (pendingRequest.current.payload !== payload)
      pendingRequest.current = { payload, key: crypto.randomUUID() };
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": pendingRequest.current.key,
        },
        body: payload,
        signal: AbortSignal.timeout(16_000),
      });
      const result = await response.json();
      if (!response.ok || result.received !== true) {
        setError(
          result.error ||
            "Delivery could not be confirmed. Your brief has not been cleared.",
        );
        return;
      }
      setStage("received");
    } catch {
      setError(
        "Delivery could not be confirmed. Your brief is still here. Retry or prepare an email instead.",
      );
    }
  }
  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(brief);
      setCopyStatus("Brief copied.");
    } catch {
      setCopyStatus("Copy is unavailable. Download your brief instead.");
    }
  }
  function download() {
    const url = URL.createObjectURL(
      new Blob([brief], { type: "text/plain;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "project-brief.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  if (stage !== "form")
    return (
      <m.div
        className="form-success"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <span className="success-icon">
          <Check size={28} />
        </span>
        <p className="eyebrow">
          {stage === "received" ? "A new connection" : "One last step"}
        </p>
        <h2 ref={statusHeading} tabIndex={-1}>
          {stage === "received" ? "Request received." : "Your brief is ready."}
        </h2>
        <p>
          {stage === "received"
            ? "Thanks. Your project brief has been submitted. Ajay has your contact information and project details."
            : "Your brief has not been sent. Open it in your email app, review it, and send it to Ajay."}
        </p>
        {stage === "prepared" && (
          <>
            <a
              className="button primary"
              href={`mailto:${email}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(brief)}`}
            >
              Open email draft <ArrowUpRight size={18} />
            </a>
            <details className="brief-preview">
              <summary>Review your brief</summary>
              <pre>{brief}</pre>
            </details>
            <p className="small-copy">
              If your email app does not open, copy or download the brief and
              email it to <a href={`mailto:${email}`}>{email}</a>.
            </p>
          </>
        )}
        <div className="button-group">
          <button type="button" className="button" onClick={copyBrief}>
            <Copy size={15} /> Copy brief
          </button>
          <button type="button" className="button" onClick={download}>
            <Download size={15} /> Download
          </button>
        </div>
        <p role="status" className="small-copy">
          {copyStatus}
        </p>
        <button
          type="button"
          className="text-link"
          onClick={() => {
            if (stage === "received") {
              reset();
              pendingRequest.current = { payload: "", key: "" };
              setBrief("");
              setCopyStatus("");
            }
            setStage("form");
            setError("");
          }}
        >
          {stage === "received" ? "Write another enquiry" : "Edit brief"}
        </button>
      </m.div>
    );
  const described = (name: keyof ContactValues) =>
    errors[name] ? `${name}-error` : undefined;
  const errorFor = (name: keyof ContactValues) =>
    errors[name] ? (
      <m.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="field-error"
        id={`${name}-error`}
      >
        {errors[name]?.message}
      </m.p>
    ) : null;
  return (
    <form
      className="project-form"
      noValidate
      onSubmit={(event) => {
        void handleSubmit(submit)(event);
      }}
      aria-label="Project enquiry"
    >
      <div className="form-heading">
        <span className="eyebrow">01 / The introduction</span>
        <span className="small-copy">* Required fields</span>
      </div>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">Your name *</label>
          <input
            id="name"
            autoComplete="name"
            placeholder="How should I address you?"
            maxLength={100}
            {...register("name")}
            aria-invalid={!!errors.name}
            aria-describedby={described("name")}
          />
          {errorFor("name")}
        </div>
        <div className="field">
          <label htmlFor="company">
            Company / business <span>(optional)</span>
          </label>
          <input
            id="company"
            autoComplete="organization"
            placeholder="Your business or team"
            maxLength={150}
            {...register("company")}
            aria-invalid={!!errors.company}
            aria-describedby={described("company")}
          />
          {errorFor("company")}
        </div>
        <div className="field full">
          <label htmlFor="email">Email address *</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            maxLength={254}
            {...register("email")}
            aria-invalid={!!errors.email}
            aria-describedby={described("email")}
          />
          {errorFor("email")}
        </div>
      </div>
      <div className="form-heading">
        <span className="eyebrow">02 / The possibility</span>
      </div>
      <div className="form-grid">
        <div className="field full">
          <label htmlFor="projectType">What are you looking to build? *</label>
          <select
            id="projectType"
            {...register("projectType")}
            aria-invalid={!!errors.projectType}
            aria-describedby={described("projectType")}
          >
            {projectTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
          {errorFor("projectType")}
        </div>
        <div className="field">
          <label htmlFor="budget">Budget range</label>
          <select id="budget" {...register("budget")}>
            {budgetRanges.map((range) => (
              <option key={range}>{range}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="timeline">Target timeline</label>
          <select id="timeline" {...register("timeline")}>
            {timelines.map((timeline) => (
              <option key={timeline}>{timeline}</option>
            ))}
          </select>
        </div>
        <div className="field full">
          <label htmlFor="description">Tell me about the project *</label>
          <textarea
            id="description"
            rows={6}
            maxLength={5000}
            placeholder="What’s the problem, who is it for, and what would a useful outcome look like?"
            {...register("description")}
            aria-invalid={!!errors.description}
            aria-describedby={
              errors.description
                ? "description-error description-hint"
                : "description-hint"
            }
          />
          <span id="description-hint" className="small-copy">
            A rough idea is enough. 30–5,000 characters.
          </span>
          {errorFor("description")}
        </div>
      </div>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input
          id="website"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>
      {error && (
        <div className="form-error" role="alert">
          <p>{error}</p>
          <button
            className="text-link"
            type="button"
            onClick={() => setStage("prepared")}
          >
            Prepare email instead <ArrowUpRight size={15} />
          </button>
        </div>
      )}
      <div className="form-submit">
        <button
          className="button primary"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <LoaderCircle className="spinner" size={17} /> Sending brief…
            </>
          ) : (
            <>
              {directDelivery ? "Send project brief" : "Prepare email brief"}
              <ArrowUpRight size={18} />
            </>
          )}
        </button>
        <p>
          {directDelivery
            ? "Your details are sent to Ajay to discuss this enquiry."
            : "Next: review the brief and send it from your email app. Nothing is submitted automatically."}
        </p>
      </div>
      <p className="privacy-note">
        Please share only the information needed to discuss the project. Avoid
        passwords, private customer records, and other sensitive data.
      </p>
    </form>
  );
}
