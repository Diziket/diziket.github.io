"use client";

import { motion } from "motion/react";
import { Bell, Heart, MessageCircle, MousePointer2, Send, UserPlus } from "lucide-react";
import { EASE, Bar, Scene, appear, box, surface, usePhase, type ServiceAnimationProps } from "./shared";

// Phases: 1 dashboard in · 2 ad creative · 3 campaign switched on ·
// 4 engagement · 5 funnel · 6 chart draws · 7 lead arrives. Phase 0 resets.
const MARKS = [0.45, 0.8, 1.8, 2.5, 3.5, 4.5, 5.5] as const;
const LOOP = 7.6;

const CHANNELS = ["SEM", "PPC", "SMM", "Email"];
const FUNNEL = [
  { label: "Impressions", w: 100 },
  { label: "Clicks", w: 58 },
  { label: "Leads", w: 26 },
];

export function MarketingAnimation({ isActive }: ServiceAnimationProps) {
  const p = usePhase(isActive, MARKS, LOOP);
  const live = p >= 3;
  const engaged = p >= 4;

  return (
    <Scene>
      <motion.div style={box(4, 6, 92, 84)} {...appear(p >= 1, 0, 12)} className={`${surface} overflow-hidden`}>
        {/* Header: title, channels, notifications */}
        <div className="flex h-[13%] items-center gap-[1cqw] border-b border-[#EEF0F4] px-[2cqw]">
          <span className="mr-auto text-[1.8cqw] font-semibold">Campaigns</span>
          {CHANNELS.map((c, i) => (
            <motion.span
              key={c}
              initial={false}
              animate={{
                backgroundColor: engaged ? "#1F4FE0" : "#F3F5F9",
                color: engaged ? "#FFFFFF" : "#626775",
              }}
              transition={{ duration: 0.35, delay: engaged ? i * 0.12 : 0 }}
              className="rounded-full px-[1.2cqw] py-[0.5cqw] text-[1.2cqw] font-semibold"
            >
              {c}
            </motion.span>
          ))}
          <span className="relative ml-[1cqw]">
            <Bell className="size-[2.1cqw] text-[#101114]" />
            <motion.span
              initial={false}
              animate={{ scale: p >= 7 ? 1 : 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 14 }}
              className="absolute -top-[0.3cqw] -right-[0.2cqw] size-[1.2cqw] rounded-full border-2 border-white bg-[#F04438]"
            />
          </span>
        </div>

        {/* Left: ad creative and on/off switch */}
        <div style={box(3, 17, 43, 79)} className="flex flex-col gap-[1.4cqw]">
          <motion.div
            {...appear(p >= 2, 0, 10)}
            className="relative flex flex-1 flex-col gap-[1cqw] rounded-[1.2cqw] border border-[#EEF0F4] p-[1.3cqw]"
          >
            <span className="flex items-center gap-[0.8cqw]">
              <span className="size-[2.4cqw] rounded-full bg-[linear-gradient(135deg,#1F4FE0,#0EA5C4)]" />
              <span className="flex flex-col gap-[0.4cqw]">
                <span className="text-[1.3cqw] font-semibold">Your Brand</span>
                <span className="text-[1.05cqw] text-[#626775]">Sponsored</span>
              </span>
            </span>
            <span className="relative flex flex-1 items-end overflow-hidden rounded-[0.9cqw] bg-[linear-gradient(150deg,#E6EDFF,#4D78FF_60%,#1F4FE0)] p-[1.2cqw]">
              <span className="font-display text-[2cqw] leading-tight font-semibold text-white">
                Book your free consultation
              </span>
              {/* Click on the ad */}
              <motion.span
                className="absolute right-[14%] bottom-[18%]"
                initial={false}
                animate={engaged ? { opacity: [0, 1, 1, 0], scale: [1, 1, 0.85, 1] } : { opacity: 0 }}
                transition={{ duration: 1.1, times: [0, 0.3, 0.55, 1] }}
              >
                <MousePointer2 className="size-[2.6cqw] fill-[#101114] text-white" strokeWidth={1.5} />
              </motion.span>
              <motion.span
                className="absolute right-[12%] bottom-[14%] size-[4.6cqw] rounded-full border-2 border-white"
                initial={false}
                animate={engaged ? { scale: [0, 0, 1.5], opacity: [0, 0.9, 0] } : { scale: 0, opacity: 0 }}
                transition={{ duration: 1.1, times: [0, 0.5, 1] }}
              />
            </span>
            <span className="relative flex items-center gap-[1.6cqw] text-[#626775]">
              <motion.span
                initial={false}
                animate={engaged ? { scale: [1, 1.35, 1] } : { scale: 1 }}
                transition={{ duration: 0.45, delay: engaged ? 0.5 : 0 }}
              >
                <Heart
                  className={`size-[2cqw] transition-colors duration-300 ${engaged ? "fill-[#F04438] text-[#F04438]" : ""}`}
                  strokeWidth={2}
                />
              </motion.span>
              <MessageCircle className="size-[2cqw]" strokeWidth={2} />
              <Send className="size-[2cqw]" strokeWidth={2} />
              {/* Engagement ticks floating up */}
              {["+1", "+1", "+1"].map((t, i) => (
                <motion.span
                  key={i}
                  className="absolute text-[1.2cqw] font-bold text-[#1F4FE0]"
                  style={{ left: `${2 + i * 7}%` }}
                  initial={false}
                  animate={engaged ? { opacity: [0, 1, 0], y: ["0%", "-160%", "-260%"] } : { opacity: 0, y: 0 }}
                  transition={{ duration: 1.2, delay: engaged ? 0.6 + i * 0.25 : 0 }}
                >
                  {t}
                </motion.span>
              ))}
            </span>
          </motion.div>

          {/* Campaign switch */}
          <motion.div
            {...appear(p >= 2, 0.15, 8)}
            className="flex items-center gap-[1cqw] rounded-[1cqw] border border-[#EEF0F4] px-[1.3cqw] py-[1cqw]"
          >
            <span className="text-[1.3cqw] font-semibold">Campaign</span>
            <span className={`text-[1.15cqw] transition-colors duration-300 ${live ? "text-[#12B76A]" : "text-[#626775]"}`}>
              {live ? "Live" : "Paused"}
            </span>
            <motion.span
              initial={false}
              animate={{ backgroundColor: live ? "#1F4FE0" : "#D5DAE5" }}
              className="ml-auto flex h-[2.4cqw] w-[4.4cqw] items-center rounded-full p-[0.3cqw]"
            >
              <motion.span
                initial={false}
                animate={{ x: live ? "100%" : "0%" }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className="size-[1.8cqw] rounded-full bg-white shadow"
              />
            </motion.span>
          </motion.div>
        </div>

        {/* Right: funnel and chart */}
        <div style={box(50, 17, 47, 37)} className="flex flex-col justify-center gap-[1.3cqw] rounded-[1.2cqw] border border-[#EEF0F4] p-[1.6cqw]">
          {FUNNEL.map((f, i) => (
            <div key={f.label} className="flex flex-col gap-[0.5cqw]">
              <span className="text-[1.2cqw] text-[#626775]">{f.label}</span>
              <span className="h-[1.6cqw] rounded-full bg-[#F3F5F9]">
                <motion.span
                  initial={false}
                  animate={{ scaleX: p >= 5 ? 1 : 0 }}
                  transition={{ duration: 0.7, ease: EASE, delay: p >= 5 ? i * 0.18 : 0 }}
                  className="block h-full origin-left rounded-full"
                  style={{ width: `${f.w}%`, background: ["#C7D5FF", "#7EA0FF", "#1F4FE0"][i] }}
                />
              </span>
            </div>
          ))}
        </div>

        <div style={box(50, 58, 47, 38)} className="rounded-[1.2cqw] border border-[#EEF0F4] p-[1.4cqw]">
          <Bar w="35%" className="mb-[1cqw] bg-[#101114]/70" />
          <svg viewBox="0 0 200 80" preserveAspectRatio="none" className="h-[72%] w-full overflow-visible">
            {[20, 40, 60].map((y) => (
              <line key={y} x1="0" x2="200" y1={y} y2={y} stroke="#EEF0F4" strokeWidth="1" />
            ))}
            <motion.path
              d="M0 70 L0 64 C 30 60, 45 50, 70 52 S 110 36, 135 30 S 175 14, 200 8 L200 70 Z"
              fill="url(#mkFill)"
              initial={false}
              animate={{ opacity: p >= 6 ? 1 : 0 }}
              transition={{ duration: 0.6, delay: p >= 6 ? 0.6 : 0 }}
            />
            <motion.path
              d="M0 64 C 30 60, 45 50, 70 52 S 110 36, 135 30 S 175 14, 200 8"
              fill="none"
              stroke="#1F4FE0"
              strokeWidth="2.6"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              initial={false}
              animate={{ pathLength: p >= 6 ? 1 : 0 }}
              transition={{ duration: 1, ease: EASE }}
            />
            <defs>
              <linearGradient id="mkFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#1F4FE0" stopOpacity="0.22" />
                <stop offset="1" stopColor="#1F4FE0" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </motion.div>

      {/* New lead notification */}
      <motion.div
        style={box(57, 80, 40, 13)}
        initial={false}
        animate={{ opacity: p >= 7 ? 1 : 0, y: p >= 7 ? 0 : "40%", scale: p >= 7 ? 1 : 0.96 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        className={`${surface} z-10 flex items-center gap-[1.2cqw] px-[1.6cqw]`}
      >
        <span className="flex size-[3.6cqw] flex-none items-center justify-center rounded-full bg-[#1F4FE0]">
          <UserPlus className="size-[1.9cqw] text-white" strokeWidth={2.2} />
        </span>
        <span className="flex flex-col gap-[0.3cqw]">
          <span className="text-[1.5cqw] font-semibold">New lead</span>
          <span className="text-[1.15cqw] text-[#626775]">From your search ad</span>
        </span>
      </motion.div>
    </Scene>
  );
}
