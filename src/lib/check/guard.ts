import "server-only";
import { createHash } from "node:crypto";
import { KEYS, LIMITS, SALT } from "./config";

// Abuse and cost protection: bot check, per-visitor limit, site-wide daily cap.

export const hashIp = (ip: string) => createHash("sha256").update(`${SALT}:${ip}`).digest("hex").slice(0, 32);

export function clientIp(headers: Headers): string {
  return headers.get("x-forwarded-for")?.split(",")[0]?.trim() || headers.get("x-real-ip") || "unknown";
}

/** Cloudflare Turnstile. Skipped when TURNSTILE_SECRET_KEY isn't set. */
export async function verifyHuman(token: string | undefined, ip: string): Promise<boolean> {
  if (!KEYS.turnstileSecret) return true;
  if (!token) return false;
  const form = new URLSearchParams({ secret: KEYS.turnstileSecret, response: token, remoteip: ip });
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: form,
      signal: AbortSignal.timeout(8000),
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

// Counters live in Upstash Redis when set up, else in memory (per server instance).
const g = globalThis as unknown as { __counters?: Map<string, { n: number; until: number }> };
const mem = () => (g.__counters ??= new Map());

async function incr(key: string, ttlSeconds: number): Promise<number> {
  if (KEYS.upstashUrl && KEYS.upstashToken) {
    const res = await fetch(`${KEYS.upstashUrl.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${KEYS.upstashToken}`, "Content-Type": "application/json" },
      body: JSON.stringify([
        ["INCR", key],
        ["EXPIRE", key, String(ttlSeconds), "NX"],
      ]),
      signal: AbortSignal.timeout(5000),
    });
    const data = (await res.json()) as { result?: number }[];
    return Number(data?.[0]?.result ?? 0);
  }
  const now = Date.now();
  const cur = mem().get(key);
  if (!cur || cur.until < now) {
    mem().set(key, { n: 1, until: now + ttlSeconds * 1000 });
    return 1;
  }
  cur.n += 1;
  return cur.n;
}

export async function underVisitorLimit(ipHash: string): Promise<boolean> {
  const hour = new Date().toISOString().slice(0, 13);
  return (await incr(`check:ip:${ipHash}:${hour}`, 3600)) <= LIMITS.perVisitorPerHour;
}

/** Counts a new (uncached) check against today's cap. */
export async function underDailyCap(): Promise<boolean> {
  const day = new Date().toISOString().slice(0, 10);
  return (await incr(`check:day:${day}`, 86_400 * 2)) <= LIMITS.dailyCap;
}

/** Contact form: at most 5 messages per visitor per hour. */
export async function underContactLimit(ipHash: string): Promise<boolean> {
  const hour = new Date().toISOString().slice(0, 13);
  return (await incr(`contact:ip:${ipHash}:${hour}`, 3600)) <= 5;
}
