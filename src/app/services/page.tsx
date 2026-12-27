import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Minus } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { ServicesExplorer } from "@/components/ServicesExplorer";
import { tools, workSteps } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Services: websites, SEO, marketing, design and AI",
  description:
    "Website design and development, Shopify, SEO, social media, paid ads, email, content, design, consultancy and AI services from Diziket's remote team.",
  alternates: { canonical: "/services" },
};

const H2 = "m-0 font-display text-[clamp(36px,5vw,64px)] leading-none font-semibold tracking-[-0.035em] text-balance";

// What changes when one team does the work instead of several.
const COMPARE: { topic: string; apart: string; together: string }[] = [
  { topic: "Who you talk to", apart: "A different person for the site, the ads and the design", together: "One point of contact for everything" },
  { topic: "The plan", apart: "Each supplier plans only their own part", together: "One plan that covers every service" },
  { topic: "Joining the work up", apart: "You pass files and logins between suppliers", together: "We handle the hand-offs inside the team" },
  { topic: "Adding a service later", apart: "Find, brief and onboard someone new", together: "Ask the team you already work with" },
];

function Compare() {
  return (
    <section aria-labelledby="compare-title" className="bg-dots">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-12 px-6 py-[clamp(80px,10vw,120px)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="compare-title" data-reveal="focus" className={`${H2} max-w-[640px]`}>
            Why one team beats four suppliers
          </h2>
          <p data-reveal="rise" className="m-0 max-w-[380px] text-[17px] leading-[1.6] text-pretty text-muted">
            Your website, search, ads and design all affect each other. It works better when the same people do them.
          </p>
        </div>
        <div data-reveal="rise" className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col rounded-3xl border border-line bg-white/70 p-6 sm:p-8">
            <h3 className="m-0 text-[15px] font-semibold text-muted">Hiring separately</h3>
            <ul className="m-0 mt-5 flex list-none flex-col p-0">
              {COMPARE.map((c) => (
                <li key={c.topic} className="flex gap-3.5 border-t border-line py-4 first:border-t-0 first:pt-0">
                  <span aria-hidden="true" className="mt-0.5 flex size-6 flex-none items-center justify-center rounded-full bg-line-soft text-subtle">
                    <Minus className="size-3.5" strokeWidth={3} />
                  </span>
                  <span className="flex flex-col gap-0.5">
                    <strong className="text-[15px] font-semibold text-muted">{c.topic}</strong>
                    <span className="text-[16px] leading-[1.5] text-muted">{c.apart}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="dk bg-dots-dark-strong relative flex flex-col overflow-hidden rounded-3xl p-6 text-dk-text sm:p-8">
            <div
              aria-hidden="true"
              className="absolute -top-40 -right-40 size-96 rounded-full"
              style={{ background: "radial-gradient(circle, rgba(31,79,224,0.45), transparent 65%)" }}
            />
            <h3 className="relative m-0 text-[15px] font-semibold text-dk-link">With Diziket</h3>
            <ul className="relative m-0 mt-5 flex list-none flex-col p-0">
              {COMPARE.map((c) => (
                <li key={c.topic} className="flex gap-3.5 border-t border-navy-line py-4 first:border-t-0 first:pt-0">
                  <span aria-hidden="true" className="mt-0.5 flex size-6 flex-none items-center justify-center rounded-full bg-brand text-white">
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  <span className="flex flex-col gap-0.5">
                    <strong className="text-[15px] font-semibold text-dk-muted">{c.topic}</strong>
                    <span className="text-[16px] leading-[1.5] font-medium text-dk-heading">{c.together}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItRuns() {
  return (
    <section aria-labelledby="runs-title" className="bg-dots-soft">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-14 px-6 py-[clamp(80px,10vw,120px)]">
        <div className="flex flex-col items-center gap-4 text-center">
          <h2 id="runs-title" data-reveal="focus" className={H2}>
            Every service runs the same way
          </h2>
          <p data-reveal="rise" className="m-0 max-w-[520px] text-[17px] leading-[1.6] text-pretty text-muted">
            Whether it&rsquo;s a logo or a full marketing plan, you always know what happens next.
          </p>
        </div>
        <ol data-reveal="rise" className="relative m-0 grid list-none gap-8 p-0 md:grid-cols-4 md:gap-6">
          {/* The track the steps sit on */}
          <span aria-hidden="true" className="absolute top-[22px] right-[12.5%] left-[12.5%] hidden h-0.5 rounded-full bg-tint md:block" />
          <span aria-hidden="true" className="absolute top-2 bottom-2 left-[21px] w-0.5 rounded-full bg-tint md:hidden" />
          {workSteps.map((step, i) => (
            <li key={step.title} className="relative flex gap-5 md:flex-col md:items-center md:gap-5 md:text-center">
              <span
                aria-hidden="true"
                className="flex size-11 flex-none items-center justify-center rounded-full border-4 border-[#f9fafc] bg-brand font-display text-[17px] font-semibold text-white tabular-nums shadow-[0_6px_16px_-4px_rgba(31,79,224,0.5)]"
              >
                {i + 1}
              </span>
              <span className="flex flex-col gap-1.5">
                <h3 className="m-0 font-display text-[22px] leading-tight font-semibold tracking-[-0.02em]">{step.title}</h3>
                <p className="m-0 max-w-[260px] text-[15px] leading-[1.6] text-pretty text-muted">{step.text}</p>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const FREE_CHECKS = [
  { href: "/check", title: "Visibility check", short: "See whether customers find you on Google and in AI answers." },
  ...tools.map((t) => ({ href: `/tools/${t.slug}`, title: t.title.replace(/ Tool$/, ""), short: t.short })),
];

function FreeChecks() {
  return (
    <section aria-labelledby="free-title" className="bg-dots">
      <div className="mx-auto max-w-[1240px] px-6 pt-[clamp(80px,10vw,120px)] pb-[clamp(56px,7vw,88px)]">
        <div className="grid gap-10 rounded-[32px] border border-line bg-white p-6 sm:p-10 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
          <div className="flex flex-col gap-4">
            <h2
              id="free-title"
              data-reveal="focus"
              className="m-0 font-display text-[clamp(30px,3.4vw,44px)] leading-[1.02] font-semibold tracking-[-0.03em] text-balance"
            >
              Not ready to talk? Start with a free check.
            </h2>
            <p data-reveal="rise" className="m-0 max-w-[380px] text-[17px] leading-[1.6] text-pretty text-muted">
              Free tools from our team that show where you stand today.
            </p>
          </div>
          <ul data-reveal="rise" className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
            {FREE_CHECKS.map((t) => (
              <li key={t.href} className="flex">
                <Link
                  href={t.href}
                  className="card hv-pass flex flex-1 items-start justify-between gap-4 rounded-2xl border border-line-soft bg-surface p-5 text-ink hover:text-ink"
                >
                  <span className="flex flex-col gap-1">
                    <strong className="font-display text-[18px] leading-snug font-semibold tracking-[-0.015em]">{t.title}</strong>
                    <span className="text-[14px] leading-[1.5] text-pretty text-muted">{t.short}</span>
                  </span>
                  <ArrowRight aria-hidden="true" className="mt-1 size-5 flex-none text-brand" strokeWidth={2.4} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default function ServicesPage() {
  return (
    <PageShell>
      <ServicesExplorer />
      <Compare />
      <HowItRuns />
      <FreeChecks />
    </PageShell>
  );
}
