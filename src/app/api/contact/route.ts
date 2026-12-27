import { z } from "zod";
import { servicePages } from "@/lib/catalog";
import { canEmail, esc, send } from "@/lib/check/email";
import { EMAIL } from "@/lib/check/config";
import { clientIp, hashIp, underContactLimit } from "@/lib/check/guard";

// Contact form: validates, rate-limits and emails the team via Resend.
// Without RESEND_API_KEY it answers 503 so the form offers a plain email link instead.

const Body = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.email().max(200),
  phone: z.string().trim().max(40).optional().default(""),
  company: z.string().trim().max(200).optional().default(""),
  service: z.string().trim().max(80).optional().default(""),
  budget: z.string().trim().max(60).optional().default(""),
  message: z.string().trim().min(10).max(5000),
  /** Honeypot: people leave it empty. */
  website: z.string().max(0).optional(),
});

const json = (status: number, body: object) => Response.json(body, { status });

export async function POST(req: Request) {
  let data: z.infer<typeof Body>;
  try {
    data = Body.parse(await req.json());
  } catch {
    return json(400, { error: "invalid" });
  }
  if (!canEmail()) return json(503, { error: "email_off" });
  if (!(await underContactLimit(hashIp(clientIp(req.headers))))) return json(429, { error: "too_many" });

  const service = servicePages.find((s) => s.slug === data.service)?.title ?? data.service;
  const rows: [string, string][] = [
    ["Name", data.name],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Company / website", data.company],
    ["Service", service],
    ["Budget", data.budget],
  ];
  const html = `<h2>New enquiry from the website</h2>
<table cellpadding="6">${rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`)
    .join("")}</table>
<p style="white-space:pre-wrap">${esc(data.message)}</p>`;
  try {
    await send(EMAIL.leadAlertTo, `Website enquiry: ${data.name}${service ? ` (${service})` : ""}`, html, data.email);
  } catch {
    return json(502, { error: "send_failed" });
  }
  return json(200, { ok: true });
}
