import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  // Preview deployments (Vercel sets VERCEL_ENV) and client-review builds (REVIEW_MODE=1) are kept out of search results.
  const isPreview = (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") || process.env.REVIEW_MODE === "1";
  return {
    rules: isPreview ? [{ userAgent: "*", disallow: "/" }] : [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
