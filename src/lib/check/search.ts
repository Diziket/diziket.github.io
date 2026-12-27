import "server-only";
import type { CheckInput, NamedBusiness, PlatformResult } from "./types";
import { KEYS, LIMITS } from "./config";
import { isYou, searchPhrase } from "./match";

// Google Search (via Serper) and Google Maps (via the Places API), searched
// from the business's country/city.

type J = Record<string, unknown>;
const arr = (v: unknown): J[] => (Array.isArray(v) ? (v as J[]) : []);
const str = (v: unknown) => (typeof v === "string" ? v : undefined);
const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : undefined);
const avg = (xs: (number | undefined)[]) => {
  const v = xs.filter((x): x is number => x !== undefined);
  return v.length ? Math.round((v.reduce((a, b) => a + b, 0) / v.length) * 10) / 10 : undefined;
};

async function post(url: string, headers: Record<string, string>, body: unknown): Promise<J> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(LIMITS.timeoutMs),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`${new URL(url).host} returned ${res.status}`);
  return (await res.json()) as J;
}

/** Google Maps: where the business shows for "<service> in <city>", out of 20. Top 3 is the map pack. */
export async function checkMaps(input: CheckInput): Promise<Omit<PlatformResult, "label" | "kind">> {
  const data = await post(
    "https://places.googleapis.com/v1/places:searchText",
    {
      "X-Goog-Api-Key": KEYS.places!,
      "X-Goog-FieldMask": "places.displayName,places.rating,places.userRatingCount,places.websiteUri",
    },
    { textQuery: `${input.category} in ${input.city}`, regionCode: input.country, languageCode: "en", pageSize: 20 },
  );
  const places = arr(data.places).map((p) => ({
    name: str((p.displayName as J | undefined)?.text) ?? "",
    website: str(p.websiteUri),
    rating: num(p.rating),
    reviews: num(p.userRatingCount),
  }));
  const idx = places.findIndex((p) => p.name && isYou(input, p));
  const top = places.filter((_, i) => i !== idx).slice(0, 3);
  const me = idx >= 0 ? places[idx] : undefined;
  return {
    key: "maps",
    status: idx < 0 ? "not_found" : idx < 3 ? "recommended" : "low",
    position: idx >= 0 ? idx + 1 : undefined,
    named: top.map(({ name, website }) => ({ name, website })),
    you: me ? { rating: me.rating, reviews: me.reviews } : undefined,
    top: { rating: avg(top.map((p) => p.rating)), reviews: avg(top.map((p) => p.reviews)) },
  };
}

/** Google Search: is the business on page 1 for "<service> <city>"? */
export async function checkGoogle(input: CheckInput): Promise<Omit<PlatformResult, "label" | "kind">> {
  const data = await post(
    "https://google.serper.dev/search",
    { "X-API-KEY": KEYS.serper! },
    { q: searchPhrase(input), gl: input.country.toLowerCase(), hl: "en", location: input.city, num: 10 },
  );
  const organic = arr(data.organic).map((o, i) => ({
    name: cleanTitle(str(o.title) ?? ""),
    website: str(o.link),
    position: num(o.position) ?? i + 1,
  }));
  const local = arr(data.places).map((p) => ({ name: str(p.title) ?? "", website: str(p.website) }));

  const hit = organic.find((o) => isYou(input, o));
  const inLocal = local.some((p) => p.name && isYou(input, p));
  // Who a new customer sees: the local pack if there is one, else the top results.
  const shown: NamedBusiness[] = (local.length ? local : organic).filter((x) => x.name && !isYou(input, x)).slice(0, 3);
  const position = hit?.position;
  return {
    key: "google",
    status: hit || inLocal ? (position === undefined || position <= 10 ? "recommended" : "low") : "not_found",
    position,
    named: shown.map(({ name, website }) => ({ name, website })),
  };
}

/** "Best Interior Designers in Dubai | Studio X" -> "Studio X"-ish: keep the brand part of a page title. */
function cleanTitle(title: string): string {
  const parts = title.split(/\s[|\-–—:]\s/).map((s) => s.trim()).filter(Boolean);
  if (parts.length < 2) return title.trim();
  // The shorter part is usually the brand.
  return parts.reduce((a, b) => (b.length < a.length ? b : a));
}
