import { Suspense, type ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCheck } from "@/lib/check/store";
import { SENTIMENT_TEXT, SOURCE_TEXT, namedText, overallLabel, statusText } from "@/lib/check/text";
import type { CheckRecord, PlatformKey, PlatformResult } from "@/lib/check/types";
import { contact, site } from "@/lib/content";
import { cn } from "@/lib/cn";
import { Wordmark } from "@/components/Logo";
import { PrintButton } from "@/components/PrintButton";

// The free visibility report, at an unguessable link. Not indexed by search engines.

export const metadata: Metadata = {
  title: "Your free visibility report",
  robots: { index: false, follow: false },
};

const MONO: Record<PlatformKey, string> = { google: "G", maps: "M", chatgpt: "GPT", perplexity: "P", gemini: "Ge", claude: "Cl", grok: "Gr" };

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <main className="min-h-dvh bg-[#f4f5f8] text-ink print:bg-white">
      <Suspense fallback={<p className="mx-auto max-w-[880px] px-6 py-24 text-muted">Loading your report…</p>}>
        <Report params={params} />
      </Suspense>
    </main>
  );
}

async function Report({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const rec = await getCheck(id);
  if (!rec) notFound();
  const date = new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }).format(new Date(rec.createdAt));
  const checked = rec.results.filter((r) => r.status !== "not_checked");
  return (
    <div className="mx-auto flex max-w-[880px] flex-col gap-6 px-4 py-8 sm:px-6 sm:py-12">
      <header className="flex items-center justify-between gap-4">
        <Link href="/" aria-label={`${site.name} home`}>
          <Wordmark size={24} footer />
        </Link>
        <div className="flex items-center gap-3 text-sm text-muted">
          <span>Free report · {date}</span>
          <PrintButton className="cursor-pointer rounded-full border border-line bg-white px-4 py-2 font-medium text-ink hover:border-ink print:hidden" />
        </div>
      </header>

      {rec.demo && (
        <p className="m-0 rounded-2xl bg-[#fff4e0] px-5 py-3 text-sm font-medium text-[#8a5a00]">
          Demo data: made-up results for testing. Not a real check.
        </p>
      )}

      <Card className="gap-7">
        <div className="flex flex-col gap-3">
          <h1 className="m-0 font-display text-[clamp(34px,5.5vw,56px)] leading-[1.02] font-semibold tracking-[-0.04em] text-balance">
            Who new customers find for “{rec.summary.query}”
          </h1>
          <p className="m-0 text-lg text-muted">
            We searched like a new customer in {rec.input.city}. Here’s who {checked.length} places show them.
          </p>
        </div>
        <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-3 lg:grid-cols-4">
          {checked.map((r) => (
            <li key={r.key} className="flex flex-col gap-2 rounded-2xl border border-line bg-[#f9fafc] p-4">
              <div className="flex items-center gap-2.5">
                <Mono k={r.key} on />
                <span className="font-semibold">{r.label}</span>
              </div>
              <span className={cn("text-sm font-medium", tone(r))}>{statusText(r)}</span>
              <span className="text-sm text-muted">{r.named[0]?.name ?? "—"}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Card>
        <H2>Who they find instead</H2>
        <ul className="m-0 flex list-none flex-col gap-2 p-0">
          {rec.summary.competitors.map((c) => (
            <li key={c.name} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#f4f5f8] px-5 py-4">
              <span className="text-[17px] font-medium">{c.name}</span>
              <span className="flex items-center gap-3">
                <span className="flex gap-1">
                  {checked.map((r) => (
                    <Mono key={r.key} k={r.key} on={c.platforms.includes(r.key)} small />
                  ))}
                </span>
                <span className="flex w-[7em] flex-col text-right text-sm text-muted">
                  <span>{c.platforms.length} of {rec.summary.checked}</span>
                  {c.mentions ? <span className="text-xs">{c.mentions} AI answers</span> : null}
                </span>
              </span>
            </li>
          ))}
          <li className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-brand px-5 py-4 text-white">
            <span className="text-[17px] font-semibold">{rec.input.business}</span>
            <span className="text-sm text-white/85">{overallLabel(rec.summary)}</span>
          </li>
        </ul>
      </Card>

      {rec.summary.aiChecked > 0 && <AiSection rec={rec} />}
      <SourcesSection rec={rec} />
      <MapsSection rec={rec} />
      <PlanSection rec={rec} />

      <p className="m-0 px-2 text-center text-[13px] text-subtle">
        A snapshot from {date}, not a guarantee. Results change by day, device and location.
      </p>
    </div>
  );
}

function AiSection({ rec }: { rec: CheckRecord }) {
  const ai = rec.results.filter((r) => r.kind === "ai" && r.status !== "not_checked");
  const s = rec.summary;
  const m = s.ai;
  const title =
    s.aiRecommendedBy > 0
      ? `${s.aiRecommendedBy} of ${s.aiChecked} AI tools recommend you`
      : s.aiKnownBy > 0
        ? "AI tools know you. They don’t recommend you."
        : "AI tools don’t know you yet";
  const about = ai.find((r) => r.about)?.about;
  const qs = m?.questions ?? [`Which ${rec.input.category} in ${rec.input.city} would you recommend?`];
  return (
    <Card>
      <H2>{title}</H2>
      {m && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <Stat label="Visibility" value={`${m.visibility}%`} sub={`Named in ${m.mentions} of ${m.answers} answers`} />
          <Stat label="Share of voice" value={`${m.shareOfVoice}%`} sub="Of all businesses named" />
          <Stat label="Named first" value={String(m.first)} sub={`Of ${m.answers} answers`} />
          <Stat label="Average place" value={m.avgPosition ? `#${m.avgPosition}` : "—"} sub="When you’re named" />
          <Stat label="Sentiment" value={m.sentiment === undefined ? "—" : `${m.sentiment}/100`} sub="When asked about you" />
          <Stat label="Cite your website" value={`${m.citedBy} of ${s.aiChecked}`} sub="AI tools" />
        </div>
      )}
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-3 rounded-2xl bg-[#f4f5f8] p-5">
          <span className="text-sm text-muted">Asked about you by name</span>
          <span className="font-display text-xl font-medium">“Tell me about {rec.input.business}”</span>
          <span className="text-[15px]">
            <strong>{s.aiKnownBy} of {s.aiChecked}</strong> know you. That’s how past customers and referrals check you out.
          </span>
          {about && <span className="border-l-2 border-line pl-3 text-[15px] text-muted">What they say: {about}</span>}
        </div>
        <div className="flex flex-col gap-3 rounded-2xl bg-[#f4f5f8] p-5">
          <span className="text-sm text-muted">Asked what a new customer asks</span>
          {qs.map((q) => (
            <span key={q} className="font-display text-lg leading-snug font-medium">“{q}”</span>
          ))}
          <ul className="m-0 flex list-none flex-col gap-1.5 p-0 text-[15px]">
            {ai.map((r) => (
              <li key={r.key} className="flex items-center gap-2">
                <Mono k={r.key} on small />
                {r.status === "recommended" ? <strong className="text-brand">{rec.input.business}</strong> : (r.named[0]?.name ?? "No clear pick")}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <ul className="m-0 flex list-none flex-col gap-2 p-0">
        {ai.map((r) => (
          <li key={r.key} className="grid gap-1.5 rounded-2xl border border-line px-5 py-3.5 sm:grid-cols-[9em_1fr_auto] sm:items-center sm:gap-4">
            <span className="flex items-center gap-2.5 font-semibold">
              <Mono k={r.key} on small />
              {r.label}
            </span>
            <span className="flex flex-col text-[15px]">
              <span className={cn("font-medium", tone(r))}>{statusText(r)}</span>
              <span className="text-muted">{r.status === "error" ? "" : namedText(r)}</span>
            </span>
            <span className="text-sm text-muted">
              {r.sentiment ? `${SENTIMENT_TEXT[r.sentiment]} about you` : ""}
              {r.cited ? `${r.sentiment ? " · " : ""}Cites your site` : ""}
              {r.noSearch ? `${r.sentiment || r.cited ? " · " : ""}Answered without live web search` : ""}
            </span>
          </li>
        ))}
      </ul>
      <p className="m-0 text-[13px] text-subtle">
        How we measure: each AI tool is asked the question{qs.length > 1 ? "s" : ""} above with web search on, as if from {rec.input.city}. Visibility is the share of
        answers that name you; share of voice is your share of every business named; sentiment scores positive 100, neutral or mixed 50,
        negative 0. AI answers change from one ask to the next, so treat these as a snapshot.
      </p>
    </Card>
  );
}

function SourcesSection({ rec }: { rec: CheckRecord }) {
  const sites = rec.summary.sources ?? [];
  if (!sites.length) return null;
  const listOn = sites.filter((x) => x.type === "directory" || x.type === "social");
  return (
    <Card>
      <H2>The sites AI tools trust for this search</H2>
      <p className="m-0 text-[17px] text-muted">
        These are the pages the AI tools read before answering. If you’re not on them, you’re much less likely to be named.
      </p>
      <ul className="m-0 flex list-none flex-col gap-2 p-0">
        {sites.map((x) => (
          <li key={x.domain} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#f4f5f8] px-5 py-3.5">
            <span className="font-medium">{x.domain}</span>
            <span className="flex items-center gap-3 text-sm">
              <span className={cn("rounded-full px-2.5 py-1 font-medium", x.type === "yours" ? "bg-brand text-white" : x.type === "competitor" ? "bg-[#fde2e0] text-[#a3281f]" : "bg-white text-muted")}>
                {SOURCE_TEXT[x.type]}
              </span>
              <span className="text-right whitespace-nowrap text-muted">
                Used by {x.count} of {rec.summary.aiChecked}
              </span>
            </span>
          </li>
        ))}
      </ul>
      {listOn.length > 0 && (
        <p className="m-0 text-[15px]">
          <strong>Quick win:</strong> make sure you have a complete, up-to-date profile on {listOn.slice(0, 3).map((x) => x.domain).join(", ")}.
        </p>
      )}
    </Card>
  );
}

function MapsSection({ rec }: { rec: CheckRecord }) {
  const m = rec.results.find((r) => r.key === "maps" && r.status !== "not_checked" && r.status !== "error");
  if (!m) return null;
  const n = (v?: number) => (v === undefined ? "—" : v.toLocaleString("en-GB"));
  return (
    <Card>
      <H2>On Google Maps</H2>
      <p className="m-0 text-[17px] text-muted">
        {m.position ? `You show at #${m.position} for “${rec.input.category} in ${rec.input.city}”. ` : `You don’t show in the top 20 for “${rec.input.category} in ${rec.input.city}”. `}
        Most people only look at the top 3.
      </p>
      <div className="grid grid-cols-2 gap-3">
        <Stat label="Your rating" value={n(m.you?.rating)} sub={`${n(m.you?.reviews)} reviews`} />
        <Stat label="Top 3 average" value={n(m.top?.rating)} sub={`${n(m.top?.reviews)} reviews`} />
      </div>
    </Card>
  );
}

function PlanSection({ rec }: { rec: CheckRecord }) {
  const lead = rec.summary.competitors[0];
  return (
    <Card className="break-inside-avoid">
      <H2>Your plan to get recommended</H2>
      <div className="relative">
        {/* Placeholder lines, blurred: the real plan is made on the call. */}
        <ol aria-hidden="true" className="m-0 flex list-none flex-col gap-3 p-0 blur-[6px] select-none">
          {["Fix what stops Google trusting your listing", `What ${lead?.name ?? "the leaders"} does that you don’t`, "The pages and reviews that get you named by AI", "What it would cost, and what it could bring in"].map((t, i) => (
            <li key={t} className="flex items-center gap-4 rounded-2xl bg-[#f4f5f8] px-5 py-4">
              <span className="grid size-9 flex-none place-items-center rounded-full bg-brand font-semibold text-white">{i + 1}</span>
              <span className="text-[17px]">{t}</span>
            </li>
          ))}
        </ol>
        <div className="absolute inset-0 grid place-items-center">
          <p className="m-0 rounded-full bg-white px-5 py-2.5 text-center text-[15px] font-semibold shadow-[0_10px_30px_-10px_rgba(10,13,26,0.3)]">
            We go through this with you on a free 15-minute call
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-4 rounded-3xl bg-ink p-6 text-white sm:p-8">
        <p className="m-0 font-display text-[28px] leading-tight font-semibold tracking-[-0.02em]">
          Want to know why, and how to fix it?
        </p>
        <p className="m-0 text-white/75">No cost and nothing to sign. If it’s not a fit, we’ll tell you.</p>
        <div className="flex flex-wrap gap-2.5 print:hidden">
          {contact.phones.map((p) => (
            <a key={p.href} href={p.href} className="rounded-full bg-white px-5 py-3 text-[15px] font-semibold text-ink hover:text-ink">
              Call {p.label}
            </a>
          ))}
          <a href={contact.whatsapp} target="_blank" rel="noopener" className="rounded-full border border-white/30 px-5 py-3 text-[15px] font-semibold text-white hover:text-white">
            WhatsApp us
          </a>
          <a href={`mailto:${site.email}?subject=${encodeURIComponent(`Visibility report: ${rec.input.business}`)}`} className="rounded-full border border-white/30 px-5 py-3 text-[15px] font-semibold text-white hover:text-white">
            {site.email}
          </a>
        </div>
        <p className="m-0 hidden text-white/80 print:block">
          Call {contact.phones.map((p) => p.label).join(" or ")} · {site.email}
        </p>
      </div>
    </Card>
  );
}

function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cn("flex flex-col gap-5 rounded-3xl bg-white p-6 shadow-[0_1px_0_rgba(10,13,26,0.04)] sm:p-8 print:break-inside-avoid print:shadow-none print:ring-1 print:ring-line", className)}>{children}</section>;
}

function H2({ children }: { children: ReactNode }) {
  return <h2 className="m-0 font-display text-[clamp(24px,3vw,32px)] leading-tight font-semibold tracking-[-0.03em] text-balance">{children}</h2>;
}

function Stat({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-2xl bg-[#f4f5f8] p-5">
      <span className="text-sm text-muted">{label}</span>
      <span className="font-display text-[32px] leading-none font-semibold">{value}</span>
      <span className="text-sm text-muted">{sub}</span>
    </div>
  );
}

function Mono({ k, on, small }: { k: PlatformKey; on?: boolean; small?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid flex-none place-items-center rounded-full font-mono font-medium",
        small ? "size-6 text-[9px]" : "size-8 text-[11px]",
        on ? "bg-ink text-white" : "bg-line text-subtle",
      )}
    >
      {MONO[k]}
    </span>
  );
}

function tone(r: PlatformResult) {
  if (r.status === "recommended") return "text-[#0e7a4f]";
  if (r.status === "low" || r.status === "name_only") return "text-[#a15c00]";
  if (r.status === "not_found") return "text-[#c0362c]";
  return "text-muted";
}
