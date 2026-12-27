"use client";

import { motion } from "motion/react";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Props every service animation accepts. */
export type ServiceAnimationProps = {
  /** Play the timeline (on screen and motion allowed). */
  isActive: boolean;
  /** Show the finished composition with no movement. */
  reducedMotion?: boolean;
};

/**
 * Steps a scene through its phases. `marks` are the times (seconds) at which
 * phases 1, 2, 3… begin; phase 0 is the reset, where everything fades out.
 * The timeline restarts every `loop` seconds. While inactive the scene rests
 * on its last phase, the finished composition.
 *
 * Only a handful of state changes happen per loop; Motion animates between them.
 * Pass `marks` from a module-level constant so the effect doesn't restart.
 */
export function usePhase(active: boolean, marks: readonly number[], loop: number) {
  const final = marks.length;
  const [phase, setPhase] = useState(final);

  useEffect(() => {
    if (!active) return;
    let timers: number[] = [];
    const run = () => {
      timers = [window.setTimeout(() => setPhase(0), 0)];
      marks.forEach((m, i) => timers.push(window.setTimeout(() => setPhase(i + 1), m * 1000)));
      timers.push(window.setTimeout(run, loop * 1000));
    };
    run();
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [active, marks, loop]);

  return active ? phase : final;
}

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Fade/slide in when `on`. Use on any motion element. */
export function appear(on: boolean, delay = 0, y: number | string = 8) {
  return {
    initial: false as const,
    animate: { opacity: on ? 1 : 0, y: on ? 0 : y },
    transition: { duration: 0.55, ease: EASE, delay: on ? delay : 0 },
  };
}

/** Absolutely positioned box, in percentages of its parent. */
export function box(left: number, top: number, width: number, height: number): CSSProperties {
  return { position: "absolute", left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` };
}

/** White UI surface used across the scenes. */
export const surface =
  "rounded-[1.6cqw] border border-[#E5E7EB] bg-white shadow-[0_1.4cqw_3.4cqw_-1.2cqw_rgba(16,17,20,0.16)]";

/** A grey text-line placeholder. */
export function Bar({ w = "100%", className, style }: { w?: string; className?: string; style?: CSSProperties }) {
  return <span className={cn("block h-[0.9cqw] rounded-full bg-[#E9ECF2]", className)} style={{ width: w, ...style }} />;
}

/** Row of technology labels along the bottom of a scene. */
export function TagRow({ tags, on }: { tags: string[]; on: boolean }) {
  return (
    <div className="absolute inset-x-0 bottom-[3.5%] flex justify-center gap-[1.4cqw]">
      {tags.map((t, i) => (
        <motion.span
          key={t}
          {...appear(on, i * 0.08, 6)}
          className="rounded-full border border-[#E5E7EB] bg-white px-[2cqw] py-[0.8cqw] text-[1.9cqw] font-semibold text-[#101114] shadow-[0_0.4cqw_1.2cqw_rgba(16,17,20,0.08)]"
        >
          {t}
        </motion.span>
      ))}
    </div>
  );
}

/** Three browser dots and an address pill. */
export function BrowserBar({ url }: { url?: string }) {
  return (
    <div className="flex h-full items-center gap-[0.8cqw] border-b border-[#EEF0F4] px-[1.6cqw]">
      {[0, 1, 2].map((i) => (
        <span key={i} className="size-[1cqw] rounded-full bg-[#E3E6EE]" />
      ))}
      <span className="mx-auto flex h-[55%] w-[42%] items-center justify-center rounded-full bg-[#F3F5F9] text-[1.3cqw] text-[#626775]">
        {url}
      </span>
    </div>
  );
}

export function Scene({ children }: { children: ReactNode }) {
  return <div className="absolute inset-0 font-sans text-[#101114] select-none">{children}</div>;
}
