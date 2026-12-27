import "server-only";
import type { PlatformKey, PlatformKind } from "./types";

// Everything here is read from environment variables; see .env.example.

const env = (name: string) => process.env[name]?.trim() || undefined;

/** Made-up results for trying the flow locally. Never on in production. */
export const DEMO = env("CHECK_DEMO") === "1" && process.env.NODE_ENV !== "production";

export const PLATFORMS: { key: PlatformKey; label: string; kind: PlatformKind; keyEnv: string }[] = [
  { key: "google", label: "Google", kind: "search", keyEnv: "SERPER_API_KEY" },
  { key: "maps", label: "Google Maps", kind: "search", keyEnv: "GOOGLE_PLACES_API_KEY" },
  { key: "chatgpt", label: "ChatGPT", kind: "ai", keyEnv: "OPENAI_API_KEY" },
  { key: "perplexity", label: "Perplexity", kind: "ai", keyEnv: "PERPLEXITY_API_KEY" },
  { key: "gemini", label: "Gemini", kind: "ai", keyEnv: "GEMINI_API_KEY" },
  { key: "claude", label: "Claude", kind: "ai", keyEnv: "ANTHROPIC_API_KEY" },
  { key: "grok", label: "Grok", kind: "ai", keyEnv: "XAI_API_KEY" },
];

export const isEnabled = (key: PlatformKey) => {
  if (DEMO) return true;
  const p = PLATFORMS.find((x) => x.key === key);
  return Boolean(p && env(p.keyEnv));
};

/** Labels of the platforms that will be checked, for the form's "Free check on" list. */
export const enabledPlatformLabels = () => PLATFORMS.filter((p) => isEnabled(p.key)).map((p) => p.label);

/** Model IDs can change; each is a setting with a current default. */
export const MODELS = {
  openai: env("OPENAI_MODEL") ?? "gpt-6-luna",
  perplexity: env("PERPLEXITY_MODEL") ?? "perplexity/sonar",
  gemini: env("GEMINI_MODEL") ?? "gemini-3.5-flash-lite",
  /** Tried when the main Gemini model is busy (503). */
  geminiBackup: env("GEMINI_BACKUP_MODEL") ?? "gemini-3.1-flash-lite",
  claude: env("CLAUDE_MODEL") ?? "claude-opus-5-5",
  grok: env("XAI_MODEL") ?? "grok-4.7",
  /** Reads the AI answers and lists the businesses they name. */
  extract: env("EXTRACT_MODEL") ?? "claude-haiku-5-5",
  /** Does the same when there is no Anthropic key (Gemini has a free tier). */
  extractGemini: env("GEMINI_EXTRACT_MODEL") ?? env("GEMINI_MODEL") ?? "gemini-3.5-flash-lite",
};

export const LIMITS = {
  /** Per platform call, in ms. AI answers with web search can take a while. */
  timeoutMs: Number(env("CHECK_TIMEOUT_MS") ?? 30_000),
  perVisitorPerHour: Number(env("CHECK_PER_HOUR") ?? 3),
  /** New (uncached) checks per day across the whole site: the spending cap. */
  dailyCap: Number(env("CHECK_DAILY_CAP") ?? 50),
  /** Reuse a check of the same business, service and city for this long. */
  cacheHours: Number(env("CHECK_CACHE_HOURS") ?? 24),
  /**
   * How many times each "who would you recommend" question is asked per AI tool (1–3).
   * AI answers vary; more runs give a steadier rate, and cost that many times more.
   */
  aiRuns: Math.min(3, Math.max(1, Number(env("CHECK_AI_RUNS") ?? 1) || 1)),
};

export const KEYS = {
  serper: env("SERPER_API_KEY"),
  places: env("GOOGLE_PLACES_API_KEY"),
  openai: env("OPENAI_API_KEY"),
  perplexity: env("PERPLEXITY_API_KEY"),
  gemini: env("GEMINI_API_KEY"),
  anthropic: env("ANTHROPIC_API_KEY"),
  xai: env("XAI_API_KEY"),
  supabaseUrl: env("SUPABASE_URL"),
  supabaseKey: env("SUPABASE_SECRET_KEY"),
  upstashUrl: env("UPSTASH_REDIS_REST_URL"),
  upstashToken: env("UPSTASH_REDIS_REST_TOKEN"),
  turnstileSecret: env("TURNSTILE_SECRET_KEY"),
  resend: env("RESEND_API_KEY"),
};

export const EMAIL = {
  from: env("REPORT_FROM_EMAIL") ?? "Diziket <hello@diziket.com>",
  leadAlertTo: env("LEAD_ALERT_EMAIL") ?? "hello@diziket.com",
};

export const SALT = env("CHECK_SALT") ?? "diziket-visibility-check";
