"use client";

import { motion } from "motion/react";
import { BarChart3, Bell, Home, Server, Sparkles, User } from "lucide-react";
import { EASE, Bar, Scene, TagRow, appear, box, surface, usePhase, type ServiceAnimationProps } from "./shared";

// Phases: 1 phone in · 2 splash · 3 login · 4 dashboard · 5 dashboard widgets ·
// 6 tablet joins · 7 API link · 8 platform labels. Phase 0 resets.
const MARKS = [0.45, 0.8, 1.5, 2.0, 2.5, 3.5, 4.5, 5.5] as const;
const LOOP = 7.6;

/** Fades a full-screen layer of the phone in and out. */
function Screen({ on, children, className }: { on: boolean; children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial={false}
      animate={{ opacity: on ? 1 : 0, scale: on ? 1 : 1.04 }}
      transition={{ duration: 0.45, ease: EASE }}
      className={`absolute inset-0 ${className ?? ""}`}
    >
      {children}
    </motion.div>
  );
}

export function AppSoftwareAnimation({ isActive }: ServiceAnimationProps) {
  const p = usePhase(isActive, MARKS, LOOP);
  const pair = p >= 6;

  return (
    <Scene>
      {/* Tablet: joins beside the phone */}
      <motion.div
        style={box(47, 17, 46, 56)}
        initial={false}
        animate={{ opacity: pair ? 1 : 0, x: pair ? 0 : "12%", rotate: pair ? 2 : 6 }}
        transition={{ duration: 0.8, ease: EASE }}
        className={`${surface} rounded-[2cqw] bg-[#101114] p-[0.9cqw]`}
      >
        <div className="flex h-full overflow-hidden rounded-[1.3cqw] bg-white">
          <div className="flex w-[18%] flex-col items-center gap-[1.6cqw] bg-[#F5F7FB] pt-[2cqw]">
            <span className="size-[2.4cqw] rounded-[0.7cqw] bg-[#1F4FE0]" />
            {[0, 1, 2].map((i) => (
              <span key={i} className="size-[1.6cqw] rounded-[0.5cqw] bg-[#DDE2EC]" />
            ))}
          </div>
          <div className="flex flex-1 flex-col gap-[1.2cqw] p-[1.8cqw]">
            <Bar w="40%" className="h-[1.2cqw] bg-[#101114]/80" />
            <div className="flex gap-[1cqw]">
              {["#1F4FE0", "#0EA5C4", "#101114"].map((c) => (
                <span key={c} className="flex h-[6cqw] flex-1 flex-col justify-end gap-[0.5cqw] rounded-[0.8cqw] border border-[#EEF0F4] p-[0.8cqw]">
                  <span className="h-[1.1cqw] w-[45%] rounded-full" style={{ background: c }} />
                  <Bar w="70%" />
                </span>
              ))}
            </div>
            <div className="flex flex-1 items-end gap-[0.9cqw] rounded-[0.8cqw] border border-[#EEF0F4] p-[1.2cqw]">
              {[40, 62, 48, 75, 58, 88, 70].map((h, i) => (
                <motion.span
                  key={i}
                  initial={false}
                  animate={{ scaleY: pair ? 1 : 0.2 }}
                  transition={{ duration: 0.6, ease: EASE, delay: pair ? 0.3 + i * 0.05 : 0 }}
                  className="flex-1 origin-bottom rounded-t-[0.4cqw] bg-[#1F4FE0]/80"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* API node linking both devices */}
      <svg viewBox="0 0 400 300" className="pointer-events-none absolute inset-0 size-full">
        {[
          "M196 44 C 176 46, 160 58, 150 74",
          "M216 44 C 250 48, 270 60, 285 66",
        ].map((d, i) => (
          <g key={d}>
            <motion.path
              d={d}
              fill="none"
              stroke="#1F4FE0"
              strokeWidth="1.6"
              strokeDasharray="4 4"
              initial={false}
              animate={{ pathLength: p >= 7 ? 1 : 0, opacity: p >= 7 ? 1 : 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: i * 0.12 }}
            />
            {/* Data pulse travelling along the link */}
            <motion.circle
              r="3"
              fill="#1F4FE0"
              initial={false}
              animate={
                p >= 7 && isActive
                  ? { opacity: [0, 1, 1, 0], offsetDistance: ["0%", "100%"] }
                  : { opacity: 0 }
              }
              transition={{ duration: 1.1, repeat: Infinity, delay: 0.6 + i * 0.4, ease: "easeInOut" }}
              style={{ offsetPath: `path("${d}")` }}
            />
          </g>
        ))}
      </svg>
      <motion.div
        style={box(44, 6, 13, 9)}
        {...appear(p >= 7, 0, -6)}
        className={`${surface} flex items-center justify-center gap-[0.7cqw] rounded-full text-[1.6cqw] font-semibold`}
      >
        <Server className="size-[1.9cqw] text-[#1F4FE0]" strokeWidth={2.2} /> API
      </motion.div>

      {/* Phone */}
      <motion.div
        style={box(37, 10, 26, 76)}
        initial={false}
        animate={{
          opacity: p >= 1 ? 1 : 0,
          y: p >= 1 ? 0 : "5%",
          x: pair ? "-62%" : 0,
          rotate: pair ? -3 : 0,
        }}
        transition={{ duration: 0.8, ease: EASE }}
        className="z-10 rounded-[3.6cqw] bg-[#101114] p-[0.8cqw] shadow-[0_2.4cqw_5cqw_-1.6cqw_rgba(16,17,20,0.45)]"
      >
        <div className="relative h-full overflow-hidden rounded-[2.9cqw] bg-[#0D1020]">
          {/* Splash */}
          <Screen on={p === 2} className="flex flex-col items-center justify-center gap-[1.2cqw] bg-[linear-gradient(160deg,#4D78FF,#1F4FE0)]">
            <motion.span
              initial={false}
              animate={{ scale: p === 2 ? 1 : 0.6 }}
              transition={{ type: "spring", stiffness: 260, damping: 16 }}
              className="flex size-[7cqw] items-center justify-center rounded-[2cqw] bg-white"
            >
              <Sparkles className="size-[3.6cqw] text-[#1F4FE0]" strokeWidth={2} />
            </motion.span>
            <span className="text-[1.6cqw] font-semibold text-white">Your App</span>
          </Screen>

          {/* Login */}
          <Screen on={p === 3} className="flex flex-col justify-center gap-[1.3cqw] bg-white px-[2.2cqw]">
            <span className="mx-auto mb-[1cqw] flex size-[5cqw] items-center justify-center rounded-full bg-[#EEF2FE]">
              <User className="size-[2.6cqw] text-[#1F4FE0]" />
            </span>
            <span className="text-center text-[1.8cqw] font-semibold">Welcome back</span>
            <span className="h-[3.6cqw] rounded-[0.9cqw] border border-[#E5E7EB]" />
            <span className="h-[3.6cqw] rounded-[0.9cqw] border border-[#E5E7EB]" />
            <span className="flex h-[3.6cqw] items-center justify-center rounded-[0.9cqw] bg-[#1F4FE0] text-[1.5cqw] font-semibold text-white">
              Sign in
            </span>
          </Screen>

          {/* Dashboard */}
          <Screen on={p >= 4} className="flex flex-col gap-[1.3cqw] bg-white p-[1.8cqw] pt-[3cqw]">
            <div className="flex items-center gap-[1cqw]">
              <span className="flex size-[3.6cqw] items-center justify-center rounded-full bg-[#EEF2FE]">
                <User className="size-[2cqw] text-[#1F4FE0]" />
              </span>
              <span className="flex flex-1 flex-col gap-[0.5cqw]">
                <span className="text-[1.3cqw] text-[#626775]">Good morning</span>
                <Bar w="70%" className="bg-[#101114]/80" />
              </span>
              <span className="relative">
                <Bell className="size-[2.2cqw] text-[#101114]" />
                <motion.span
                  initial={false}
                  animate={{ scale: p >= 5 ? 1 : 0 }}
                  transition={{ type: "spring", stiffness: 400, damping: 14, delay: p >= 5 ? 0.5 : 0 }}
                  className="absolute -top-[0.4cqw] -right-[0.3cqw] size-[1.3cqw] rounded-full border-2 border-white bg-[#F04438]"
                />
              </span>
            </div>

            <div className="rounded-[1.2cqw] bg-[linear-gradient(150deg,#1F4FE0,#4D78FF)] p-[1.4cqw] text-white">
              <span className="text-[1.2cqw] opacity-80">This week</span>
              <svg viewBox="0 0 100 34" className="mt-[0.6cqw] w-full overflow-visible">
                <motion.path
                  d="M0 28 C 12 26, 18 16, 30 18 S 50 26, 60 14 S 82 6, 100 4"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  initial={false}
                  animate={{ pathLength: p >= 5 ? 1 : 0 }}
                  transition={{ duration: 0.9, ease: EASE }}
                />
              </svg>
            </div>

            <div className="flex gap-[1cqw]">
              {[0, 1].map((i) => (
                <motion.span
                  key={i}
                  {...appear(p >= 5, 0.15 + i * 0.1, 6)}
                  className="flex h-[7cqw] flex-1 flex-col justify-between rounded-[1cqw] border border-[#EEF0F4] p-[1cqw]"
                >
                  <span className="size-[1.8cqw] rounded-[0.5cqw]" style={{ background: i ? "#0EA5C4" : "#1F4FE0" }} />
                  <Bar w="70%" className="bg-[#101114]/70" />
                </motion.span>
              ))}
            </div>

            <motion.span
              {...appear(p >= 5, 0.35, 6)}
              className="flex h-[3.6cqw] items-center justify-center rounded-[0.9cqw] bg-[#101114] text-[1.4cqw] font-semibold text-white"
            >
              New order
            </motion.span>

            {/* Bottom navigation */}
            <div className="mt-auto flex justify-around border-t border-[#EEF0F4] pt-[1.2cqw]">
              {[Home, BarChart3, Bell, User].map((Icon, i) => (
                <Icon key={i} className={`size-[2.1cqw] ${i === 0 ? "text-[#1F4FE0]" : "text-[#A0A6B4]"}`} strokeWidth={2.2} />
              ))}
            </div>
          </Screen>

          {/* Notch */}
          <span className="absolute top-[1.2%] left-1/2 h-[2.2%] w-[34%] -translate-x-1/2 rounded-full bg-[#101114]" />
        </div>
      </motion.div>

      <TagRow tags={["Android", "iOS"]} on={p >= 8} />
    </Scene>
  );
}
