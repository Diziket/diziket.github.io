"use client";

import { useState } from "react";
import { servicePages } from "@/lib/catalog";
import { site } from "@/lib/content";

type State = "idle" | "sending" | "sent" | "fallback" | "error" | "too_many";

const FIELD =
  "w-full rounded-2xl border border-line bg-white px-4 py-3.5 text-[16px] text-ink outline-none transition-colors placeholder:text-subtle focus:border-brand";
const LABEL = "flex flex-col gap-2 text-sm font-medium text-ink";

/** Enquiry form. Falls back to a ready-made email when the server can't send. */
export function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [draft, setDraft] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const body = Object.fromEntries(form.entries()) as Record<string, string>;
    const service = servicePages.find((s) => s.slug === body.service)?.title ?? "";
    setDraft(
      `mailto:${site.email}?subject=${encodeURIComponent(`Enquiry from ${body.name}${service ? ` (${service})` : ""}`)}&body=${encodeURIComponent(
        [body.message, "", body.name, body.phone, body.company].filter((x, i) => x || i === 1).join("\n"),
      )}`,
    );
    setState("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      if (res.ok) return setState("sent");
      setState(res.status === 503 ? "fallback" : res.status === 429 ? "too_many" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "sent")
    return (
      <div role="status" className="flex flex-col gap-3 rounded-[28px] bg-[#f4f5f8] p-8">
        <span className="font-display text-[32px] font-semibold tracking-[-0.03em]">Thanks, we’ve got it.</span>
        <span className="text-muted">We reply within 24 hours on working days. Check your inbox (and spam folder) for our reply.</span>
      </div>
    );

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5 rounded-[28px] bg-[#f4f5f8] p-[clamp(20px,3vw,36px)]">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={LABEL}>
          Your name
          <input name="name" required maxLength={120} autoComplete="name" className={FIELD} />
        </label>
        <label className={LABEL}>
          Email
          <input name="email" type="email" required maxLength={200} autoComplete="email" className={FIELD} />
        </label>
        <label className={LABEL}>
          Phone or WhatsApp <span className="font-normal text-subtle">(optional)</span>
          <input name="phone" type="tel" maxLength={40} autoComplete="tel" className={FIELD} />
        </label>
        <label className={LABEL}>
          Company or website <span className="font-normal text-subtle">(optional)</span>
          <input name="company" maxLength={200} autoComplete="organization" className={FIELD} />
        </label>
        <label className={LABEL}>
          What do you need?
          <select name="service" defaultValue="" className={FIELD}>
            <option value="">Not sure yet</option>
            {servicePages.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
          </select>
        </label>
        <label className={LABEL}>
          Budget <span className="font-normal text-subtle">(optional)</span>
          <select name="budget" defaultValue="" className={FIELD}>
            <option value="">Prefer not to say</option>
            <option>Under $1,000</option>
            <option>$1,000 to $5,000</option>
            <option>$5,000 to $15,000</option>
            <option>Over $15,000</option>
          </select>
        </label>
      </div>
      <label className={LABEL}>
        Tell us about your project
        <textarea name="message" required minLength={10} maxLength={5000} rows={5} className={`${FIELD} resize-y`} />
      </label>
      {/* Honeypot for bots; hidden from people and screen readers. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={state === "sending"}
          className="rounded-full bg-ink px-7 py-4 font-semibold text-white transition-colors hover:bg-brand disabled:opacity-60"
        >
          {state === "sending" ? "Sending…" : "Send message"}
        </button>
        <span className="text-sm text-muted">We reply within 24 hours.</span>
      </div>

      <div aria-live="polite" className="text-[15px]">
        {state === "fallback" && (
          <p className="m-0 text-ink">
            Our form isn’t connected yet.{" "}
            <a href={draft} className="font-semibold text-brand underline">
              Send it by email instead
            </a>{" "}
            (your message is already filled in).
          </p>
        )}
        {state === "too_many" && <p className="m-0 text-ink">You’ve sent a few messages already. Please email us at {site.email}.</p>}
        {state === "error" && (
          <p className="m-0 text-ink">
            Something went wrong.{" "}
            <a href={draft} className="font-semibold text-brand underline">
              Send it by email instead
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
