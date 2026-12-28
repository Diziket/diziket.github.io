import "server-only";
import nodemailer, { type Transporter } from "nodemailer";

// Outgoing email for every form on the site.
//
// Preferred: SMTP through the hello@diziket.com mailbox on Hostinger Email
// (set SMTP_PASS; host, port and user default to Hostinger's). Fallback: Resend
// (RESEND_API_KEY). With neither set, nothing is sent and canEmail() is false.

const env = (name: string) => process.env[name]?.trim() || undefined;

const SMTP = {
  host: env("SMTP_HOST") ?? "smtp.hostinger.com",
  port: Number(env("SMTP_PORT") ?? 465),
  user: env("SMTP_USER") ?? "hello@diziket.com",
  pass: env("SMTP_PASS"),
};
const RESEND_KEY = env("RESEND_API_KEY");

/** Who gets every enquiry and booking. LEAD_ALERT_EMAIL may list several, comma-separated. */
export const TEAM_EMAILS = (env("LEAD_ALERT_EMAIL") ?? "teamdiziket@gmail.com, hellodiziket@gmail.com, hello@diziket.com")
  .split(",")
  .map((e) => e.trim())
  .filter(Boolean);

/** The sender. With SMTP it must be the mailbox itself, or Hostinger refuses the message. */
const FROM_ADDRESS = SMTP.pass ? SMTP.user : (env("REPORT_FROM_EMAIL")?.match(/<([^>]+)>/)?.[1] ?? env("REPORT_FROM_EMAIL") ?? "hello@diziket.com");

/** "Name <address>", with the display name made safe for a mail header. */
function from(name = "Diziket"): string {
  const clean = name.replace(/["<>\\\r\n]/g, "").trim().slice(0, 60) || "Diziket";
  return `"${clean}" <${FROM_ADDRESS}>`;
}

/** Where client replies go. */
export const REPLY_TO = SMTP.pass ? SMTP.user : "hello@diziket.com";

export const canEmail = () => Boolean(SMTP.pass || RESEND_KEY);

let smtp: Transporter | null = null;
const transport = () =>
  (smtp ??= nodemailer.createTransport({
    host: SMTP.host,
    port: SMTP.port,
    secure: SMTP.port === 465,
    auth: { user: SMTP.user, pass: SMTP.pass },
    connectionTimeout: 10_000,
    socketTimeout: 15_000,
  }));

export type Mail = {
  to: string | string[];
  subject: string;
  html: string;
  replyTo?: string;
  /**
   * Sender name to show, e.g. "Rahul Sharma via Diziket". The address is always
   * our mailbox: mail servers refuse or spam-folder mail "from" someone else's address.
   */
  fromName?: string;
  /** A calendar invite, attached as an .ics file. */
  ics?: { filename: string; content: string };
};

export async function sendMail(m: Mail): Promise<void> {
  const to = Array.isArray(m.to) ? m.to : [m.to];
  if (SMTP.pass) {
    await transport().sendMail({
      from: from(m.fromName),
      to,
      subject: m.subject,
      html: m.html,
      replyTo: m.replyTo,
      attachments: m.ics ? [{ filename: m.ics.filename, content: m.ics.content, contentType: "text/calendar; charset=utf-8; method=PUBLISH" }] : undefined,
    });
    return;
  }
  if (RESEND_KEY) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: from(m.fromName),
        to,
        subject: m.subject,
        html: m.html,
        ...(m.replyTo ? { reply_to: m.replyTo } : {}),
        ...(m.ics ? { attachments: [{ filename: m.ics.filename, content: Buffer.from(m.ics.content).toString("base64") }] } : {}),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Resend returned ${res.status}`);
    return;
  }
  console.info(`[mail] no SMTP_PASS or RESEND_API_KEY; would email "${m.subject}" to ${to.join(", ")}`);
}

export const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** A two-column table of label/value rows (empty values left out). */
export function rowsTable(rows: [string, string][]): string {
  return `<table cellpadding="6" style="border-collapse:collapse;font-size:15px">${rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="color:#5a6178;vertical-align:top"><b>${esc(k)}</b></td><td>${v}</td></tr>`)
    .join("")}</table>`;
}

/** Wraps an email body in the house style. */
export const wrap = (body: string) =>
  `<div style="font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.55;color:#0a0d1a;max-width:580px">${body}</div>`;
