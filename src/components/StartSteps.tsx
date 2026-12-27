import type { ReactNode } from "react";

/** Mock notification shown at the top of each step card. */
function Notice({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 shadow-[0_10px_24px_rgba(10,13,26,0.06)]">{children}</div>
  );
}

const STEPS: { notice: ReactNode; title: string; body: string; note: string }[] = [
  {
    notice: (
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <strong className="text-[15px]">Call with Diziket</strong>
          <span className="text-[13px] text-muted">Tuesday · 11:00 AM IST</span>
        </div>
        <span className="rounded-full bg-[#E6F6EE] px-2.5 py-1 text-xs font-semibold text-[#0E7A4F]">Accepted</span>
      </div>
    ),
    title: "Book a call",
    body: "Tell us what you sell and where. We tell you honestly what makes sense, in English or Hindi.",
    note: "A real conversation, not a sales pitch.",
  },
  {
    notice: (
      <div className="flex flex-col gap-1.5">
        <span className="flex justify-between text-[13px] text-muted">
          <strong className="text-ink">Diziket</strong>now
        </span>
        <strong className="text-[15px]">Your plan and quote</strong>
        <span className="text-[13px] text-muted">Here’s what we’d build for you, and what it costs.</span>
      </div>
    ),
    title: "Get your plan and quote",
    body: "Scoped to your business, not a package. You see exactly what you get and what it costs in rupees.",
    note: "Nothing to pay yet.",
  },
  {
    notice: (
      <div className="flex flex-col gap-2">
        {[
          ["Website", "You’re live"],
          ["Google Ads", "Every call tracked"],
          ["App", "Live on both stores"],
        ].map(([what, status]) => (
          <div key={what} className="flex justify-between gap-2 text-[13px]">
            <span>
              <strong>{what}</strong> · {status}
            </span>
            <span className="text-muted">now</span>
          </div>
        ))}
      </div>
    ),
    title: "We build it and keep it running",
    body: "You approve, we build and launch. Then we keep improving it every month.",
    note: "You pay when you approve.",
  },
];

/** "How you start": three step cards, each topped by a small notification. */
export function StartSteps() {
  return (
    <section id="how-you-start" aria-labelledby="start-title" className="bg-dots">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-8 px-6 py-16 sm:gap-12 sm:py-[120px]">
        <div className="flex flex-col items-center gap-3.5 text-center">
          <span data-reveal="fade" className="font-mono text-[13px] tracking-[0.14em] text-brand">
            HOW YOU START
          </span>
          <h2
            id="start-title"
            data-reveal="focus"
            className="m-0 font-display text-[clamp(36px,5vw,64px)] leading-none font-semibold tracking-[-0.035em] text-balance"
          >
            Three steps. No surprises.
          </h2>
        </div>

        <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4 p-0">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              data-reveal="rise"
              className="card flex flex-col gap-3 rounded-3xl border border-line bg-white p-5 sm:gap-[18px] sm:p-6"
            >
              <Notice>{s.notice}</Notice>
              <span className="font-mono text-[13px] tracking-[0.14em] text-brand">STEP {i + 1}</span>
              <h3 className="m-0 font-display text-2xl leading-tight sm:text-[28px] font-semibold tracking-[-0.03em]">{s.title}</h3>
              <p className="m-0 text-base leading-[1.6] text-pretty text-muted">{s.body}</p>
              <span className="mt-auto text-[15px] font-semibold text-brand">{s.note}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
