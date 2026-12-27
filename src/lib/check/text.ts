import type { PlatformResult, Summary } from "./types";

// Wording shared by the on-page result, the report and the emails.

export function statusText(r: PlatformResult): string {
  switch (r.status) {
    case "recommended":
      if (r.kind !== "ai") return `Shows you at #${r.position ?? "?"}`;
      if (r.answers && r.answers > 1) return `Recommends you in ${r.mentions} of ${r.answers} answers`;
      return r.position ? `Recommends you (#${r.position})` : "Recommends you";
    case "low":
      return `You’re #${r.position}, below where people look`;
    case "name_only":
      return "Knows you, recommends others";
    case "not_found":
      return r.kind === "ai" ? "Doesn’t know you" : "Doesn’t show you";
    case "error":
      return "Couldn’t check this time";
    case "not_checked":
      return "Not checked";
  }
}

/** Who a platform sends people to instead, e.g. "Named X and Y". */
export function namedText(r: PlatformResult): string {
  const n = r.named.slice(0, 2).map((x) => x.name);
  if (!n.length) return r.status === "recommended" ? "Named you" : "Named no one clearly";
  return `${r.status === "recommended" ? "Also named" : "Named"} ${n.join(" and ")}${r.status === "recommended" ? "" : " instead"}`;
}

export function headline(business: string, s: Summary): string {
  if (s.overall === "recommended") return `${s.recommendedBy} of ${s.checked} show ${business} to new customers`;
  const lead = s.competitors[0];
  if (lead) return `New customers are sent to ${lead.name}, not you`;
  return `New customers don’t find ${business} yet`;
}

export function overallLabel(s: Summary): string {
  if (s.overall === "recommended") return `Recommended by ${s.recommendedBy} of ${s.checked}`;
  if (s.overall === "name_only") return "Known by name only";
  return "Not found";
}

export const SENTIMENT_TEXT = { positive: "Positive", neutral: "Neutral", mixed: "Mixed", negative: "Negative" } as const;

export const SOURCE_TEXT = { yours: "Your site", competitor: "Competitor", directory: "Directory or review site", social: "Social", other: "Article or other" } as const;
