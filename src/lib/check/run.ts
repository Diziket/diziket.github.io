import "server-only";
import type { AiMetrics, CheckInput, Competitor, NamedBusiness, PlatformKey, PlatformResult, Sentiment, SourceSite, Summary } from "./types";
import { DEMO, LIMITS, PLATFORMS, isEnabled } from "./config";
import { ASK, questions } from "./ai";
import { extract } from "./extract";
import { checkGoogle, checkMaps } from "./search";
import { demoResult } from "./demo";
import { domainOf, isYou, sameBusiness, searchPhrase } from "./match";

type Core = Omit<PlatformResult, "label" | "kind">;

async function checkAi(key: PlatformKey, input: CheckInput): Promise<Core> {
  const ask = ASK[key]!;
  const q = questions(input);
  // Each recommendation question, asked LIMITS.aiRuns times: AI answers vary from one ask to the next.
  const bestQs = q.best.flatMap((x) => Array.from({ length: LIMITS.aiRuns }, () => x));
  const [brand, ...tries] = await Promise.allSettled([ask(q.brand, input), ...bestQs.map((x) => ask(x, input))]);
  const best = tries.flatMap((r) => (r.status === "fulfilled" ? [r.value] : []));
  if (!best.length) throw tries.find((r) => r.status === "rejected")?.reason ?? new Error("no answers");
  const brandAnswer = brand.status === "fulfilled" ? brand.value : { text: "", sources: [] };
  const { knowsYou, sentiment, about, lists } = await extract(input, brandAnswer, best);

  // Per answer: where the business was named (1-based), if at all. Others counted for share of voice.
  const places = lists.map((l) => l.findIndex((r) => isYou(input, r)) + 1).filter((n) => n > 0);
  const others: NamedBusiness[] = [];
  for (const list of lists)
    for (const n of list) {
      if (isYou(input, n)) continue;
      const hit = others.find((o) => sameBusiness(o, n));
      if (hit) {
        hit.count = (hit.count ?? 1) + 1;
        hit.website ??= n.website;
      } else others.push({ ...n, count: 1 });
    }
  others.sort((a, b) => (b.count ?? 1) - (a.count ?? 1));

  const yourDomain = domainOf(input.website);
  const sources = [...new Set(best.flatMap((a) => a.sources.map((s) => domainOf(s.url)).filter((d): d is string => Boolean(d))))];
  const mentions = places.length;
  return {
    key,
    status: mentions > 0 ? "recommended" : knowsYou ? "name_only" : "not_found",
    position: mentions ? Math.round((places.reduce((a, b) => a + b, 0) / mentions) * 10) / 10 : undefined,
    knowsYou: knowsYou || mentions > 0,
    named: others.slice(0, 8).map(({ name, website, count }) => ({ name, website, count })),
    answers: best.length,
    mentions,
    first: places.filter((n) => n === 1).length,
    sentiment,
    about,
    cited: Boolean(yourDomain && sources.some((d) => d === yourDomain || d.endsWith(`.${yourDomain}`))),
    sources: sources.slice(0, 12),
    noSearch: best.every((a) => a.noSearch) || undefined,
  };
}

function checkOne(key: PlatformKey, input: CheckInput): Promise<Core> {
  if (DEMO) return demoResult(key);
  if (key === "maps") return checkMaps(input);
  if (key === "google") return checkGoogle(input);
  return checkAi(key, input);
}

/** Runs every platform in parallel, reporting each result as it lands. */
export async function runChecks(input: CheckInput, onResult: (r: PlatformResult) => void): Promise<PlatformResult[]> {
  const jobs = PLATFORMS.map(async (p): Promise<PlatformResult> => {
    const base = { label: p.label, kind: p.kind };
    if (!isEnabled(p.key)) return { ...base, key: p.key, status: "not_checked", named: [] };
    try {
      const r = { ...base, ...(await checkOne(p.key, input)) };
      onResult(r);
      return r;
    } catch (err) {
      console.error(`[check] ${p.key} failed:`, err instanceof Error ? err.message : err);
      const r: PlatformResult = { ...base, key: p.key, status: "error", named: [] };
      onResult(r);
      return r;
    }
  });
  return Promise.all(jobs);
}

/** Totals, AI metrics, the sites AI trusts, and "who they find instead", merged across platforms. */
export function summarize(input: CheckInput, results: PlatformResult[]): Summary {
  const checked = results.filter((r) => r.status !== "not_checked" && r.status !== "error");
  const ai = checked.filter((r) => r.kind === "ai");

  // Count each competitor once per platform: the AI tools' top 3, the search results' top 3.
  const competitors: (Competitor & { first: number; ref: NamedBusiness })[] = [];
  let order = 0;
  for (const r of checked) {
    for (const n of r.named.slice(0, 3)) {
      if (!n.name || isYou(input, n)) continue;
      const hit = competitors.find((c) => sameBusiness(c.ref, n));
      if (hit) {
        if (!hit.platforms.includes(r.key)) hit.platforms.push(r.key);
      } else {
        competitors.push({ name: n.name, platforms: [r.key], first: order++, ref: n });
      }
    }
  }
  // AI mentions for each competitor, across every recommendation answer.
  for (const c of competitors)
    c.mentions = ai.reduce((sum, r) => sum + (r.named.find((n) => sameBusiness(c.ref, n))?.count ?? 0), 0);
  competitors.sort((a, b) => b.platforms.length - a.platforms.length || (b.mentions ?? 0) - (a.mentions ?? 0) || a.first - b.first);

  const recommendedBy = checked.filter((r) => r.status === "recommended").length;
  const aiKnownBy = ai.filter((r) => r.knowsYou).length;
  const anyLow = checked.some((r) => r.status === "low");
  const top = competitors.slice(0, 5);
  return {
    query: searchPhrase(input),
    checked: checked.length,
    recommendedBy,
    aiChecked: ai.length,
    aiKnownBy,
    aiRecommendedBy: ai.filter((r) => r.status === "recommended").length,
    overall: recommendedBy > 0 ? "recommended" : aiKnownBy > 0 || anyLow ? "name_only" : "not_found",
    competitors: top.map(({ name, platforms, mentions }) => ({ name, platforms, mentions })),
    ai: ai.length ? aiMetrics(input, ai) : undefined,
    sources: sourceSites(input, ai, competitors.map((c) => c.ref)),
  };
}

const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0);
const TONE: Record<Sentiment, number> = { positive: 100, neutral: 50, mixed: 50, negative: 0 };

function aiMetrics(input: CheckInput, ai: PlatformResult[]): AiMetrics {
  const answers = ai.reduce((s, r) => s + (r.answers ?? 0), 0);
  const mentions = ai.reduce((s, r) => s + (r.mentions ?? 0), 0);
  const othersNamed = ai.reduce((s, r) => s + r.named.reduce((t, n) => t + (n.count ?? 1), 0), 0);
  const placed = ai.filter((r) => r.mentions && r.position);
  const tones = ai.flatMap((r) => (r.sentiment ? [TONE[r.sentiment]] : []));
  return {
    questions: questions(input).best,
    answers,
    mentions,
    visibility: pct(mentions, answers),
    shareOfVoice: pct(mentions, mentions + othersNamed),
    first: ai.reduce((s, r) => s + (r.first ?? 0), 0),
    // Weighted by how often each tool named the business.
    avgPosition: placed.length
      ? Math.round((placed.reduce((s, r) => s + r.position! * r.mentions!, 0) / placed.reduce((s, r) => s + r.mentions!, 0)) * 10) / 10
      : undefined,
    sentiment: tones.length ? Math.round(tones.reduce((a, b) => a + b, 0) / tones.length) : undefined,
    citedBy: ai.filter((r) => r.cited).length,
  };
}

// Sites that list or review local businesses. AI tools lean on these; being listed on them helps.
const DIRECTORIES = [
  "google.com", "maps.google.com", "yelp.com", "tripadvisor.com", "trustpilot.com", "justdial.com", "sulekha.com",
  "indiamart.com", "clutch.co", "goodfirms.co", "houzz.com", "houzz.in", "houzz.co.uk", "yellowpages.com", "yell.com",
  "yellowpages.ca", "bbb.org", "thumbtack.com", "angi.com", "checkatrade.com", "bark.com", "practo.com", "zomato.com",
  "urbancompany.com", "dubizzle.com", "bayut.com", "propertyfinder.ae", "connect.ae", "yellowpages.ae", "wikipedia.org",
  "designrush.com", "sortlist.com", "upcity.com", "glassdoor.com", "ambitionbox.com", "crunchbase.com", "threebestrated.com",
  "threebestrated.in", "threebestrated.ae", "threebestrated.co.uk", "threebestrated.ca",
];
const SOCIAL = ["facebook.com", "instagram.com", "linkedin.com", "youtube.com", "reddit.com", "x.com", "twitter.com", "tiktok.com", "quora.com", "pinterest.com", "medium.com"];
const matches = (d: string, list: string[]) => list.some((x) => d === x || d.endsWith(`.${x}`));

function sourceSites(input: CheckInput, ai: PlatformResult[], rivals: NamedBusiness[]): SourceSite[] {
  const yours = domainOf(input.website);
  const rivalDomains = rivals.map((r) => domainOf(r.website)).filter((d): d is string => Boolean(d));
  const counts = new Map<string, number>();
  for (const r of ai) for (const d of r.sources ?? []) counts.set(d, (counts.get(d) ?? 0) + 1);
  return [...counts]
    .map(([domain, count]): SourceSite => ({
      domain,
      count,
      type:
        yours && (domain === yours || domain.endsWith(`.${yours}`))
          ? "yours"
          : matches(domain, rivalDomains)
            ? "competitor"
            : matches(domain, DIRECTORIES)
              ? "directory"
              : matches(domain, SOCIAL)
                ? "social"
                : "other",
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);
}
