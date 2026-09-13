"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";
export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email copied");
    } catch {
      setStatus("Copy unavailable. Select the email address to copy it.");
    }
  }
  return (
    <div className="copy-email">
      <a href={`mailto:${email}`}>{email}</a>
      <button
        type="button"
        onClick={copy}
        className="icon-button"
        aria-label="Copy email address"
      >
        {status === "Email copied" ? <Check size={17} /> : <Copy size={17} />}
      </button>
      <span role="status">{status}</span>
    </div>
  );
}
