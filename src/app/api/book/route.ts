import { randomUUID } from "node:crypto";
import { z } from "zod";
import { CALL_MINUTES, googleCalendarLink, icsFile, isBookable, slotLabel } from "@/lib/booking";
import { clientIp, hashIp, underContactLimit } from "@/lib/check/guard";
import { contact } from "@/lib/content";
import { canEmail, esc, REPLY_TO, rowsTable, sendMail, TEAM_EMAILS, wrap } from "@/lib/mailer";
import { notifyTeamOnWhatsApp, waLink } from "@/lib/whatsapp";

// Quick call booking (the "Book a call" popup): checks the slot, emails the team,
// sends the client a confirmation with a calendar invite, and pings the team on
// WhatsApp when CallMeBot is set up. Without an email setup it answers 503 and
// the popup offers WhatsApp instead.

const Body = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.email().max(200),
  phone: z.string().trim().min(6).max(40),
  business: z.string().trim().max(200).optional().default(""),
  topic: z.string().trim().max(80).optional().default(""),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time: z.string().regex(/^\d{2}:\d{2}$/),
  notes: z.string().trim().max(2000).optional().default(""),
  /** Where they booked from (page path). */
  page: z.string().trim().max(200).optional().default(""),
  /** The visitor's own time for the slot, when they aren't in India. */
  local: z.string().trim().max(80).optional().default(""),
  /** Honeypot: people leave it empty. */
  website: z.string().max(0).optional(),
});

const json = (status: number, body: object) => Response.json(body, { status });

export async function POST(req: Request) {
  let d: z.infer<typeof Body>;
  try {
    d = Body.parse(await req.json());
  } catch {
    return json(400, { error: "invalid" });
  }
  if (!isBookable(d.date, d.time)) return json(400, { error: "slot" });
  if (!canEmail()) return json(503, { error: "email_off" });
  if (!(await underContactLimit(hashIp(clientIp(req.headers))))) return json(429, { error: "too_many" });

  const when = slotLabel(d.date, d.time);
  const id = randomUUID();
  const first = d.name.split(/\s+/)[0];

  const team = wrap(`<h2 style="margin:0 0 6px">New call booked</h2>
<p style="margin:0 0 14px;font-size:18px"><strong>${esc(when)}</strong> (${CALL_MINUTES} min)${d.local ? `<br><span style="color:#5a6178;font-size:14px">Their time: ${esc(d.local)}</span>` : ""}</p>
${rowsTable([
  ["Name", esc(d.name)],
  ["Phone", `<a href="tel:${esc(d.phone)}">${esc(d.phone)}</a> · <a href="${waLink(d.phone)}">WhatsApp</a>`],
  ["Email", `<a href="mailto:${esc(d.email)}">${esc(d.email)}</a>`],
  ["Business", esc(d.business)],
  ["Topic", esc(d.topic)],
  ["Booked from", esc(d.page)],
])}
${d.notes ? `<p style="white-space:pre-wrap;background:#f4f6fb;border-radius:12px;padding:14px 16px">${esc(d.notes)}</p>` : ""}
<p><a href="${googleCalendarLink(d.date, d.time, `Call: ${d.name}${d.business ? ` (${d.business})` : ""}`, `${d.phone}\n${d.email}\n${d.topic}\n${d.notes}`)}">Add to Google Calendar</a></p>`);

  try {
    await sendMail({ to: TEAM_EMAILS, subject: `Call booked: ${d.name} – ${when}`, html: team, replyTo: d.email, fromName: `${d.name} via Diziket` });
  } catch (e) {
    console.error("[book] team email failed", e);
    return json(502, { error: "send_failed" });
  }

  const calTitle = "Call with Diziket";
  const calText = `Free ${CALL_MINUTES}-minute call with the Diziket team. We'll call you on ${d.phone}.\nNeed to change it? Reply to the confirmation email or WhatsApp ${contact.phones[0].label}.`;
  const client = wrap(`<p>Hi ${esc(first)},</p>
<p>Your call with Diziket is booked.</p>
<p style="background:#f4f6fb;border-radius:14px;padding:16px 18px;font-size:17px"><strong>${esc(when)}</strong><br>${CALL_MINUTES} minutes · we’ll call you on <strong>${esc(d.phone)}</strong>${d.local ? `<br><span style="color:#5a6178;font-size:14px">That’s ${esc(d.local)} your time.</span>` : ""}</p>
<p><a href="${googleCalendarLink(d.date, d.time, calTitle, calText)}" style="display:inline-block;background:#1f4fe0;color:#fff;padding:11px 18px;border-radius:999px;text-decoration:none">Add to Google Calendar</a></p>
<p>The calendar file is attached too, for Apple or Outlook calendars.</p>
<p>Need a different time? Just reply to this email, or <a href="${contact.whatsapp}">message us on WhatsApp</a> (${esc(contact.phones[0].label)}).</p>
<p>Talk soon,<br>The Diziket team</p>`);

  // Best effort from here: the booking has already reached the team.
  const [confirm] = await Promise.allSettled([
    sendMail({
      to: d.email,
      subject: `Your call with Diziket: ${when}`,
      html: client,
      replyTo: REPLY_TO,
      ics: { filename: "diziket-call.ics", content: icsFile({ date: d.date, time: d.time, title: calTitle, description: calText, uid: id }) },
    }),
    notifyTeamOnWhatsApp(
      `New call booked\n${when}\n${d.name}${d.business ? ` (${d.business})` : ""}\n${d.phone}\n${d.email}${d.topic ? `\n${d.topic}` : ""}`,
    ),
  ]);
  if (confirm.status === "rejected") console.error("[book] confirmation email failed", confirm.reason);

  return json(200, { ok: true, confirmed: confirm.status === "fulfilled" });
}
