"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { cn } from "@/lib/cn";
import { COUNTRIES, type CheckEvent, type PlatformKey, type PlatformResult, type Summary } from "@/lib/check/types";
import { headline, statusText } from "@/lib/check/text";
import { RollText } from "./motion/Buttons";

const TURNSTILE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const FIELD =
  "h-14 w-full min-w-0 rounded-2xl border border-navy-line bg-[#0f1630] px-5 text-[17px] text-white placeholder:text-navy-dim focus:border-brand-bright focus:outline-none disabled:opacity-60";

type Phase = "idle" | "running" | "done" | "failed";

const ERRORS: Record<string, string> = {
  too_many: "You’ve run a few checks already. Please try again in an hour, or book a free call below.",
  daily_cap: "We’ve reached today’s limit for automatic checks. Book a free call below and we’ll run yours with you.",
  bot_check_failed: "We couldn’t confirm you’re not a bot. Please try again.",
  invalid_input: "Please check the details and try again.",
};

/** Cloudflare Turnstile widget, only when a site key is set. Gives back a token. */
function useTurnstile(ref: React.RefObject<HTMLDivElement | null>) {
  const [token, setToken] = useState<string>();
  useEffect(() => {
    if (!TURNSTILE_KEY || !ref.current) return;
    type TS = { render: (el: HTMLElement, o: Record<string, unknown>) => string; remove: (id: string) => void };
    const w = window as unknown as { turnstile?: TS };
    let id: string | undefined;
    const render = () => {
      if (w.turnstile && ref.current && !id)
        id = w.turnstile.render(ref.current, { sitekey: TURNSTILE_KEY, theme: "dark", callback: setToken, "expired-callback": () => setToken(undefined) });
    };
    if (w.turnstile) render();
    else {
      const s = document.createElement("script");
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      s.async = true;
      s.onload = render;
      document.head.appendChild(s);
    }
    return () => {
      if (id) w.turnstile?.remove(id);
    };
  }, [ref]);
  return token;
}

function Dot({ r }: { r?: PlatformResult }) {
  const color = !r
    ? "bg-navy-dim animate-pulse"
    : r.status === "recommended"
      ? "bg-[#22c55e]"
      : r.status === "error"
        ? "bg-navy-dim"
        : r.status === "low" || r.status === "name_only"
          ? "bg-[#f5a623]"
          : "bg-[#ef4444]";
  return <span aria-hidden="true" className={cn("size-2.5 flex-none rounded-full", color)} />;
}

/** The free check: form, live progress per platform, then the result and an email step. */
export function VisibilityCheck({ platforms, prefill }: { platforms: string[]; prefill?: boolean }) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [rows, setRows] = useState<{ key: PlatformKey; label: string }[]>([]);
  const [results, setResults] = useState<Partial<Record<PlatformKey, PlatformResult>>>({});
  const [done, setDone] = useState<{ id: string; summary: Summary; demo: boolean }>();
  const [business, setBusiness] = useState("");
  const [error, setError] = useState<string>();
  const tsRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const token = useTurnstile(tsRef);

  // On the check page: fill in what the homepage form sent (?business=&city=), then focus the first empty field.
  useEffect(() => {
    const form = formRef.current;
    if (!prefill || !form) return;
    const q = new URLSearchParams(window.location.search);
    for (const name of ["business", "category", "city", "country", "website"]) {
      const v = q.get(name)?.slice(0, 200);
      const el = form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement | null;
      if (v && el && (el.tagName !== "SELECT" || [...(el as HTMLSelectElement).options].some((o) => o.value === v))) el.value = v;
    }
    if (q.has("business")) {
      const empty = [...form.querySelectorAll<HTMLInputElement>("input[required]")].find((el) => !el.value);
      empty?.focus({ preventScroll: true });
    }
  }, [prefill]);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = {
      business: String(f.get("business") ?? ""),
      category: String(f.get("category") ?? ""),
      city: String(f.get("city") ?? ""),
      country: String(f.get("country") ?? "IN"),
      website: String(f.get("website") ?? ""),
      turnstileToken: token,
    };
    setBusiness(body.business);
    setPhase("running");
    setError(undefined);
    setResults({});
    setDone(undefined);
    try {
      const res = await fetch("/api/check", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      if (!res.ok || !res.body) {
        const { error: code } = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(ERRORS[code ?? ""] ?? "Something went wrong. Please try again.");
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buf = "";
      for (;;) {
        const { value, done: end } = await reader.read();
        if (end) break;
        buf += decoder.decode(value, { stream: true });
        let nl;
        while ((nl = buf.indexOf("\n")) >= 0) {
          const line = buf.slice(0, nl).trim();
          buf = buf.slice(nl + 1);
          if (!line) continue;
          const ev = JSON.parse(line) as CheckEvent;
          if (ev.type === "start") setRows(ev.platforms);
          else if (ev.type === "platform") setResults((r) => ({ ...r, [ev.result.key]: ev.result }));
          else if (ev.type === "done") {
            setDone({ id: ev.id, summary: ev.summary, demo: ev.demo });
            setPhase("done");
          } else if (ev.type === "error") throw new Error(ev.message);
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setPhase("failed");
    }
  };

  const busy = phase === "running";

  return (
    <div className="flex w-full flex-col gap-6">
      <form ref={formRef} data-reveal="rise" onSubmit={onSubmit} className="grid w-full gap-2.5 sm:grid-cols-2" aria-describedby="check-note">
        <label className="sr-only" htmlFor="check-business">Your business</label>
        <input id="check-business" name="business" required minLength={2} maxLength={80} autoComplete="organization" placeholder="Your business" disabled={busy} className={FIELD} />
        <label className="sr-only" htmlFor="check-category">What you do</label>
        <input id="check-category" name="category" required minLength={2} maxLength={60} placeholder="What you do, e.g. dentist" disabled={busy} className={FIELD} />
        <label className="sr-only" htmlFor="check-city">City</label>
        <input id="check-city" name="city" required minLength={2} maxLength={60} autoComplete="address-level2" placeholder="City" disabled={busy} className={FIELD} />
        <label className="sr-only" htmlFor="check-country">Country</label>
        <select id="check-country" name="country" defaultValue="IN" disabled={busy} className={cn(FIELD, "cursor-pointer appearance-none")}>
          {COUNTRIES.map((c) => (
            <option key={c.code} value={c.code}>{c.name}</option>
          ))}
        </select>
        <label className="sr-only" htmlFor="check-website">Website (optional)</label>
        <input id="check-website" name="website" maxLength={200} inputMode="url" autoComplete="url" placeholder="Website (optional)" disabled={busy} className={FIELD} />
        <button
          type="submit"
          disabled={busy || Boolean(TURNSTILE_KEY && !token)}
          className="hv-roll h-14 cursor-pointer rounded-2xl bg-brand px-6 text-[17px] font-semibold text-white shadow-[0_12px_28px_rgba(31,79,224,0.35)] transition-colors hover:bg-brand-hover disabled:cursor-wait disabled:opacity-70"
        >
          <RollText>{busy ? "Checking…" : "Check my business"}</RollText>
        </button>
        {TURNSTILE_KEY && <div ref={tsRef} className="sm:col-span-2" />}
      </form>

      {phase === "idle" || phase === "failed" ? (
        <div data-reveal="fade" className="flex flex-col gap-3">
          <p id="check-note" className="m-0 text-sm text-dk-muted" aria-live="polite">
            {error ?? "Free check on"}
          </p>
          <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-2 p-0 text-sm text-dk-link">
            {platforms.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-brand-bright" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="flex w-full flex-col gap-5 rounded-3xl border border-navy-line bg-[#0f1630]/80 p-5 backdrop-blur sm:p-6">
          <ul className="m-0 grid list-none gap-2.5 p-0" aria-live="polite" aria-label="Check progress">
            {rows.map((p) => {
              const r = results[p.key];
              return (
                <li key={p.key} className="flex items-center gap-3 text-[15px]">
                  <Dot r={r} />
                  <span className="w-[7em] flex-none font-medium text-white">{p.label}</span>
                  <span className="min-w-0 text-dk-muted">{r ? statusText(r) : "Checking…"}</span>
                </li>
              );
            })}
          </ul>
          {done && <Result id={done.id} summary={done.summary} demo={done.demo} business={business} />}
        </div>
      )}
    </div>
  );
}

function Result({ id, summary, demo, business }: { id: string; summary: Summary; demo: boolean; business: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [link, setLink] = useState<string>();

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    const res = await fetch(`/api/check/${id}/email`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: f.get("email"), consent: f.get("consent") === "on" }),
    }).catch(() => undefined);
    if (!res?.ok) return setState("error");
    const data = (await res.json()) as { reportUrl: string };
    setLink(data.reportUrl);
    setState("sent");
  };

  const lead = summary.competitors[0];
  return (
    <div className="flex flex-col gap-4 border-t border-navy-line pt-5">
      {demo && <p className="m-0 w-fit rounded-full bg-[#f5a623]/15 px-3 py-1 text-xs font-semibold text-[#f5c46b]">Demo data, not a real check</p>}
      <p className="m-0 font-display text-[24px] leading-tight font-semibold tracking-[-0.02em] text-white text-balance">{headline(business, summary)}</p>
      {lead && lead.platforms.length > summary.recommendedBy && (
        <p className="m-0 text-[15px] text-dk-muted">
          {lead.name} shows up on {lead.platforms.length} of {summary.checked} when someone searches “{summary.query}”.
        </p>
      )}
      {summary.ai && summary.ai.answers > 0 && (
        <p className="m-0 text-[15px] text-dk-muted">
          AI tools named you in <strong className="text-white">{summary.ai.mentions} of {summary.ai.answers}</strong> answers ({summary.ai.visibility}% visibility, {summary.ai.shareOfVoice}% share of voice).
        </p>
      )}
      {state === "sent" && link ? (
        <div className="flex flex-wrap items-center gap-3">
          <p className="m-0 text-[15px] text-dk-text">Sent. Your full report is also here:</p>
          <a href={link} target="_blank" rel="noopener" className="rounded-full bg-white px-5 py-2.5 text-[15px] font-semibold text-ink hover:text-ink">
            Open my report ↗
          </a>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="flex flex-col gap-3">
          <p className="m-0 text-[15px] text-dk-text">Get the full report: who each one recommends, and why.</p>
          <div className="flex flex-wrap gap-2.5">
            <label className="sr-only" htmlFor="report-email">Email</label>
            <input id="report-email" name="email" type="email" required autoComplete="email" placeholder="you@business.com" className={cn(FIELD, "h-12 flex-[1_1_220px]")} />
            <button type="submit" disabled={state === "sending"} className="h-12 flex-[0_0_auto] cursor-pointer rounded-2xl bg-white px-5 text-[15px] font-semibold text-ink disabled:opacity-70">
              {state === "sending" ? "Sending…" : "Email me the report"}
            </button>
          </div>
          <label className="flex items-start gap-2.5 text-[13px] leading-snug text-dk-muted">
            <input name="consent" type="checkbox" required className="mt-0.5 size-4 flex-none accent-brand" />
            <span>
              Email me this report. Diziket may contact me about it. See our{" "}
              <a href="https://diziket.com/privacy-policy/" target="_blank" rel="noopener" className="underline">privacy policy</a>.
            </span>
          </label>
          {state === "error" && <p className="m-0 text-sm text-[#fca5a5]">That didn’t send. Please try again.</p>}
        </form>
      )}
    </div>
  );
}
