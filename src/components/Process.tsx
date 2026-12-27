"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { steps } from "@/lib/content";
import { scrollToY } from "./motion/scroll";
import { DotIcons } from "./DotIcons";
import { useInView } from "./useInView";
import { useMediaQuery, usePrefersReducedMotion } from "./usePrefersReducedMotion";

const pad = (n: number) => String(n).padStart(2, "0");
const N = steps.length;

/** Scroll distance per step while pinned, in viewport heights. */
const PER_STEP_VH = 55;

/** Dial label opacity by distance from the active step (interpolated). */
function dialOpacity(d: number) {
  const stops = [1, 0.75, 0.4, 0.12];
  if (d >= 3) return stops[3];
  const i = Math.floor(d);
  return stops[i] + (stops[i + 1] - stops[i]) * (d - i);
}

// Desktop: the section pins and scrolling turns the dial step by step.
// Smaller screens and reduced motion: it auto-advances and steps are tappable.
const PIN_QUERY = "(min-width: 1100px) and (min-height: 640px)";

export function Process({ label = "How it works", title = "From first call to launch." }: { label?: string; title?: string } = {}) {
  const [st, setSt] = useState(0);
  const reduced = usePrefersReducedMotion();
  const wide = useMediaQuery(PIN_QUERY);
  const pinned = wide && !reduced;

  const sectionRef = useRef<HTMLElement>(null);
  const armRefs = useRef<(HTMLDivElement | null)[]>([]);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const barRef = useRef<HTMLSpanElement>(null);
  // Continuous dial position, read every frame by the dot icons.
  const dotPos = useRef(0);
  // Pauses auto-advance while the visitor is hovering or has picked a step.
  const hold = useRef(false);
  const inView = useInView(sectionRef);

  // Auto-advance (not pinned), only while on screen.
  useEffect(() => {
    if (reduced || pinned || !inView) return;
    const t = setInterval(() => {
      if (!hold.current) setSt((n) => (n + 1) % N);
    }, 4800);
    return () => clearInterval(t);
  }, [reduced, pinned, inView]);

  // Scroll-driven dial (pinned).
  useEffect(() => {
    if (!pinned) return;
    const sec = sectionRef.current;
    if (!sec) return;
    let queued = false;
    // Measured on resize only; scrolling just reads scrollY and writes transforms.
    let top = 0;
    let travel = 0;
    const measure = () => {
      top = sec.getBoundingClientRect().top + window.scrollY;
      travel = sec.offsetHeight - window.innerHeight;
    };

    const update = () => {
      queued = false;
      const p = travel > 0 ? Math.min(1, Math.max(0, (window.scrollY - top) / travel)) : 0;
      // Each step owns 1/N of the pinned scroll; the dial centres on it mid-way.
      const rot = Math.min(N - 1, Math.max(0, p * N - 0.5));
      armRefs.current.forEach((el, k) => {
        if (el) el.style.transform = `rotate(${(k - rot) * 24}deg)`;
      });
      btnRefs.current.forEach((el, k) => {
        if (el) el.style.opacity = String(dialOpacity(Math.abs(k - rot)));
      });
      if (barRef.current) barRef.current.style.transform = `scaleX(${(rot + 1) / N})`;
      dotPos.current = rot;
      setSt(Math.round(rot));
    };
    const onScroll = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(update);
      }
    };
    const onResize = () => {
      measure();
      onScroll();
    };
    measure();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(onResize);
    ro.observe(document.body);
    return () => {
      window.removeEventListener("scroll", onScroll);
      ro.disconnect();
    };
  }, [pinned]);

  const pick = (k: number) => {
    const sec = sectionRef.current;
    if (pinned && sec) {
      // Scroll to the point where step k sits in the middle of its range.
      const top = sec.getBoundingClientRect().top + window.scrollY;
      const travel = sec.offsetHeight - window.innerHeight;
      scrollToY(top + ((k + 0.5) / N) * travel);
      return;
    }
    hold.current = true;
    setSt(k);
  };

  const step = steps[st];
  const stage = pinned ? "h-[min(520px,calc(100dvh-230px))]" : "h-[520px]";

  return (
    <section
      id="process"
      ref={sectionRef}
      data-slide
      className="dk bg-dots-dark relative overflow-clip text-dk-text"
      style={pinned ? { height: `${100 + N * PER_STEP_VH}vh` } : undefined}
      onMouseEnter={() => (hold.current = true)}
      onMouseLeave={() => (hold.current = false)}
    >
      <div
        className={cn(
          pinned ? "sticky top-0 flex h-dvh flex-col justify-center overflow-hidden" : "relative",
        )}
      >
        <div
          className={cn(
            "relative mx-auto flex w-full max-w-[1240px] flex-col px-6",
            pinned ? "gap-8 pt-20 pb-6" : "gap-10 pt-24 pb-[104px]",
          )}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-5">
              <span
                data-reveal="fade"
                className="flex items-center gap-2.5 font-mono text-[13px] tracking-[0.14em] text-dk-muted"
              >
                <span className="node size-2 rounded-full bg-brand shadow-[0_0_12px_#1F4FE0]" />
                {label.toUpperCase()}
              </span>
              <h2
                data-reveal="focus"
                className="m-0 font-display text-[28px] font-semibold tracking-[-0.02em] text-dk-heading"
              >
                {title}
              </h2>
            </div>
            <div
              data-reveal="fade"
              className="flex items-center gap-3.5 font-mono text-sm text-dk-muted"
            >
              <span>
                <strong className="font-medium text-white">{pad(st + 1)}</strong> / {pad(N)}
              </span>
              <span aria-hidden="true" className="h-0.5 w-24 overflow-hidden rounded-sm bg-navy-line">
                {/* Progress drawn with scaleX (a compositor property), not width. */}
                <span
                  ref={barRef}
                  className={cn(
                    "block h-full origin-left bg-brand",
                    !pinned && "transition-transform duration-600 ease-out",
                  )}
                  style={pinned ? undefined : { transform: `scaleX(${(st + 1) / N})` }}
                />
              </span>
            </div>
          </div>

          <div
            className={cn("flex items-center gap-8", pinned ? "flex-nowrap" : "min-h-[520px] flex-wrap")}
          >
            {/* Rotating dial (desktop) */}
            <div
              data-reveal="fade"
              className={cn("relative hidden flex-[0_0_300px] min-[821px]:block", stage)}
            >
              <div
                aria-hidden="true"
                className="absolute top-1/2 left-[-470px] -mt-80 size-160 rounded-full border border-navy-line"
              />
              <div className="absolute top-1/2 left-[-150px] size-0">
                {steps.map((s, k) => {
                  const on = k === st;
                  return (
                    <div
                      key={s.title}
                      ref={(el) => {
                        armRefs.current[k] = el;
                      }}
                      className={cn(
                        "absolute top-0 left-0 size-0",
                        !pinned && "transition-transform duration-900 ease-out-soft",
                      )}
                      style={pinned ? undefined : { transform: `rotate(${(k - st) * 24}deg)` }}
                    >
                      <button
                        ref={(el) => {
                          btnRefs.current[k] = el;
                        }}
                        type="button"
                        onClick={() => pick(k)}
                        aria-label={`Step ${pad(k + 1)}: ${s.title}`}
                        aria-pressed={on}
                        className={cn(
                          "absolute top-[-22px] left-[312px] flex h-11 cursor-pointer items-center gap-4 border-0 bg-transparent py-0 pr-2 pl-0",
                          pinned ? "stepbtn-live" : "stepbtn",
                        )}
                        style={pinned ? undefined : { opacity: dialOpacity(Math.abs(k - st)) }}
                      >
                        {/* Sizes change with transform: scale (not width or font-size),
                            so the step change never triggers layout. */}
                        <span
                          aria-hidden="true"
                          className="-ml-[7px] size-3.5 rounded-full border transition-[transform,background-color,border-color,box-shadow] duration-500"
                          style={{
                            transform: on ? "none" : "scale(0.571)",
                            background: on ? "#1F4FE0" : "#0A0F24",
                            borderColor: on ? "#4D78FF" : "#5A6386",
                            boxShadow: on ? "0 0 18px 4px rgba(31,79,224,0.7)" : "none",
                          }}
                        />
                        <span
                          className="origin-left font-display text-[34px] font-semibold tracking-[-0.02em] transition-[transform,color] duration-500"
                          style={{ transform: on ? "none" : "scale(0.647)", color: on ? "#FFFFFF" : "#5A6386" }}
                        >
                          {pad(k + 1)}
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step chips (smaller screens) */}
            <div className="flex w-full gap-2 min-[821px]:hidden">
              {steps.map((s, k) => {
                const on = k === st;
                return (
                  <button
                    key={s.title}
                    type="button"
                    onClick={() => pick(k)}
                    aria-label={`Step ${pad(k + 1)}: ${s.title}`}
                    aria-pressed={on}
                    className="h-11 min-w-12 rounded-full border font-mono text-sm text-white"
                    style={{
                      borderColor: on ? "#4D78FF" : "#5A6386",
                      background: on ? "#1F4FE0" : "transparent",
                    }}
                  >
                    {pad(k + 1)}
                  </button>
                );
              })}
            </div>

            {/* Step copy */}
            <div
              data-reveal="rise"
              aria-live="polite"
              className={cn("min-w-0", pinned ? "flex-[1_1_0]" : "flex-[1_1_360px]")}
            >
              <div key={st} className="swap flex flex-col items-start gap-[22px]">
                <span className="font-mono text-[13px] tracking-[0.14em] text-brand-bright">
                  STEP {pad(st + 1)}
                </span>
                <h3 className="m-0 font-display text-balance text-[clamp(44px,5.4vw,80px)] leading-[0.98] font-semibold tracking-[-0.035em] text-white">
                  {step.title}
                </h3>
                <p className="m-0 max-w-[420px] text-lg leading-[1.6] text-pretty text-dk-muted">
                  {step.body}
                </p>
                <div className="flex flex-wrap gap-2">
                  {step.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-navy-line px-[15px] py-2 text-sm text-dk-link"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div
              data-reveal="fade"
              className={cn("flex min-w-0 justify-center", pinned ? "flex-[1_1_0]" : "flex-[1_1_380px]")}
            >
              <div
                className={cn("w-full", pinned ? "max-w-[min(480px,calc(100dvh-230px))]" : "max-w-[480px]")}
              >
                <DotIcons
                  step={st}
                  progressRef={pinned ? dotPos : undefined}
                  label={`Step ${pad(st + 1)}: ${step.title}, drawn in dots`}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
