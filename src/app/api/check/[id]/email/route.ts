import { after } from "next/server";
import { z } from "zod";
import { getCheck, saveEmail } from "@/lib/check/store";
import { sendLeadAlert, sendReport } from "@/lib/check/email";

// POST /api/check/:id/email: the visitor asks for the full report by email.

const Body = z.object({
  email: z.string().trim().toLowerCase().email().max(200),
  consent: z.literal(true),
});

export async function POST(req: Request, ctx: RouteContext<"/api/check/[id]/email">) {
  const { id } = await ctx.params;
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "invalid_input" }, { status: 400 });

  const rec = await getCheck(id);
  if (!rec) return Response.json({ error: "not_found" }, { status: 404 });

  const { email } = parsed.data;
  await saveEmail(id, email, true);

  const path = `/report/${id}`;
  const origin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || new URL(req.url).origin;
  const reportUrl = `${origin}${path}`;
  // Send after responding, so the visitor isn't kept waiting.
  after(async () => {
    try {
      await Promise.all([sendReport(rec, email, reportUrl), sendLeadAlert(rec, email, reportUrl)]);
    } catch (err) {
      console.error("[check] email failed:", err instanceof Error ? err.message : err);
    }
  });

  return Response.json({ ok: true, reportUrl: path });
}
