"use client";

import { MotionConfig, useInView } from "motion/react";
import { useRef, type ComponentType } from "react";
import { usePrefersReducedMotion } from "../usePrefersReducedMotion";
import type { ServiceAnimationProps } from "./shared";

/**
 * Frame for a service animation. It plays while the frame is mostly on screen
 * (which also covers touch devices, where there is no hover) and rests on the
 * finished composition otherwise. Hovering lifts the frame a little.
 * Everything inside is sized in container units, so scenes scale with the frame.
 */
export function ServiceAnimationWrapper({
  animation: Animation,
  label,
}: {
  animation: ComponentType<ServiceAnimationProps>;
  /** What the animation shows, for screen readers. */
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.45 });
  const reduced = usePrefersReducedMotion();

  return (
    <div
      ref={ref}
      role="img"
      aria-label={label}
      className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-[#E5E7EB] bg-[linear-gradient(180deg,#F8FAFF,#F1F4FB)] shadow-[0_24px_60px_-28px_rgba(16,17,20,0.22)] transition-[transform,box-shadow] duration-500 ease-out [container-type:inline-size] hover:-translate-y-1 hover:shadow-[0_32px_70px_-26px_rgba(31,79,224,0.28)]"
    >
      {/* Soft blue glow behind the scene */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: "radial-gradient(60% 55% at 50% 45%, rgba(31,79,224,0.10), transparent 70%)" }}
      />
      <div aria-hidden="true" className="absolute inset-0">
        <MotionConfig reducedMotion="user">
          <Animation isActive={inView && !reduced} reducedMotion={reduced} />
        </MotionConfig>
      </div>
    </div>
  );
}
