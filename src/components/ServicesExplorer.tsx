"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowDown, ArrowRight, Check, ChevronDown, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { serviceGroups, servicePages, type ServiceGroup } from "@/lib/catalog";
import { RollText } from "./motion/Buttons";

// Goals a visitor arrives with, mapped to the services that answer them.
const GOALS: { id: string; label: string; services: string[] }[] = [
  {
    id: "enquiries",
    label: "Get more enquiries",
    services: ["website-design-development", "search-engine-optimization", "search-engine-marketing", "pay-per-click-marketing"],
  },
  {
    id: "website",
    label: "Launch a new website",
    services: ["website-design-development", "custom-website-development", "logo-design", "content-writing"],
  },
  {
    id: "sell",
    label: "Sell online",
    services: ["shopify-website-development", "social-media-marketing", "email-marketing", "pay-per-click-marketing"],
  },
  {
    id: "google",
    label: "Get found on Google",
    services: ["search-engine-optimization", "search-engine-marketing", "content-writing"],
  },
  {
    id: "social",
    label: "Grow on social media",
    services: ["social-media-management", "social-media-marketing", "graphic-designing"],
  },
  {
    id: "brand",
    label: "Refresh my brand",
    services: ["logo-design", "graphic-designing", "ui-ux-design"],
  },
  {
    id: "ai",
    label: "Save time with AI",
    services: ["ai-services", "consultancy", "custom-website-development"],
  },
];

export const groupId = (g: ServiceGroup) => g.toLowerCase().replace(/[^a-z]+/g, "-").replace(/-$/, "");

export function ServicesExplorer() {
  const [goalId, setGoalId] = useState<string | null>(null);
  const goal = GOALS.find((g) => g.id === goalId) ?? null;
  const matches = (slug: string) => !goal || goal.services.includes(slug);

  return (
    <>
      {/* Intro and goal picker */}
      <section className="bg-dots relative">
        <div
          aria-hidden="true"
          className="blob absolute top-[-260px] right-[-160px] size-[760px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(31,79,224,0.13), rgba(14,165,196,0.05) 45%, transparent 70%)" }}
        />
        <div className="relative mx-auto grid max-w-[1240px] items-end gap-12 px-6 pt-[clamp(140px,15vw,190px)] pb-[clamp(64px,8vw,104px)] lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="flex flex-col gap-7">
            <h1
              data-reveal="focus"
              className="m-0 font-display text-[clamp(46px,6.6vw,88px)] leading-[0.98] font-semibold tracking-[-0.04em] text-balance"
            >
              One team for every part of growing online
            </h1>
            <p data-reveal="rise" className="m-0 max-w-[540px] text-[19px] leading-[1.6] text-pretty text-muted">
              {servicePages.length} services across websites, marketing, design and AI. Tell us what you need and
              we&rsquo;ll show you where to start.
            </p>
            <div data-reveal="fade">
              <Link
                href="/contact"
                className="pill hv-roll inline-flex items-center gap-3 rounded-full bg-ink px-[30px] py-[18px] text-[19px] font-medium text-white hover:text-white"
              >
                <RollText>Book free consultation</RollText>
                <ArrowRight aria-hidden="true" className="roll-icon size-5" />
              </Link>
            </div>
          </div>

          <div
            data-reveal="rise"
            className="flex flex-col gap-5 rounded-3xl border border-line bg-white p-6 shadow-[0_24px_60px_-30px_rgba(10,13,26,0.25)] sm:p-7"
          >
            <div className="flex flex-col gap-1">
              <h2 id="goal-title" className="m-0 font-display text-[24px] leading-tight font-semibold tracking-[-0.02em]">
                What do you need help with?
              </h2>
              <p className="m-0 text-[15px] text-muted">Pick a goal and we&rsquo;ll highlight the services for it.</p>
            </div>
            <div role="group" aria-labelledby="goal-title" className="flex flex-wrap gap-2">
              {GOALS.map((g) => {
                const on = g.id === goalId;
                return (
                  <button
                    key={g.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setGoalId(on ? null : g.id)}
                    className={cn(
                      "flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2.5 text-[15px] font-medium transition-[background-color,border-color,color] duration-200",
                      on
                        ? "border-brand bg-brand text-white"
                        : "border-line-strong bg-white text-ink hover:border-brand hover:text-brand",
                    )}
                  >
                    {on && <Check aria-hidden="true" className="size-4" strokeWidth={2.6} />}
                    {g.label}
                  </button>
                );
              })}
            </div>
            <div className="flex min-h-[52px] items-center justify-between gap-3 rounded-2xl bg-surface px-4 py-3">
              <p aria-live="polite" className="m-0 text-[15px] text-muted">
                {goal ? (
                  <>
                    <strong className="font-semibold text-ink">{goal.services.length} services</strong> for &ldquo;
                    {goal.label.toLowerCase()}&rdquo;
                  </>
                ) : (
                  <>Or browse all {servicePages.length} services below.</>
                )}
              </p>
              <a
                href="#service-list"
                className="flex flex-none items-center gap-1.5 text-[15px] font-semibold text-brand hover:text-brand-hover"
              >
                {goal ? "See them" : "Browse"}
                <ArrowDown aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Every service, grouped, with what's included */}
      <section id="service-list" aria-labelledby="service-list-title" className="bg-dots-soft scroll-mt-20">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-6 py-[clamp(80px,10vw,120px)] lg:grid-cols-[260px_1fr] lg:gap-16">
          <aside className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
            <h2
              id="service-list-title"
              data-reveal="focus"
              className="m-0 font-display text-[clamp(32px,3.4vw,44px)] leading-[1.02] font-semibold tracking-[-0.03em]"
            >
              All services
            </h2>
            <nav aria-label="Service groups">
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0 lg:flex-col lg:gap-1">
                {serviceGroups.map((g) => {
                  const all = servicePages.filter((s) => s.group === g.name);
                  const n = all.filter((s) => matches(s.slug)).length;
                  return (
                    <li key={g.name}>
                      <a
                        href={`#${groupId(g.name)}`}
                        className={cn(
                          "flex items-center justify-between gap-3 rounded-xl border border-line-soft bg-white px-3.5 py-2.5 text-[15px] font-medium text-ink transition-opacity hover:border-line-strong hover:text-ink lg:border-transparent lg:bg-transparent lg:hover:bg-white",
                          goal && n === 0 && "opacity-45",
                        )}
                      >
                        {g.name}
                        <span className="rounded-full bg-tint px-2 py-0.5 text-[13px] font-semibold text-brand tabular-nums">
                          {goal ? `${n}/${all.length}` : all.length}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
            {goal && (
              <button
                type="button"
                onClick={() => setGoalId(null)}
                className="flex w-fit cursor-pointer items-center gap-1.5 rounded-full border border-line-strong bg-white px-3.5 py-2 text-[14px] font-medium text-ink hover:border-ink"
              >
                <X aria-hidden="true" className="size-4" />
                Show all services
              </button>
            )}
          </aside>

          <div className="flex min-w-0 flex-col gap-14">
            {serviceGroups.map((g) => (
              <div key={g.name} id={groupId(g.name)} className="flex scroll-mt-28 flex-col gap-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line pb-4">
                  <h3 className="m-0 font-display text-[28px] leading-tight font-semibold tracking-[-0.025em]">{g.name}</h3>
                  <p className="m-0 text-[15px] text-muted">{g.blurb}</p>
                </div>
                <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                  {servicePages
                    .filter((s) => s.group === g.name)
                    .map((s) => {
                      const hit = goal && matches(s.slug);
                      const dim = goal && !matches(s.slug);
                      return (
                        <li key={s.slug} className={cn("transition-opacity duration-300", dim && "opacity-40")}>
                          <details
                            className={cn(
                              "group rounded-2xl border bg-white transition-[border-color,box-shadow] duration-300",
                              hit
                                ? "border-brand shadow-[0_12px_32px_-14px_rgba(31,79,224,0.35)]"
                                : "border-line-soft shadow-[0_10px_28px_-18px_rgba(10,13,26,0.18)]",
                            )}
                          >
                            <summary className="flex cursor-pointer list-none items-center gap-4 rounded-2xl px-5 py-4 sm:px-6 [&::-webkit-details-marker]:hidden">
                              <span className="flex min-w-0 flex-1 flex-col gap-1">
                                <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                                  <strong className="font-display text-[19px] leading-snug font-semibold tracking-[-0.015em]">
                                    {s.title}
                                  </strong>
                                  {hit && (
                                    <span className="rounded-full bg-tint px-2.5 py-0.5 text-[12px] font-semibold text-brand">
                                      Fits your goal
                                    </span>
                                  )}
                                </span>
                                <span className="text-[15px] text-pretty text-muted">{s.short}</span>
                              </span>
                              <span className="hidden flex-none gap-1.5 md:flex">
                                {s.tags.slice(0, 2).map((t) => (
                                  <span key={t} className="rounded-full border border-line-soft px-2.5 py-1 text-[12px] font-semibold text-muted">
                                    {t}
                                  </span>
                                ))}
                              </span>
                              <span
                                aria-hidden="true"
                                className="flex size-9 flex-none items-center justify-center rounded-full bg-surface text-ink transition-[transform,background-color,color] duration-300 group-open:rotate-180 group-open:bg-brand group-open:text-white"
                              >
                                <ChevronDown className="size-[18px]" strokeWidth={2.4} />
                              </span>
                            </summary>
                            <div className="flex flex-col gap-5 border-t border-line-soft px-5 pt-5 pb-5 sm:px-6">
                              <ul className="m-0 grid list-none gap-x-6 gap-y-3 p-0 sm:grid-cols-2">
                                {s.includes.slice(0, 4).map((inc) => (
                                  <li key={inc.title} className="flex gap-2.5">
                                    <Check aria-hidden="true" className="mt-0.5 size-[18px] flex-none text-brand" strokeWidth={2.6} />
                                    <span className="flex flex-col gap-0.5">
                                      <strong className="text-[15px] font-semibold">{inc.title}</strong>
                                      <span className="text-[14px] leading-[1.5] text-muted">{inc.text}</span>
                                    </span>
                                  </li>
                                ))}
                              </ul>
                              <Link
                                href={`/services/${s.slug}`}
                                className="hv-roll flex w-fit items-center gap-2 rounded-full bg-ink px-5 py-3 text-[15px] font-medium text-white hover:text-white"
                              >
                                <RollText>{`Everything in ${s.title}`}</RollText>
                                <ArrowRight aria-hidden="true" className="roll-icon size-4" />
                              </Link>
                            </div>
                          </details>
                        </li>
                      );
                    })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
