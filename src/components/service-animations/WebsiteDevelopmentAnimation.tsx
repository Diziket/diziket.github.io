"use client";

import { motion } from "motion/react";
import { MousePointer2 } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { EASE, Bar, BrowserBar, Scene, TagRow, appear, box, surface, usePhase, type ServiceAnimationProps } from "./shared";

// Phases: 1 browser in · 2 wireframe · 3 polished site · 4 cursor clicks CTA ·
// 5 responsive previews · 6 tech tags. Phase 0 resets.
const MARKS = [0.45, 0.8, 1.8, 2.8, 3.8, 4.8] as const;
const LOOP = 7.6;

/** A wireframe block that turns into real content. */
function Block({ wire, real, style, children, className }: { wire: boolean; real: boolean; style: CSSProperties; children: ReactNode; className?: string }) {
  return (
    <motion.div style={style} {...appear(wire, 0, 4)} className={className}>
      <motion.span
        initial={false}
        animate={{ opacity: real ? 0 : 1 }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0 rounded-[0.6cqw] border border-dashed border-[#D5DAE5] bg-[#F1F3F7]"
      />
      <motion.div initial={false} animate={{ opacity: real ? 1 : 0 }} transition={{ duration: 0.5, ease: EASE }} className="absolute inset-0">
        {children}
      </motion.div>
    </motion.div>
  );
}

/** Small device with a miniature version of the page. */
function Device({ style, on, delay, phone }: { style: CSSProperties; on: boolean; delay: number; phone?: boolean }) {
  return (
    <motion.div
      style={style}
      initial={false}
      animate={{ opacity: on ? 1 : 0, x: on ? 0 : "18%", rotate: on ? 0 : 4 }}
      transition={{ duration: 0.7, ease: EASE, delay: on ? delay : 0 }}
      className={cn(surface, "overflow-hidden p-[0.8cqw]", phone && "rounded-[2.2cqw] border-[#101114] bg-[#101114]")}
    >
      <div className={`flex h-full flex-col gap-[0.8cqw] overflow-hidden bg-white p-[1cqw] ${phone ? "rounded-[1.6cqw]" : "rounded-[0.8cqw]"}`}>
        <span className="h-[38%] rounded-[0.6cqw] bg-[linear-gradient(135deg,#DCE6FF,#1F4FE0)]" />
        <Bar w="80%" className="bg-[#101114]/80" />
        <Bar w="60%" />
        <span className="mt-auto h-[2.4cqw] w-[55%] rounded-full bg-[#1F4FE0]" />
      </div>
    </motion.div>
  );
}

export function WebsiteDevelopmentAnimation({ isActive }: ServiceAnimationProps) {
  const p = usePhase(isActive, MARKS, LOOP);
  const wire = p >= 2;
  const real = p >= 3;
  const split = p >= 5;

  return (
    <Scene>
      {/* Browser */}
      <motion.div
        style={box(11, 7, 78, 72)}
        initial={false}
        animate={{
          opacity: p >= 1 ? 1 : 0,
          scale: p >= 1 ? (split ? 0.72 : 1) : 0.96,
          x: split ? "-17%" : 0,
          y: split ? "-6%" : 0,
        }}
        transition={{ duration: 0.8, ease: EASE }}
        className={`${surface} overflow-hidden`}
      >
        <div className="h-[9%]">
          <BrowserBar url="yourbrand.com" />
        </div>

        {/* Navigation */}
        <Block wire={wire} real={real} style={box(5, 14, 16, 6)}>
          <span className="flex h-full items-center gap-[0.8cqw] text-[1.8cqw] font-bold">
            <span className="size-[2.2cqw] rounded-[0.6cqw] bg-[#1F4FE0]" /> Brand
          </span>
        </Block>
        <Block wire={wire} real={real} style={box(50, 15, 30, 4.5)}>
          <span className="flex h-full items-center justify-between text-[1.4cqw] text-[#626775]">
            <span>Work</span>
            <span>Services</span>
            <span>About</span>
          </span>
        </Block>
        <Block wire={wire} real={real} style={box(84, 13.5, 11, 7)}>
          <span className="flex h-full items-center justify-center rounded-full bg-[#101114] text-[1.3cqw] font-semibold text-white">
            Contact
          </span>
        </Block>

        {/* Hero */}
        <Block wire={wire} real={real} style={box(5, 28, 42, 18)}>
          <span className="block font-display text-[2.9cqw] leading-[1.08] font-semibold tracking-[-0.03em]">
            Websites that turn visitors into customers
          </span>
        </Block>
        <Block wire={wire} real={real} style={box(5, 48.5, 36, 6)}>
          <span className="block text-[1.4cqw] leading-snug text-[#626775]">Fast, responsive and easy to update.</span>
        </Block>
        <Block wire={wire} real={real} style={box(5, 59, 18, 8.5)}>
          <motion.span
            initial={false}
            animate={p === 4 ? { scale: [1, 1, 0.92, 1] } : { scale: 1 }}
            transition={{ duration: 1, times: [0, 0.68, 0.78, 1] }}
            className="flex h-full items-center justify-center rounded-full bg-[#1F4FE0] text-[1.4cqw] font-semibold text-white shadow-[0_0.8cqw_2cqw_-0.6cqw_rgba(31,79,224,0.6)]"
          >
            Get started
          </motion.span>
        </Block>

        {/* Hero image: wipes in from the left */}
        <motion.div style={box(52, 26, 43, 42)} {...appear(wire, 0.1, 4)}>
          <span className="absolute inset-0 rounded-[1cqw] border border-dashed border-[#D5DAE5] bg-[#F1F3F7]" />
          <motion.div
            initial={false}
            animate={{ clipPath: real ? "inset(0 0% 0 0 round 1cqw)" : "inset(0 100% 0 0 round 1cqw)" }}
            transition={{ duration: 0.9, ease: EASE }}
            className="absolute inset-0 overflow-hidden rounded-[1cqw] bg-[linear-gradient(160deg,#E6EDFF,#7EA0FF_55%,#1F4FE0)]"
          >
            <svg viewBox="0 0 100 60" preserveAspectRatio="none" className="absolute inset-0 size-full">
              <circle cx="74" cy="18" r="7" fill="#fff" opacity="0.85" />
              <path d="M0 60 L28 30 L46 46 L62 26 L100 60Z" fill="#0A2A9E" opacity="0.45" />
              <path d="M0 60 L18 44 L40 58 L70 38 L100 60Z" fill="#081D6B" opacity="0.55" />
            </svg>
          </motion.div>
        </motion.div>

        {/* Content cards */}
        {[5, 36.5, 68].map((left, i) => (
          <Block key={left} wire={wire} real={real} style={box(left, 75, 27, 18)}>
            <span className="flex h-full flex-col gap-[0.8cqw] rounded-[0.8cqw] border border-[#EEF0F4] p-[1.2cqw]">
              <span className="size-[2.4cqw] rounded-[0.6cqw]" style={{ background: ["#1F4FE0", "#0EA5C4", "#101114"][i] }} />
              <Bar w="80%" className="bg-[#101114]/70" />
              <Bar w="55%" />
            </span>
          </Block>
        ))}

        {/* Cursor glides to the CTA and clicks */}
        <motion.div
          className="absolute z-10"
          initial={false}
          animate={p === 4 ? { left: "16%", top: "64%", opacity: 1 } : { left: "78%", top: "88%", opacity: 0 }}
          transition={{ duration: p === 4 ? 0.7 : 0.3, ease: EASE }}
        >
          <MousePointer2 className="size-[3cqw] fill-[#101114] text-white drop-shadow-[0_0.3cqw_0.6cqw_rgba(0,0,0,0.3)]" strokeWidth={1.5} />
        </motion.div>
        <motion.span
          className="absolute size-[6cqw] rounded-full border-2 border-[#1F4FE0]"
          style={{ left: "12.5%", top: "58.5%" }}
          initial={false}
          animate={p === 4 ? { scale: [0, 0, 1.6], opacity: [0, 0.8, 0] } : { scale: 0, opacity: 0 }}
          transition={{ duration: 1.2, times: [0, 0.6, 1] }}
        />
      </motion.div>

      {/* Responsive previews, overlapping on the right */}
      <Device style={box(58, 18, 30, 52)} on={split} delay={0.1} />
      <Device style={box(79, 30, 15, 50)} on={split} delay={0.25} phone />

      <TagRow tags={["WordPress", "Shopify", "Custom"]} on={p >= 6} />
    </Scene>
  );
}
