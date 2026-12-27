import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";
import { servicePages } from "@/lib/catalog";
import { caseStudies } from "@/lib/content";
import { SITE_URL } from "@/lib/site-url";

// Tools and the refund policy are left out while they're placeholders (they're noindex).
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number) => ({ url: `${SITE_URL}${path}`, changeFrequency: "monthly" as const, priority });
  return [
    page("/", 1),
    page("/services", 0.9),
    ...servicePages.map((s) => page(`/services/${s.slug}`, 0.8)),
    page("/services/app-development", 0.8),
    page("/services/google-business-profile", 0.8),
    page("/pricing", 0.7),
    page("/check", 0.8),
    page("/portfolio", 0.7),
    ...Object.keys(caseStudies).map((s) => page(`/portfolio/${s}`, 0.6)),
    page("/about", 0.7),
    page("/contact", 0.7),
    page("/careers", 0.4),
    page("/privacy-policy", 0.3),
    page("/terms-conditions", 0.3),
    page("/disclaimer", 0.3),
    page("/blog", 0.6),
    ...getPosts().map((p) => ({ ...page(`/blog/${p.slug}`, 0.5), ...(p.date ? { lastModified: p.date } : {}) })),
    page("/tools", 0.5),
  ];
}
