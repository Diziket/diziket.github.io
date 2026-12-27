import type { NextConfig } from "next";

// STATIC_EXPORT=1 builds plain files for GitHub Pages (see .github/workflows/pages.yml).
// That build has no server: the contact/check APIs and report pages are left out.
const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(staticExport ? { output: "export" as const, trailingSlash: true, images: { unoptimized: true } } : {}),
  // Cache Components needs a server; the static export builds without it.
  cacheComponents: !staticExport,
  partialPrefetching: !staticExport,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
