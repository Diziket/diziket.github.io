import { randomUUID } from "node:crypto";
import { z } from "zod";
import { COUNTRIES, type CheckEvent, type CheckInput, type CheckRecord } from "@/lib/check/types";
import { DEMO, LIMITS, PLATFORMS, enabledPlatformLabels, isEnabled } from "@/lib/check/config";
import { clientIp, hashIp, underDailyCap, underVisitorLimit, verifyHuman } from "@/lib/check/guard";
import { lookupKey } from "@/lib/check/match";
import { runChecks, summarize } from "@/lib/check/run";
import { findRecent, saveCheck } from "@/lib/check/store";

// POST /api/check: runs the free visibility check and streams progress as
// newline-delimited JSON (one CheckEvent per line).

export const maxDuration = 90;

const codes = COUNTRIES.map((c) => c.code) as [CheckInput["country"], ...CheckInput["country"][]];

const Body = z.object({
  business: z.string().trim().min(2).max(80),
  category: z.string().trim().min(2).max(60),
  city: z.string().trim().min(2).max(60),
  country: z.enum(codes),
  website: z
    .string()
    .trim()
    .max(200)
    .optional()
    .transform((v) => v || undefined),
  turnstileToken: z.string().max(4096).optional(),
});

const json = (status: number, error: string) => Response.json({ error }, { status });

export async function POST(req: Request) {
  if (enabledPlatformLabels().length === 0) return json(503, "not_configured");

  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return json(400, "invalid_input");
  const { turnstileToken, ...input } = parsed.data;

  const ip = clientIp(req.headers);
  const ipHash = hashIp(ip);
  if (!(await verifyHuman(turnstileToken, ip))) return json(403, "bot_check_failed");
  if (!DEMO && !(await underVisitorLimit(ipHash))) return json(429, "too_many");

  const key = lookupKey(input);
  const since = new Date(Date.now() - LIMITS.cacheHours * 3_600_000).toISOString();
  const platforms = PLATFORMS.filter((p) => isEnabled(p.key)).map(({ key, label }) => ({ key, label }));
  const recent = DEMO ? undefined : await findRecent(key, since).catch(() => undefined);
  // Reuse a recent check only if nothing in it failed and it covered every platform set up now.
  const cached =
    recent &&
    !recent.results.some((r) => r.status === "error") &&
    platforms.every((p) => recent.results.some((r) => r.key === p.key && r.status !== "not_checked"))
      ? recent
      : undefined;
  if (!cached && !DEMO && !(await underDailyCap())) return json(429, "daily_cap");

  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (e: CheckEvent) => {
        try {
          controller.enqueue(encoder.encode(`${JSON.stringify(e)}\n`));
        } catch {
          // The visitor left; keep going so the result is still saved.
        }
      };
      send({ type: "start", platforms });
      try {
        let rec: CheckRecord;
        if (cached) {
          rec = cached;
          for (const r of rec.results) if (r.status !== "not_checked") send({ type: "platform", result: r });
        } else {
          const results = await runChecks(input, (r) => send({ type: "platform", result: r }));
          rec = {
            id: randomUUID(),
            createdAt: new Date().toISOString(),
            input,
            results,
            summary: summarize(input, results),
            demo: DEMO,
          };
          await saveCheck(rec, key, ipHash);
        }
        send({ type: "done", id: rec.id, summary: rec.summary, demo: rec.demo });
      } catch (err) {
        console.error("[check] run failed:", err instanceof Error ? err.message : err);
        send({ type: "error", message: "Something went wrong running the check. Please try again." });
      } finally {
        try {
          controller.close();
        } catch {
          // already closed
        }
      }
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-store" },
  });
}
