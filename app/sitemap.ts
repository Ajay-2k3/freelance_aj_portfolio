import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo";
import { workEntries } from "@/data/work";
export default function sitemap(): MetadataRoute.Sitemap {
  const url = getSiteUrl();
  return url
    ? [
        "/",
        "/work",
        "/services",
        "/about",
        "/contact",
        ...workEntries.map((project) => `/work/${project.slug}`),
      ].map((path) => ({ url: new URL(path, url).href }))
    : [];
}
