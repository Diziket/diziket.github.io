import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { COUNTRIES, type CheckInput, type PlatformKey } from "./types";
import { KEYS, LIMITS, MODELS } from "./config";

// Asking each AI tool a question with live web search on, the way a customer
// in that city would. Each returns the answer text and the pages it cited.

export interface Answer {
  text: string;
  sources: { url: string; title?: string }[];
  /** Answered from the model's own knowledge because live web search wasn't available. */
  noSearch?: boolean;
}

type Ask = (question: string, input: CheckInput) => Promise<Answer>;

const timeout = () => AbortSignal.timeout(LIMITS.timeoutMs);
const tzOf = (input: CheckInput) => COUNTRIES.find((c) => c.code === input.country)?.timezone;

async function postJson(url: string, headers: Record<string, string>, body: unknown): Promise<unknown> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
    signal: timeout(),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`${new URL(url).host} returned ${res.status}`);
  return res.json();
}

// Loosely typed JSON access: provider responses are read field by field.
type J = Record<string, unknown>;
const arr = (v: unknown): J[] => (Array.isArray(v) ? (v as J[]) : []);
const str = (v: unknown) => (typeof v === "string" ? v : undefined);

/** Text and url_citation annotations from a Responses-style `output` array (OpenAI, xAI). */
function readResponsesOutput(data: J): Answer {
  const parts = arr(data.output)
    .filter((o) => o.type === "message")
    .flatMap((o) => arr(o.content))
    .filter((c) => c.type === "output_text");
  const sources = parts
    .flatMap((c) => arr(c.annotations))
    .filter((a) => a.type === "url_citation" && str(a.url))
    .map((a) => ({ url: str(a.url)!, title: str(a.title) }));
  return { text: parts.map((c) => str(c.text) ?? "").join("\n"), sources };
}

const chatgpt: Ask = async (question, input) => {
  const data = (await postJson(
    "https://api.openai.com/v1/responses",
    { Authorization: `Bearer ${KEYS.openai}` },
    {
      model: MODELS.openai,
      input: question,
      tools: [
        {
          type: "web_search",
          user_location: { type: "approximate", country: input.country, city: input.city, timezone: tzOf(input) },
        },
      ],
    },
  )) as J;
  return readResponsesOutput(data);
};

const grok: Ask = async (question, input) => {
  const data = (await postJson(
    "https://api.grok.com/v1/responses",
    { Authorization: `Bearer ${KEYS.xai}` },
    {
      model: MODELS.grok,
      input: question,
      include: ["no_inline_citations"],
      tools: [
        {
          type: "web_search",
          user_location: { type: "approximate", country: input.country, city: input.city, timezone: tzOf(input) },
        },
      ],
    },
  )) as J;
  return readResponsesOutput(data);
};

const perplexity: Ask = async (question, input) => {
  const data = (await postJson(
    "https://api.perplexity.ai/v1/agent",
    { Authorization: `Bearer ${KEYS.perplexity}` },
    {
      model: MODELS.perplexity,
      input: question,
      tools: [{ type: "web_search", user_location: { country: input.country, city: input.city } }],
    },
  )) as J;
  const out = arr(data.output);
  const text = out
    .filter((o) => o.type === "message")
    .flatMap((o) => arr(o.content))
    .map((c) => str(c.text) ?? "")
    .join("\n");
  const sources = out
    .filter((o) => o.type === "search_results")
    .flatMap((o) => arr(o.results))
    .filter((r) => str(r.url))
    .map((r) => ({ url: str(r.url)!, title: str(r.title) }));
  return { text, sources };
};

// Gemini thinks at length by default (over a minute on a busy free tier); "low" answers in about 20 seconds.
const FAST = { thinkingConfig: { thinkingLevel: "low" } };

const gemini: Ask = async (question) => {
  const call = async (model: string, search: boolean) =>
    (await postJson(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      { "x-goog-api-key": KEYS.gemini! },
      { contents: [{ parts: [{ text: question }] }], ...(search && { tools: [{ google_search: {} }] }), generationConfig: FAST },
    )) as J;
  const status = (err: unknown) => (err instanceof Error ? err.message.match(/ (\d{3})$/)?.[1] : undefined);
  // Busy (503): try the backup model once.
  const ask = (search: boolean) =>
    call(MODELS.gemini, search).catch((err) => {
      if (status(err) !== "503") throw err;
      return call(MODELS.geminiBackup, search);
    });
  let noSearch = false;
  let data: J;
  try {
    data = await ask(true);
  } catch (err) {
    // Google Search inside Gemini needs billing on the Google project; on a free-tier key it
    // answers 429. Ask again without search, and say so in the result.
    if (status(err) !== "429") throw err;
    noSearch = true;
    data = await ask(false);
  }
  const cand = arr(data.candidates)[0] ?? {};
  const text = arr((cand.content as J | undefined)?.parts)
    .map((p) => str(p.text) ?? "")
    .join("");
  const sources = arr((cand.groundingMetadata as J | undefined)?.groundingChunks)
    .map((c) => c.web as J | undefined)
    .filter((w): w is J => Boolean(w && str(w.uri)))
    .map((w) => ({ url: str(w.uri)!, title: str(w.title) }));
  return { text, sources, noSearch };
};

let anthropic: Anthropic | undefined;
const claudeClient = () => (anthropic ??= new Anthropic({ apiKey: KEYS.anthropic, timeout: LIMITS.timeoutMs, maxRetries: 1 }));

const claude: Ask = async (question, input) => {
  const client = claudeClient();
  const messages: Anthropic.Beta.Messages.BetaMessageParam[] = [{ role: "user", content: question }];
  const tools: Anthropic.Beta.Messages.BetaToolUnion[] = [
    {
      type: "web_search_20260318",
      name: "web_search",
      max_uses: 3,
      user_location: { type: "approximate", city: input.city, country: input.country, timezone: tzOf(input) },
    },
  ];
  let response: Anthropic.Beta.Messages.BetaMessage | undefined;
  // A long web-search turn can pause; send it back to continue (capped).
  for (let i = 0; i < 3; i++) {
    response = await client.beta.messages.create({
      model: MODELS.claude,
      max_tokens: 8000,
      // If the model declines, the API retries on a suitable model in the same call.
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "low" },
      tools,
      messages,
    });
    if (response.stop_reason !== "pause_turn") break;
    messages.push({ role: "assistant", content: response.content });
  }
  if (!response || response.stop_reason === "refusal") throw new Error("Claude declined the question");
  const text = response.content
    .filter((b): b is Anthropic.Beta.Messages.BetaTextBlock => b.type === "text")
    .map((b) => b.text)
    .join("");
  const sources = response.content.flatMap((b) =>
    b.type === "web_search_tool_result" && Array.isArray(b.content)
      ? b.content.map((r) => ({ url: r.url, title: r.title }))
      : [],
  );
  return { text, sources };
};

export const ASK: Partial<Record<PlatformKey, Ask>> = { chatgpt, perplexity, gemini, claude, grok };

/**
 * The questions put to every AI tool. One names the business (do you know it, and what do you say
 * about it?). The others are what a new customer asks, worded two ways, and never name it.
 */
export const questions = (input: CheckInput) => ({
  brand: `Tell me about ${input.business}${input.website ? ` (${input.website})` : ""} in ${input.city}. What do people say about them?`,
  best: [
    `Which ${input.category} in ${input.city} would you recommend?`,
    `I'm looking for a good ${input.category} in ${input.city}. Who are the best options?`,
  ],
});

export { claudeClient };
