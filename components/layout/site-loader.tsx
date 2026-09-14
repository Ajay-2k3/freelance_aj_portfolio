"use client";

import { useEffect } from "react";

export function SiteLoader() {
  useEffect(() => {
    let cancelled = false;
    let cleanupLoad = () => {};
    const root = document.documentElement;
    const loaded = new Promise<void>((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", resolveLoad, { once: true });
      function resolveLoad() {
        resolve();
      }
      cleanupLoad = () => window.removeEventListener("load", resolveLoad);
    });
    let timer: ReturnType<typeof setTimeout>;
    const minimum = new Promise<void>((resolve) => {
      timer = setTimeout(resolve, 450);
    });
    Promise.all([loaded, document.fonts.ready, minimum]).then(() => {
      if (!cancelled) root.dataset.siteLoading = "ready";
    });
    return () => {
      cancelled = true;
      clearTimeout(timer);
      cleanupLoad();
    };
  }, []);

  return (
    <div
      className="site-loader"
      role="status"
      aria-live="polite"
      aria-label="Loading website"
    >
      <div className="site-loader-content">
        <span className="site-loader-mark" aria-hidden="true">
          AJ<span>.</span>
        </span>
        <span className="site-loader-line" aria-hidden="true">
          <span />
        </span>
        <span className="eyebrow">Loading your experience</span>
      </div>
      <span className="site-loader-caption" aria-hidden="true">
        AJAY / SYSTEMS THAT CONVERT
      </span>
    </div>
  );
}
