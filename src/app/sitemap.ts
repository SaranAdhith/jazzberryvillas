import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number][] = [["/", 1], ["/villas", 0.9], ["/master-plan", 0.9], ["/life", 0.8], ["/enquire", 0.8], ["/disclaimer", 0.2], ["/privacy", 0.2]];
  return pages.map(([path, priority]) => ({ url: `${SITE_URL}${path}`, changeFrequency: "monthly", priority }));
}
