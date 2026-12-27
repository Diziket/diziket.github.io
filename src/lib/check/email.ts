import "server-only";
import type { CheckRecord } from "./types";
import { EMAIL, KEYS } from "./config";
import { contact, site } from "@/lib/content";

// Emails via Resend: the report link to the visitor, and a lead alert to the team.
// Skipped (logged) when RESEND_API_KEY isn't set.

export const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** True when emails can actually be sent (RESEND_API_KEY is set). */
export const canEmail = () => Boolean(KEYS.resend);

export async function send(to: string, subject: string, html: string, replyTo?: string): Promise<void> {
  if (!KEYS.resend) {
    console.info(`[check] RESEND_API_KEY not set; would email "${subject}"`);
    return;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${KEYS.resend}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: EMAIL.from, to: [to], subject, html, ...(replyTo ? { reply_to: replyTo } : {}) }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Resend returned ${res.status}`);
}

function headline(rec: CheckRecord): string {
  const s = rec.summary;
  if (s.overall === "recommended") return `${s.recommendedBy} of ${s.checked} places show ${rec.input.business} to new customers.`;
  const lead = s.competitors[0];
  return lead
    ? `New customers searching “${s.query}” are sent to ${lead.name} (${lead.platforms.length} of ${s.checked}), not you.`
    : `New customers searching “${s.query}” don’t find ${rec.input.business} yet.`;
}

export async function sendReport(rec: CheckRecord, email: string, reportUrl: string): Promise<void> {
  const phones = contact.phones.map((p) => esc(p.label)).join(" · ");
  await send(
    email,
    `Your free visibility report: ${rec.input.business}`,
    `<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.55;color:#0a0d1a;max-width:560px">
      <p>Hi,</p>
      <p>Here’s your free report for <strong>${esc(rec.input.business)}</strong>, searched as “${esc(rec.summary.query)}”.</p>
      <p style="font-size:18px"><strong>${esc(headline(rec))}</strong></p>
      <p><a href="${esc(reportUrl)}" style="display:inline-block;background:#1f4fe0;color:#fff;padding:12px 20px;border-radius:999px;text-decoration:none">Open your report</a></p>
      <p>Want to know why, and how to fix it? A free 15-minute call shows you the plan. Reply to this email, or call ${phones}.</p>
      <p style="color:#5a6178;font-size:13px">A snapshot, not a guarantee. Results change by day, device and location.</p>
      <p>The ${esc(site.name)} team</p>
    </div>`,
    EMAIL.leadAlertTo,
  );
}

export async function sendLeadAlert(rec: CheckRecord, email: string, reportUrl: string): Promise<void> {
  const i = rec.input;
  await send(
    EMAIL.leadAlertTo,
    `New visibility check lead: ${i.business} (${i.city})`,
    `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5">
      <p><strong>${esc(i.business)}</strong>, ${esc(i.category)}, ${esc(i.city)}, ${esc(i.country)}${i.website ? `, ${esc(i.website)}` : ""}</p>
      <p>Email: <a href="mailto:${esc(email)}">${esc(email)}</a></p>
      <p>${esc(headline(rec))}</p>
      <p><a href="${esc(reportUrl)}">Open the report</a></p>
    </div>`,
    email,
  );
}
