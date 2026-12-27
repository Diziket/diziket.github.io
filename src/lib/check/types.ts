// Shared types for the free visibility check (server and client).

export const COUNTRIES = [
  { code: "IN", name: "India", timezone: "Asia/Kolkata" },
  { code: "AE", name: "UAE", timezone: "Asia/Dubai" },
  { code: "GB", name: "UK", timezone: "Europe/London" },
  { code: "CA", name: "Canada", timezone: undefined },
  { code: "US", name: "USA", timezone: undefined },
] as const;

export type CountryCode = (typeof COUNTRIES)[number]["code"];

export interface CheckInput {
  business: string;
  /** What they do, e.g. "interior designer". Builds the search a new customer types. */
  category: string;
  city: string;
  country: CountryCode;
  website?: string;
}

export type PlatformKey = "google" | "maps" | "chatgpt" | "perplexity" | "gemini" | "claude" | "grok";
export type PlatformKind = "ai" | "search";

/**
 * recommended: named when asked for the best (AI), or in the top results (search).
 * low:         search only; listed, but below where new customers look.
 * name_only:   AI only; knows the business by name, but recommends others.
 * not_found:   not named and not known.
 * not_checked: platform not set up.
 * error:       the check failed or timed out.
 */
export type PlatformStatus = "recommended" | "low" | "name_only" | "not_found" | "not_checked" | "error";

export interface NamedBusiness {
  name: string;
  website?: string;
  /** AI only: how many of the platform's answers named it. */
  count?: number;
}

export type Sentiment = "positive" | "neutral" | "mixed" | "negative";
export type SourceType = "yours" | "competitor" | "directory" | "social" | "other";

export interface PlatformResult {
  key: PlatformKey;
  label: string;
  kind: PlatformKind;
  status: PlatformStatus;
  /** 1-based position where the business appeared, if it did. */
  position?: number;
  /** Who this platform shows a new customer, in order (excluding the business itself). */
  named: NamedBusiness[];
  /** AI only: did it know the business when asked about it by name? */
  knowsYou?: boolean;
  /** AI only: answers to the "who would you recommend" questions, and how many named the business. */
  answers?: number;
  mentions?: number;
  /** AI only: answers that named the business first. */
  first?: number;
  /** AI only: tone when asked about the business by name, and a one-line summary of what it said. */
  sentiment?: Sentiment;
  about?: string;
  /** AI only: the business's own site was one of the sources for a recommendation answer. */
  cited?: boolean;
  /** AI only: answered without live web search (from the model's own knowledge). */
  noSearch?: boolean;
  /** AI only: sites it used as sources for the recommendation answers (domains). */
  sources?: string[];
  /** Maps only: the business's own rating and review count, and the top results' averages. */
  you?: { rating?: number; reviews?: number };
  top?: { rating?: number; reviews?: number };
}

export interface Competitor {
  name: string;
  platforms: PlatformKey[];
  /** AI answers that named it, out of Summary.ai.answers. */
  mentions?: number;
}

/**
 * AI visibility, measured the way open-source trackers (Elmo, Limelit, AnswerCheck) do:
 * across every "who would you recommend" answer, never the question that names the business.
 */
export interface AiMetrics {
  /** The recommendation questions asked, and how many answers came back in total. */
  questions: string[];
  answers: number;
  /** Answers that named the business. */
  mentions: number;
  /** mentions / answers, 0–100. */
  visibility: number;
  /** The business's share of all business mentions in those answers, 0–100. */
  shareOfVoice: number;
  /** Answers that named the business first. */
  first: number;
  /** Average place in the list when named (1 = first). */
  avgPosition?: number;
  /** When asked by name: positive 100, neutral or mixed 50, negative 0, averaged. */
  sentiment?: number;
  /** AI tools that used the business's own site as a source. */
  citedBy: number;
}

export interface SourceSite {
  domain: string;
  /** AI tools that used it as a source. */
  count: number;
  type: SourceType;
}

export interface Summary {
  /** The search a new customer types, e.g. "interior designer dubai". */
  query: string;
  checked: number;
  recommendedBy: number;
  aiChecked: number;
  aiKnownBy: number;
  aiRecommendedBy: number;
  overall: "recommended" | "name_only" | "not_found";
  competitors: Competitor[];
  /** Missing on checks saved before these metrics existed. */
  ai?: AiMetrics;
  /** Sites the AI tools trust for this search, most used first. */
  sources?: SourceSite[];
}

export interface CheckRecord {
  id: string;
  createdAt: string;
  input: CheckInput;
  results: PlatformResult[];
  summary: Summary;
  /** Made-up data from demo mode (local development only). */
  demo: boolean;
}

/** Lines streamed from POST /api/check (newline-delimited JSON). */
export type CheckEvent =
  | { type: "start"; platforms: { key: PlatformKey; label: string }[] }
  | { type: "platform"; result: PlatformResult }
  | { type: "done"; id: string; summary: Summary; demo: boolean }
  | { type: "error"; message: string };
