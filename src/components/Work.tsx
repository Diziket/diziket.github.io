"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { allWorkUrl, projects } from "@/lib/content";
import { PassArrow } from "./motion/Buttons";
import { useInView } from "./useInView";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

const N = projects.length;
const ADVANCE_MS = 5000;
const host = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

function BrowserDots() {
  return (
    <div className="flex gap-1.5 px-1.5 pt-1 pb-2.5">
      {[0, 1, 2].map((i) => (
        <span key={i} className="size-2.5 rounded-full bg-line-strong" />
      ))}
    </div>
  );
}

/**
 * "Work we built": project switcher with a stack of browser cards.
 * Every few seconds the front card drops behind the stack and the next
 * project comes forward. Hovering the front card scrolls its homepage.
 */
export function Work() {
  const [active, setActive] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [hold, setHold] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef);
  const reduced = usePrefersReducedMotion();

  // Advance after a pause; picking a project or hovering restarts the wait.
  useEffect(() => {
    if (reduced || !inView || hold) return;
    const t = setTimeout(() => {
      setLeaving(active);
      setActive((active + 1) % N);
    }, ADVANCE_MS);
    return () => clearTimeout(t);
  }, [active, reduced, inView, hold]);

  const pick = (i: number) => {
    if (i === active) return;
    setLeaving(reduced ? null : active);
    setActive(i);
  };

  const p = projects[active];

  return (
    <section ref={sectionRef} id="work" data-slide data-ground="#ffffff" className="bg-dots">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-8 px-6 py-16 sm:gap-14 sm:py-[120px]">
        <div className="flex min-w-0 flex-[1_1_340px] flex-col items-start gap-5">
          <h2
            data-reveal="focus"
            className="m-0 font-display text-[clamp(36px,5vw,64px)] leading-none font-semibold tracking-[-0.03em] text-balance"
          >
            Work we built
          </h2>

          {/* Details of the selected project */}
          <div data-reveal="rise" aria-live="polite" className="min-h-[104px]">
            <div key={active} className="swap flex flex-col gap-1.5">
              <strong className="text-2xl font-medium">{p.name}</strong>
              <span className="text-[15px] text-muted">{p.meta}</span>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 w-fit text-[17px] text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-brand hover:decoration-brand"
              >
                {host(p.url)} <span aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>

          <div data-reveal="fade" role="group" aria-label="Projects" className="flex max-w-[440px] flex-wrap gap-2">
            {projects.map((proj, i) => (
              <button
                key={proj.name}
                type="button"
                aria-pressed={i === active}
                onClick={() => pick(i)}
                className={cn(
                  "cursor-pointer rounded-full border px-3.5 py-2 text-[13px] font-semibold transition-colors duration-200",
                  i === active
                    ? "border-ink bg-ink text-white"
                    : "border-line-soft bg-white text-ink shadow-[0_2px_8px_rgba(10,13,26,0.07)] hover:border-line-strong",
                )}
              >
                {proj.name}
              </button>
            ))}
          </div>

          <div data-reveal="fade" className="mt-2">
            <a
              href={allWorkUrl}
              className="pill hv-pass flex items-center gap-3.5 rounded-full bg-brand py-2.5 pr-2.5 pl-[26px] text-[17px] font-semibold text-white shadow-[0_12px_28px_rgba(31,79,224,0.25)] hover:text-white"
            >
              <span className="txt">See all our work</span>
              <PassArrow className="flex size-9 items-center justify-center rounded-full bg-white text-brand" />
            </a>
          </div>
        </div>

        {/* The stack. Slot 0 is the front card; slots 1 and 2 peek out behind. */}
        <div data-reveal="rise" className="order-first min-w-0 flex-[1.6_1_520px] min-[920px]:order-none">
          <div
            className="wk-stack relative mx-auto w-[min(100%,640px)] pt-14 pb-2 sm:pb-6"
            onMouseEnter={() => setHold(true)}
            onMouseLeave={() => setHold(false)}
          >
            {/* Invisible copy of a card that gives the stack its height */}
            <div aria-hidden="true" className="invisible rounded-[22px] border p-3">
              <BrowserDots />
              <div className="aspect-[16/10]" />
            </div>

            {projects.map((proj, i) => {
              const offset = (i - active + N) % N;
              const isFront = offset === 0;
              // Front, next project, and the one that just left (at the back).
              const slot = offset === 0 ? "0" : offset === 1 ? "1" : offset === N - 1 ? "2" : "hidden";
              const depth = offset === 0 ? 30 : offset === 1 ? 20 : 10;
              return (
                <div
                  key={proj.name}
                  data-slot={slot}
                  aria-hidden={!isFront}
                  onAnimationEnd={(e) => {
                    if (e.target === e.currentTarget) setLeaving((l) => (l === i ? null : l));
                  }}
                  style={
                    {
                      zIndex: depth,
                      // Longer pages scroll for longer, so the speed stays even.
                      "--scroll-time": `${Math.round(proj.imageHeight / 900)}s`,
                    } as CSSProperties
                  }
                  className={cn(
                    "wk-card absolute inset-x-0 top-14 rounded-[22px] border border-line bg-surface p-3",
                    isFront
                      ? "shadow-[0_30px_60px_rgba(10,13,26,0.12)]"
                      : "shadow-[0_20px_50px_-20px_rgba(10,13,26,0.12)]",
                    leaving === i && "is-leaving",
                  )}
                >
                  <BrowserDots />
                  <div className="wk-view relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-tint">
                    <Image
                      src={proj.image}
                      alt={isFront ? `${proj.name} website homepage` : ""}
                      width={1000}
                      height={proj.imageHeight}
                      sizes="(min-width: 700px) 640px, 100vw"
                      priority={i === 0}
                      className="wk-shot absolute inset-x-0 top-0 h-auto w-full"
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-center text-[13px] text-subtle max-md:hidden">Hover to scroll the page</p>
        </div>
      </div>
    </section>
  );
}
