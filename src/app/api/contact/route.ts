import { z } from "zod";
import { servicePages } from "@/lib/catalog";
import { clientIp, hashIp, underContactLimit } from "@/lib/check/guard";
import { contact } from "@/lib/content";
import { canEmail, esc, REPLY_TO, rowsTable, sendMail, TEAM_EMAILS, wrap } from "@/lib/mailer";
import { notifyTeamOnWhatsApp, waLink } from "@/lib/whatsapp";

// Contact form: validates, rate-limits, emails the team (TEAM_EMAILS) and sends
// the person a short "we've got it" note. Without an email setup it answers 503.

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
  const phone = data.phone
    ? `<a href="tel:${esc(data.phone)}">${esc(data.phone)}</a> · <a href="${waLink(data.phone)}">WhatsApp</a>`
    : "";
  const team = wrap(`<h2 style="margin:0 0 12px">New enquiry from the website</h2>
${rowsTable([
  ["Name", esc(data.name)],
  ["Email", `<a href="mailto:${esc(data.email)}">${esc(data.email)}</a>`],
  ["Phone", phone],
  ["Business", esc(data.company)],
  ["Service", esc(service)],
  ["Budget", esc(data.budget)],
])}
<p style="white-space:pre-wrap;background:#f4f6fb;border-radius:12px;padding:14px 16px">${esc(data.message)}</p>`);

  try {
    await sendMail({ to: TEAM_EMAILS, subject: `Website enquiry: ${data.name}${service ? ` (${service})` : ""}`, html: team, replyTo: data.email, fromName: `${data.name} via Diziket` });
  } catch (e) {
    console.error("[contact] team email failed", e);
    return json(502, { error: "send_failed" });
  }

  // The rest is best effort: the enquiry has already reached the team.
  const first = data.name.split(/\s+/)[0];
  await Promise.allSettled([
    sendMail({
      to: data.email,
      subject: "We’ve got your message – Diziket",
      replyTo: REPLY_TO,
      html: wrap(`<p>Hi ${esc(first)},</p>
<p>Thanks for getting in touch. Your message has reached our team${service ? ` about <strong>${esc(service)}</strong>` : ""}, and a senior person will reply within one working day (${esc(contact.hours)}).</p>
<p>Need us sooner? <a href="${contact.whatsapp}">Message us on WhatsApp</a> or call ${esc(contact.phones[0].label)}.</p>
<p>The Diziket team</p>`),
    }),
    notifyTeamOnWhatsApp(`New website enquiry\n${data.name}${service ? ` – ${service}` : ""}\n${data.phone || data.email}`),
  ]);
  return json(200, { ok: true });
}
