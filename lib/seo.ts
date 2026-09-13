import type { Metadata } from "next";
import { site } from "@/data/site";
export function getSiteUrl(): URL | undefined {
  const raw = process.env.NEXT_PUBLIC_SITE_URL;
  if (!raw) return undefined;
  try {
    const url = new URL(raw);
    return url.protocol === "https:" ||
      (url.protocol === "http:" &&
        ["localhost", "127.0.0.1"].includes(url.hostname))
      ? new URL(url.origin)
      : undefined;
  } catch {
    return undefined;
  }
}
export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const origin = getSiteUrl();
  return {
    title: { absolute: `${title} — Ajay S` },
    description,
    alternates: origin ? { canonical: new URL(path, origin).href } : undefined,
    openGraph: {
      title: `${title} — Ajay S`,
      description,
      type: "website",
      siteName: "Ajay S — Systems that convert",
      locale: "en_IN",
      ...(origin ? { url: new URL(path, origin).href } : {}),
      images: [],
    },
    twitter: {
      card: "summary",
      title: `${title} — Ajay S`,
      description,
      images: [],
    },
  };
}
export function personSchema() {
  const origin = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    description: site.description,
    email: site.email,
    ...(origin ? { url: origin.href } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chennai",
      addressCountry: "IN",
    },
    sameAs: [site.github, site.linkedin],
  };
}
