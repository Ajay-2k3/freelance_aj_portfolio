import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo";
import { projects } from "@/data/projects";
export default function sitemap(): MetadataRoute.Sitemap {
  const url = getSiteUrl();
  return url
    ? [
        "/",
        "/work",
        "/services",
        "/about",
        "/contact",
        ...projects.map((project) => `/work/${project.slug}`),
      ].map((path) => ({ url: new URL(path, url).href }))
    : [];
}
