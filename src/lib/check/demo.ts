import "server-only";
import type { NamedBusiness, PlatformKey, PlatformResult } from "./types";

// Made-up results for trying the flow locally (CHECK_DEMO=1, never in
// production). Names are obviously placeholders, so they can't be mistaken for
// real businesses.

const C = ["Demo Competitor A", "Demo Competitor B", "Demo Competitor C", "Demo Competitor D", "Demo Competitor E"].map(
  (name): NamedBusiness => ({ name }),
);

const n = (i: number, count: number): NamedBusiness => ({ ...C[i], count });
const ABOUT = "A small studio known for modern homes; reviews praise the design but mention slow replies.";

const DEMO: Record<PlatformKey, Omit<PlatformResult, "label" | "kind">> = {
  google: { key: "google", status: "not_found", named: [C[0], C[2], C[3]] },
  maps: {
    key: "maps",
    status: "low",
    position: 7,
    named: [C[0], C[1], C[3]],
    you: { rating: 4.6, reviews: 18 },
    top: { rating: 4.7, reviews: 142 },
  },
  chatgpt: {
    key: "chatgpt", status: "name_only", knowsYou: true, sentiment: "positive", about: ABOUT,
    answers: 2, mentions: 0, first: 0, cited: false,
    named: [n(0, 2), n(1, 2), n(2, 1)], sources: ["justdial.com", "houzz.com", "demo-competitor-a.example"],
  },
  perplexity: {
    key: "perplexity", status: "recommended", knowsYou: true, sentiment: "mixed", about: ABOUT,
    answers: 2, mentions: 1, first: 0, position: 4, cited: true,
    named: [n(2, 2), n(0, 2), n(3, 1)], sources: ["houzz.com", "instagram.com", "justdial.com", "designmag.example"],
  },
  gemini: {
    key: "gemini", status: "not_found", knowsYou: false,
    answers: 2, mentions: 0, first: 0, cited: false,
    named: [n(3, 2), n(4, 1), n(0, 1)], sources: ["google.com", "justdial.com"],
  },
  claude: {
    key: "claude", status: "recommended", knowsYou: true, sentiment: "positive", about: ABOUT,
    answers: 2, mentions: 2, first: 1, position: 1.5, cited: true,
    named: [n(1, 2), n(0, 1)], sources: ["houzz.com", "designmag.example"],
  },
  grok: {
    key: "grok", status: "name_only", knowsYou: true, sentiment: "neutral", about: ABOUT,
    answers: 2, mentions: 0, first: 0, cited: false,
    named: [n(0, 2), n(4, 2)], sources: ["x.com", "justdial.com"],
  },
};

export async function demoResult(key: PlatformKey): Promise<Omit<PlatformResult, "label" | "kind">> {
  // Arrive one by one, like the real checks.
  await new Promise((r) => setTimeout(r, 400 + Math.random() * 1600));
  return structuredClone(DEMO[key]);
}
