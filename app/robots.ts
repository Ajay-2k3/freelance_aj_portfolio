import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo";
export default function robots(): MetadataRoute.Robots {
  const url = getSiteUrl();
  return url
    ? {
        rules: { userAgent: "*", allow: "/", disallow: "/api/" },
        sitemap: new URL("/sitemap.xml", url).href,
      }
    : { rules: { userAgent: "*", disallow: "/" } };
}
