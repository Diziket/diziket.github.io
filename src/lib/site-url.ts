// The site's public address, used for canonical URLs, share cards, robots and
// the sitemap. Set NEXT_PUBLIC_SITE_URL (e.g. https://diziket.com) in the
// hosting environment; the fallback is only for local development.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
