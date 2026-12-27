import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-url";

export default function robots(): MetadataRoute.Robots {
  return {
    // Reports are private links; the API is for the site only.
    rules: { userAgent: "*", allow: "/", disallow: ["/report/", "/api/"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
