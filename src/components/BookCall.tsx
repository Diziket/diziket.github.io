"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { bookableDays, CALL_MINUTES, dayLabel, googleCalendarLink, slotLabel, slotStart, timeLabel } from "@/lib/booking";
import { contact, navServiceGroups } from "@/lib/content";

/**
 * "Book a call" popup. Any link or button whose label starts with "Book a call" /
 * "Book a free call" (or that has data-book-call) opens it instead of going to
 * its href, so every such button on the site books in place; without
 * JavaScript the links still go to the contact page. Posts to /api/book.
 */

const TOPICS = [...navServiceGroups.map((g) => g.title), "Not sure yet"];
// "call" may run straight into the next text, e.g. a card's "Book a free call30 minutes…".
const LABEL = /^\s*book\s+(a\s+)?(free\s+)?call(?![a-z])/i;

type Result = { kind: "ok"; confirmed: boolean } | { kind: "error"; code: string };

const field =
  "w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-[15px] text-ink outline-none transition-colors placeholder:text-subtle focus:border-brand focus:ring-2 focus:ring-brand/15";
const lbl = "flex flex-col gap-1.5 text-[13px] font-medium text-ink/80";

export function BookCall() {
  const ref = useRef<HTMLDialogElement>(null);
  const [days, setDays] = useState<ReturnType<typeof bookableDays>>([]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [saved, setSaved] = useState<{ name: string; phone: string; business: string; topic: string } | null>(null);

  const open = useCallback(() => {
    const d = bookableDays();
    setDays(d);
    setDate((cur) => (d.some((x) => x.date === cur) ? cur : (d[0]?.date ?? "")));
    setTime("");
    setResult(null);
    ref.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  }, []);

  const close = useCallback(() => ref.current?.close(), []);

  // Open from any "Book a call" button on the page.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const el = (e.target as Element | null)?.closest?.("a, button");
      if (!el || ref.current?.contains(el)) return;
      const text = (el.textContent ?? "").slice(0, 60);
      if (!el.hasAttribute("data-book-call") && !LABEL.test(text)) return;
      e.preventDefault();
      open();
    };
    const onOpen = () => open();
    document.addEventListener("click", onClick, true);
    window.addEventListener("dz:book-call", onOpen);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("dz:book-call", onOpen);
    };
  }, [open]);

  const times = days.find((d) => d.date === date)?.times ?? [];

  // The visitor's own time for the slot, when they aren't on India time.
  const local = useMemo(() => {
    if (!date || !time) return "";
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (zone === "Asia/Kolkata" || zone === "Asia/Calcutta") return "";
    return slotStart(date, time).toLocaleString("en-GB", { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZoneName: "short" });
  }, [date, time]);

  const whatsappText = (s: { name: string; phone: string; business: string; topic: string }) =>
    `Hi Diziket, I'd like to book a call.\nWhen: ${date && time ? slotLabel(date, time) : "any time"}\nName: ${s.name}\nPhone: ${s.phone}${s.business ? `\nBusiness: ${s.business}` : ""}${s.topic ? `\nAbout: ${s.topic}` : ""}`;

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    if (!time) {
      setResult({ kind: "error", code: "time" });
      return;
    }
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const s = { name: get("name"), phone: get("phone"), business: get("business"), topic: get("topic") };
    setSaved(s);
    setSending(true);
    setResult(null);
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...s, email: get("email"), notes: get("notes"), website: get("website"), date, time, local, page: location.pathname }),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok) setResult({ kind: "ok", confirmed: body.confirmed !== false });
      else setResult({ kind: "error", code: body.error ?? (res.status === 404 ? "email_off" : "send_failed") });
    } catch {
      setResult({ kind: "error", code: "send_failed" });
    } finally {
      setSending(false);
    }
  }

  const errorText: Record<string, string> = {
    time: "Pick a time for the call.",
    slot: "That time has just gone. Please pick another.",
    invalid: "Check your name, phone and email, then try again.",
    too_many: "Too many requests from here. Please message us on WhatsApp instead.",
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby="bk-title"
      onClose={() => (document.documentElement.style.overflow = "")}
      onClick={(e) => e.target === ref.current && close()}
      className="bk m-auto w-[min(560px,calc(100vw-24px))] max-w-none overflow-visible rounded-[28px] bg-transparent p-0 text-ink backdrop:bg-[#0a0d1a]/55 backdrop:backdrop-blur-sm"
    >
      <div className="max-h-[calc(100dvh-24px)] overflow-y-auto rounded-[28px] bg-white p-5 shadow-[0_40px_80px_-30px_rgba(10,13,26,0.45)] sm:p-7">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[11px] tracking-[0.16em] text-brand">FREE · {CALL_MINUTES} MINUTES</span>
            <h2 id="bk-title" className="m-0 font-display text-[26px] leading-tight font-semibold tracking-[-0.03em] sm:text-[30px]">
              {result?.kind === "ok" ? "You’re booked." : "Book a quick call"}
            </h2>
            {result?.kind !== "ok" && <p className="m-0 text-[14px] text-muted">A senior person calls you. {contact.hours}.</p>}
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="flex size-10 flex-none items-center justify-center rounded-full border border-line text-[20px] leading-none text-muted transition-colors hover:border-ink hover:text-ink"
          >
            ×
          </button>
        </div>

        {result?.kind === "ok" ? (
          <div className="flex flex-col gap-4">
            <div className="rounded-2xl bg-[#f4f6fb] p-4">
              <p className="m-0 text-[17px] font-semibold">{slotLabel(date, time)}</p>
              {local && <p className="m-0 mt-0.5 text-[14px] text-muted">{local} your time</p>}
              <p className="m-0 mt-2 text-[15px] text-ink/80">We’ll call you on {saved?.phone}.</p>
            </div>
            <p className="m-0 text-[15px] leading-relaxed text-ink/80">
              {result.confirmed
                ? "We’ve emailed you a confirmation with a calendar invite. Our team has the details too."
                : "Our team has your booking and will confirm shortly."}
            </p>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={googleCalendarLink(date, time, "Call with Diziket", `Free ${CALL_MINUTES}-minute call. We'll call you on ${saved?.phone}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-brand px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-ink"
              >
                Add to Google Calendar
              </a>
              {saved && (
                <a
                  href={`${contact.whatsapp}?text=${encodeURIComponent(whatsappText(saved))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line px-5 py-3 text-[15px] font-semibold text-ink transition-colors hover:border-ink"
                >
                  Also send on WhatsApp
                </a>
              )}
            </div>
          </div>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-5">
            <fieldset className="m-0 flex min-w-0 flex-col gap-2.5 border-0 p-0">
              <legend className="mb-2.5 p-0 text-[13px] font-medium text-ink/80">Pick a day</legend>
              <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:thin]">
                {days.map((d) => {
                  const [wd, ...rest] = dayLabel(d.date).split(" ");
                  const on = d.date === date;
                  return (
                    <button
                      key={d.date}
                      type="button"
                      aria-pressed={on}
                      onClick={() => {
                        setDate(d.date);
                        setTime("");
                      }}
                      className={`flex min-w-[64px] flex-none flex-col items-center rounded-2xl border px-3 py-2 transition-colors ${on ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink/40"}`}
                    >
                      <span className={`text-[12px] ${on ? "text-white/70" : "text-muted"}`}>{wd}</span>
                      <span className="text-[14px] font-semibold whitespace-nowrap">{rest.join(" ")}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="m-0 flex min-w-0 flex-col border-0 p-0">
              <legend className="mb-2.5 p-0 text-[13px] font-medium text-ink/80">Pick a time (IST)</legend>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {times.map((t) => (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={t === time}
                    onClick={() => setTime(t)}
                    className={`rounded-xl border py-2 text-[14px] font-medium transition-colors ${t === time ? "border-brand bg-brand text-white" : "border-line bg-white text-ink hover:border-brand/50"}`}
                  >
                    {timeLabel(t)}
                  </button>
                ))}
              </div>
              {local && <p className="m-0 mt-2 text-[13px] text-muted">That’s {local} your time.</p>}
            </fieldset>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className={lbl}>
                Full name *
                <input name="name" required autoComplete="name" defaultValue={saved?.name} className={field} />
              </label>
              <label className={lbl}>
                Phone / WhatsApp *
                <input name="phone" type="tel" required autoComplete="tel" placeholder="+91" defaultValue={saved?.phone} className={field} />
              </label>
              <label className={lbl}>
                Email *
                <input name="email" type="email" required autoComplete="email" className={field} />
              </label>
              <label className={lbl}>
                Business name
                <input name="business" autoComplete="organization" defaultValue={saved?.business} className={field} />
              </label>
              <label className={`${lbl} sm:col-span-2`}>
                What’s it about?
                <select name="topic" defaultValue={saved?.topic ?? ""} className={field}>
                  <option value="">Choose one (optional)</option>
                  {TOPICS.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label className={`${lbl} sm:col-span-2`}>
                Anything we should know?
                <textarea name="notes" rows={2} className={`${field} resize-y`} />
              </label>
              {/* Honeypot: hidden from people, filled by bots. */}
              <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            </div>

            {result?.kind === "error" &&
              (errorText[result.code] ? (
                <p role="alert" className="m-0 rounded-xl bg-[#fff4f2] px-4 py-3 text-[14px] text-[#b42318]">
                  {errorText[result.code]}
                </p>
              ) : (
                <div role="alert" className="flex flex-col gap-2.5 rounded-xl bg-[#fff8eb] px-4 py-3 text-[14px] text-ink/85">
                  <span>We couldn’t book it online just now. Send it to us on WhatsApp and we’ll confirm your slot.</span>
                  {saved && (
                    <a
                      href={`${contact.whatsapp}?text=${encodeURIComponent(whatsappText(saved))}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-fit rounded-full bg-[#25d366] px-4 py-2 font-semibold text-white"
                    >
                      Send on WhatsApp
                    </a>
                  )}
                </div>
              ))}

            <button
              type="submit"
              disabled={sending}
              className="rounded-full bg-ink px-6 py-3.5 text-[16px] font-semibold text-white transition-colors hover:bg-brand disabled:opacity-60"
            >
              {sending ? "Booking…" : time ? `Book ${dayLabel(date)}, ${timeLabel(time)}` : "Book my call"}
            </button>
            <p className="m-0 text-center text-[12px] text-subtle">We’ll only use your details to arrange this call.</p>
          </form>
        )}
      </div>
    </dialog>
  );
}
