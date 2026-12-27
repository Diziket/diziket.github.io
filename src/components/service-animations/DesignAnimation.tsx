"use client";

import { motion } from "motion/react";
import { EASE, Bar, Scene, appear, box, surface, usePhase, type ServiceAnimationProps } from "./shared";

// Phases: 1 blank canvas · 2 logo draws · 3 typography · 4 palette ·
// 5 moodboard · 6 UI preview (wireframe) · 7 UI preview (final). Phase 0 resets.
const MARKS = [0.45, 0.8, 1.8, 2.8, 3.8, 4.8, 5.8] as const;
const LOOP = 8;

const PALETTE = ["#1F4FE0", "#0EA5C4", "#101114", "#FFB547", "#F5F7FB"];

/** Selection box with corner handles, like a design tool. */
function Selection({ on }: { on: boolean }) {
  return (
    <motion.span
      initial={false}
      animate={{ opacity: on ? 1 : 0 }}
      className="pointer-events-none absolute inset-0 rounded-[0.4cqw] border border-[#1F4FE0]"
    >
      {["-top-[0.5cqw] -left-[0.5cqw]", "-top-[0.5cqw] -right-[0.5cqw]", "-bottom-[0.5cqw] -left-[0.5cqw]", "-right-[0.5cqw] -bottom-[0.5cqw]"].map((c) => (
        <span key={c} className={`absolute size-[1cqw] border border-[#1F4FE0] bg-white ${c}`} />
      ))}
    </motion.span>
  );
}

export function DesignAnimation({ isActive }: ServiceAnimationProps) {
  const p = usePhase(isActive, MARKS, LOOP);
  const filled = p >= 3;

  return (
    <Scene>
      {/* Artboard */}
      <motion.div
        style={box(4, 5, 92, 86)}
        initial={false}
        animate={{ opacity: p >= 1 ? 1 : 0, scale: p >= 1 ? 1 : 0.97 }}
        transition={{ duration: 0.6, ease: EASE }}
        className={`${surface} overflow-hidden`}
      >
        <div
          className="absolute inset-0"
          style={{ backgroundImage: "radial-gradient(#E3E7EF 0.12cqw, transparent 0.16cqw)", backgroundSize: "2.4cqw 2.4cqw" }}
        />
        <span className="absolute top-[3%] left-[3%] text-[1.2cqw] font-medium text-[#A0A6B4]">Brand identity</span>

        {/* Logo: geometric paths draw, then fill */}
        <div style={box(4, 11, 30, 42)} className="rounded-[1cqw] bg-white">
          <Selection on={p === 2} />
          <svg viewBox="0 0 100 100" className="absolute inset-[14%] size-[72%]">
            <motion.circle
              cx="40" cy="44" r="26"
              fill={filled ? "#1F4FE0" : "transparent"}
              stroke="#1F4FE0" strokeWidth="3"
              initial={false}
              animate={{ pathLength: p >= 2 ? 1 : 0, opacity: p >= 2 ? 1 : 0 }}
              transition={{ duration: 0.9, ease: "easeInOut" }}
              style={{ transition: "fill 0.5s" }}
            />
            <motion.path
              d="M46 78 L72 30 L94 78 Z"
              fill={filled ? "#0EA5C4" : "transparent"}
              stroke="#0EA5C4" strokeWidth="3" strokeLinejoin="round"
              initial={false}
              animate={{ pathLength: p >= 2 ? 1 : 0, opacity: p >= 2 ? 1 : 0 }}
              transition={{ duration: 0.9, ease: "easeInOut", delay: p >= 2 ? 0.25 : 0 }}
              style={{ transition: "fill 0.5s", mixBlendMode: "multiply" }}
            />
          </svg>
        </div>

        {/* Typography */}
        <motion.div style={box(37, 11, 27, 42)} {...appear(p >= 3, 0, 10)} className="flex flex-col justify-center gap-[1cqw] rounded-[1cqw] bg-white px-[2cqw]">
          <span className="font-display text-[7cqw] leading-none font-semibold tracking-[-0.04em]">Aa</span>
          <span className="text-[1.3cqw] font-semibold">Display · Bold</span>
          <span className="text-[1.15cqw] text-[#626775]">Body · Regular</span>
          <Bar w="90%" />
          <Bar w="70%" />
        </motion.div>

        {/* Colour palette */}
        <div style={box(4, 58, 30, 15)} className="flex items-center gap-[1cqw] rounded-[1cqw] bg-white px-[1.6cqw]">
          {PALETTE.map((c, i) => (
            <motion.span
              key={c}
              initial={false}
              animate={{ scale: p >= 4 ? 1 : 0, opacity: p >= 4 ? 1 : 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 18, delay: p >= 4 ? i * 0.08 : 0 }}
              className="aspect-square flex-1 rounded-full border border-[#E5E7EB]"
              style={{ background: c }}
            />
          ))}
        </div>

        {/* Moodboard tiles */}
        <div style={box(37, 58, 27, 35)} className="grid grid-cols-2 gap-[1cqw]">
          {[
            "linear-gradient(135deg,#E6EDFF,#1F4FE0)",
            "repeating-linear-gradient(45deg,#101114 0 0.5cqw,#2A2D35 0.5cqw 1cqw)",
            "radial-gradient(circle at 30% 30%,#FFE2B0,#FFB547)",
            "linear-gradient(160deg,#C9F1F8,#0EA5C4)",
          ].map((bg, i) => (
            <motion.span
              key={i}
              initial={false}
              animate={{ opacity: p >= 5 ? 1 : 0, scale: p >= 5 ? 1 : 0.85, rotate: p >= 5 ? [-2, 1.5, 1, -1.5][i] : 0 }}
              transition={{ duration: 0.55, ease: EASE, delay: p >= 5 ? i * 0.1 : 0 }}
              className="rounded-[0.8cqw] shadow-[0_0.6cqw_1.4cqw_-0.6cqw_rgba(16,17,20,0.25)]"
              style={{ background: bg }}
            />
          ))}
        </div>

        {/* UI preview: wireframe, then the branded screen */}
        <motion.div
          style={box(68, 11, 28, 82)}
          initial={false}
          animate={{ opacity: p >= 6 ? 1 : 0, x: p >= 6 ? 0 : "10%" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="overflow-hidden rounded-[1.2cqw] border border-[#E5E7EB] bg-white shadow-[0_1.2cqw_3cqw_-1cqw_rgba(16,17,20,0.2)]"
        >
          <div className="flex h-full flex-col gap-[1.2cqw] p-[1.4cqw]">
            <span className="flex items-center gap-[0.6cqw]">
              <motion.span
                initial={false}
                animate={{ backgroundColor: p >= 7 ? "#1F4FE0" : "#E9ECF2" }}
                className="size-[2cqw] rounded-full"
              />
              <Bar w="40%" className={p >= 7 ? "bg-[#101114]/80" : ""} />
            </span>
            <motion.span
              initial={false}
              animate={{ background: p >= 7 ? "linear-gradient(150deg,#E6EDFF,#1F4FE0)" : "linear-gradient(150deg,#F1F3F7,#F1F3F7)" }}
              transition={{ duration: 0.6 }}
              className="flex h-[38%] items-end rounded-[0.9cqw] border border-dashed p-[1cqw]"
              style={{ borderColor: p >= 7 ? "transparent" : "#D5DAE5" }}
            >
              <motion.span
                initial={false}
                animate={{ opacity: p >= 7 ? 1 : 0 }}
                className="font-display text-[1.9cqw] leading-tight font-semibold text-white"
              >
                Your Brand
              </motion.span>
            </motion.span>
            <Bar w="85%" className={p >= 7 ? "bg-[#101114]/70" : ""} />
            <Bar w="65%" />
            <motion.span
              initial={false}
              animate={{ backgroundColor: p >= 7 ? "#1F4FE0" : "#E9ECF2" }}
              transition={{ duration: 0.5 }}
              className="mt-auto flex h-[3.4cqw] items-center justify-center rounded-full text-[1.3cqw] font-semibold text-white"
            >
              <motion.span initial={false} animate={{ opacity: p >= 7 ? 1 : 0 }}>
                Get started
              </motion.span>
            </motion.span>
          </div>
        </motion.div>
      </motion.div>

      {/* Labels for the two sides of the service */}
      <div className="absolute inset-x-0 bottom-[1.5%] flex justify-center gap-[1.4cqw]">
        {["Logo", "UI/UX"].map((t, i) => (
          <motion.span
            key={t}
            {...appear(p >= 7, i * 0.08, 6)}
            className="rounded-full border border-[#E5E7EB] bg-white px-[2cqw] py-[0.6cqw] text-[1.7cqw] font-semibold shadow-[0_0.4cqw_1.2cqw_rgba(16,17,20,0.08)]"
          >
            {t}
          </motion.span>
        ))}
      </div>
    </Scene>
  );
}
