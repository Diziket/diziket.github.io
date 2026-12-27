import { cn } from "@/lib/cn";
import type { ReactNode } from "react";
import {
  services,
  site,
  stats,
  technologies,
  type ServiceIcon,
} from "@/lib/content";
import { PassArrow, RollText } from "./motion/Buttons";

const eyebrow = "font-mono text-[13px] tracking-[0.14em]";
const h2 =
  "m-0 font-display text-[clamp(36px,5vw,64px)] leading-none font-semibold tracking-[-0.03em] text-balance";

const iconPaths: Record<ServiceIcon, ReactNode> = {
  monitor: (
    <>
      <rect x="2.5" y="3.5" width="19" height="13" rx="2" />
      <path d="M8 21h8M12 16.5V21" />
    </>
  ),
  phone: (
    <>
      <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
      <path d="M11 18h2" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20.5 20.5-4.5-4.5" />
    </>
  ),
  megaphone: (
    <>
      <path d="M3 10v4a1 1 0 0 0 1 1h2.5L14 19V5L6.5 9H4a1 1 0 0 0-1 1Z" />
      <path d="M17.5 9a4 4 0 0 1 0 6M7 15l1.5 5H11l-1.2-4.6" />
    </>
  ),
  pen: (
    <>
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z" />
      <path d="m14.5 5.5 3 3" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 4.5-9 4.5-9-4.5Z" />
      <path d="m3 12 9 4.5 9-4.5M3 16.5 12 21l9-4.5" />
    </>
  ),
};

function ServiceIconSvg({ name }: { name: ServiceIcon }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-9"
    >
      {iconPaths[name]}
    </svg>
  );
}

export function Services() {
  return (
    <section id="services" data-slide className="bg-dots-soft">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-8 px-6 py-16 sm:gap-12 sm:py-[120px]">
        <div className="flex flex-wrap items-end justify-between gap-4 sm:gap-6">
          <div className="flex max-w-[680px] flex-col gap-3.5">
            <span data-reveal="fade" className={cn(eyebrow, "text-brand")}>
              WHAT WE DO
            </span>
            <h2 data-reveal="focus" className={h2}>
              Everything you need to build, launch and grow.
            </h2>
          </div>
          <p data-reveal="rise" className="m-0 max-w-[380px] text-[17px] leading-[1.6] text-pretty text-muted">
            One senior team for strategy, engineering and growth, so nothing gets lost between
            agencies.
          </p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(330px,100%),1fr))] gap-5">
          {services.map((s) => (
            // The wrapper reveals, so the card keeps its own hover transform.
            <div key={s.title} data-reveal="rise" className="flex">
              <a
                href={`#${s.slug}`}
                aria-label={`${s.title}: ${s.tagline} See it in detail`}
                className="card hv-pass flex flex-1 flex-col rounded-3xl border border-line-soft bg-white p-6 text-ink sm:p-7 shadow-[0_12px_32px_-14px_rgba(10,13,26,0.14)] hover:text-ink"
              >
                <span
                  aria-hidden="true"
                  className="flex size-14 items-center justify-center rounded-2xl border border-line-soft bg-[#F3F6FF] text-brand shadow-[0_4px_12px_-4px_rgba(31,79,224,0.18)]"
                >
                  <ServiceIconSvg name={s.icon} />
                </span>
                <strong className="mt-4 font-display text-2xl leading-tight font-bold tracking-[-0.02em]">
                  {s.title}
                </strong>
                <span className="mt-1.5 text-base text-pretty text-muted">{s.tagline}</span>
                <div className="mt-auto flex items-end justify-between gap-3 pt-6">
                  <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                    {s.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-line-soft bg-white px-3 py-1.5 text-[13px] font-semibold shadow-[0_2px_8px_rgba(10,13,26,0.07)]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <PassArrow className="size-10 flex-none rounded-full bg-brand text-white shadow-[0_6px_16px_-4px_rgba(31,79,224,0.5)]">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="size-5">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </PassArrow>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TechMarquee() {
  return (
    <section aria-label="Technologies we work with" className="bg-dots relative overflow-hidden">
      <div data-reveal="line" aria-hidden="true" className="h-px bg-line-soft" />
      <div className="mask-fade-x py-5 sm:py-6">
        {/* Two identical groups, each with trailing padding equal to the gap, so -50% loops seamlessly. */}
        <div className="marquee-track !gap-0">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1 || undefined}
              className="m-0 flex flex-none list-none gap-3 p-0 pr-3 sm:gap-3.5 sm:pr-3.5"
            >
              {technologies.map((t) => (
                <li
                  key={t.name}
                  className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white px-4 py-2.5 whitespace-nowrap sm:gap-3 sm:px-[22px] sm:py-3"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- small static SVG icons */}
                  <img src={t.icon} alt="" width={24} height={24} className="size-5 flex-none sm:size-6" />
                  <span className="font-display text-[15px] font-semibold tracking-[-0.01em] text-ink sm:text-lg">{t.name}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <div data-reveal="line" aria-hidden="true" className="h-px bg-line-soft" />
    </section>
  );
}

export function Stats() {
  return (
    <section className="bg-dots">
      <div className="mx-auto max-w-[1240px] px-6 pt-14 sm:pt-[120px]">
        <div className="grid grid-cols-2 overflow-hidden rounded-3xl border border-line bg-white shadow-[0_12px_32px_-18px_rgba(10,13,26,0.18)] sm:grid-cols-[repeat(auto-fit,minmax(240px,1fr))] sm:bg-white/40 sm:shadow-none">
          {/* Each cell draws a right and bottom border; the -1px margins push the
              outer ones under the container's clipped edge, so only inner dividers
              show at any column count. */}
          {stats.map((s) => (
            <div
              key={s.label}
              data-reveal="rise"
              className="-mr-px -mb-px flex min-w-0 flex-col gap-2 border-r border-b border-line px-5 py-6 sm:gap-1.5 sm:p-8"
            >
              {/* "count" counts up when the value is a single number, e.g. "120+". */}
              <span
                data-reveal="count"
                className={cn(
                  "font-display text-[40px] leading-none font-semibold tracking-[-0.035em] whitespace-nowrap tabular-nums sm:text-6xl",
                  s.accent && "text-brand",
                )}
              >
                {s.value}
              </span>
              <span className="text-sm leading-snug text-muted sm:text-[15px] sm:leading-normal">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactCta() {
  return (
    <section id="contact" className="bg-dots">
      <div className="mx-auto max-w-[1240px] px-6 pb-6">
        <div className="dk bg-dots-dark-strong relative flex flex-col items-center gap-6 overflow-hidden rounded-[32px] p-[clamp(44px,8vw,104px)] text-center text-dk-text">
          <div
            aria-hidden="true"
            className="blob absolute top-[20%] left-1/2 -ml-80 size-160 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(31,79,224,0.45), transparent 65%)" }}
          />
          <h2
            data-reveal="focus"
            className="relative m-0 font-display text-[clamp(40px,6.4vw,88px)] leading-[0.98] font-semibold tracking-[-0.035em] text-balance"
          >
            Have an idea?
            <br />
            Let’s build it.
          </h2>
          <p
            data-reveal="rise"
            className="relative m-0 max-w-[540px] text-lg leading-[1.6] text-pretty text-dk-muted"
          >
            Tell us what you’re building. You’ll get a clear plan, timeline and estimate within 48
            hours.
          </p>
          <div data-reveal="fade" className="relative">
            <a
              href={`mailto:${site.email}`}
              className="pill hv-roll flex items-center gap-2.5 rounded-full bg-brand px-[30px] py-[18px] text-[17px] font-semibold text-white hover:text-white"
            >
              <RollText>Book a free strategy call</RollText>
              <span aria-hidden="true" className="roll-icon">
                →
              </span>
            </a>
          </div>
          <span data-reveal="fade" className="relative font-mono text-sm text-dk-muted">
            {site.email} · {site.phone}
          </span>
        </div>
      </div>
      {/* Space under the card, so the footer curtain lifts from below it. */}
      <div className="h-[72px]" />
    </section>
  );
}
