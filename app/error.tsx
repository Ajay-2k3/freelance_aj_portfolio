"use client";
import Link from "next/link";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="section shell error-page">
      <p className="eyebrow">An interrupted connection</p>
      <h1>This page couldn’t load.</h1>
      <p>Try loading it again, or return to the homepage.</p>
      <div className="button-group">
        <button type="button" className="button primary" onClick={reset}>
          Try again
        </button>
        <Link className="button" href="/">
          Back to home
        </Link>
      </div>
    </section>
  );
}
