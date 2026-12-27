"use client";

import { motion } from "motion/react";
import { BarChart3, CalendarDays, Check, FileText, KanbanSquare, Workflow } from "lucide-react";
import type { ReactNode } from "react";
import { EASE, Bar, Scene, box, surface, usePhase, type ServiceAnimationProps } from "./shared";

// Phases: 1 cards drift in · 2 cards settle · 3 links draw · 4 task moves
// To do → Doing → Done · 5 post scheduled · 6 analytics update · 7 one system.
const MARKS = [0.45, 0.8, 1.8, 2.8, 3.8, 4.8, 5.8] as const;
const LOOP = 8;

type CardProps = {
  p: number;
  title: string;
  icon: ReactNode;
  pos: [number, number];
  /** Where the card drifts in from, before it settles. */
  from: { x: string; y: string; rotate: number };
  delay: number;
  children: ReactNode;
};

function Card({ p, title, icon, pos, from, delay, children }: CardProps) {
  const settled = p >= 2;
  return (
    <motion.div
      style={box(pos[0], pos[1], 40, 38)}
      initial={false}
      animate={{
        opacity: p >= 1 ? 1 : 0,
        x: settled ? 0 : from.x,
        y: settled ? 0 : from.y,
        rotate: settled ? 0 : from.rotate,
        scale: p >= 7 ? 0.97 : 1,
      }}
      transition={{ duration: 0.8, ease: EASE, delay: p >= 1 && !settled ? delay : 0 }}
      className={`${surface} z-10 flex flex-col gap-[1cqw] p-[1.6cqw]`}
    >
      <span className="flex items-center gap-[0.8cqw] text-[1.45cqw] font-semibold">
        <span className="flex size-[2.6cqw] items-center justify-center rounded-[0.7cqw] bg-[#EEF2FE] text-[#1F4FE0]">{icon}</span>
        {title}
      </span>
      <div className="relative flex-1">{children}</div>
    </motion.div>
  );
}

// Links from each card's inner corner to the hub (viewBox 400×300).
const LINKS = ["M180 132 C 190 140, 194 142, 200 147", "M220 132 C 210 140, 206 142, 200 147", "M180 162 C 190 156, 194 152, 200 147", "M220 162 C 210 156, 206 152, 200 147"];

const BARS_BEFORE = [30, 42, 36, 50, 44, 52];
const BARS_AFTER = [36, 50, 48, 64, 72, 86];

export function ManagementAnimation({ isActive }: ServiceAnimationProps) {
  const p = usePhase(isActive, MARKS, LOOP);
  const unified = p >= 7;

  return (
    <Scene>
      <svg viewBox="0 0 400 300" className="pointer-events-none absolute inset-0 size-full">
        {LINKS.map((d, i) => (
          <motion.path
            key={d}
            d={d}
            fill="none"
            stroke={unified ? "#1F4FE0" : "#B7C5EE"}
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={unified ? "0 0" : "3 4"}
            initial={false}
            animate={{ pathLength: p >= 3 ? 1 : 0, opacity: p >= 3 ? 1 : 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: p >= 3 ? i * 0.1 : 0 }}
          />
        ))}
      </svg>

      {/* Content calendar (Social media) */}
      <Card p={p} title="Content calendar" icon={<CalendarDays className="size-[1.6cqw]" strokeWidth={2.2} />} pos={[5, 6]} from={{ x: "-10%", y: "-8%", rotate: -5 }} delay={0}>
        <div className="grid h-full grid-cols-7 grid-rows-3 gap-[0.5cqw]">
          {Array.from({ length: 21 }, (_, i) => {
            const post = [2, 5, 9, 15, 18].includes(i);
            const target = i === 11;
            return (
              <span key={i} className="relative rounded-[0.4cqw] bg-[#F5F7FB]">
                {post && <span className="absolute top-[20%] left-[20%] size-[0.9cqw] rounded-full bg-[#0EA5C4]" />}
                {target && (
                  <motion.span
                    initial={false}
                    animate={{ opacity: p >= 5 ? 1 : 0, y: p >= 5 ? "0%" : "-140%", scale: p >= 5 ? 1 : 1.3 }}
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                    className="absolute inset-0 flex items-center justify-center rounded-[0.4cqw] bg-[#1F4FE0]"
                  >
                    <Check className="size-[1.4cqw] text-white" strokeWidth={3} />
                  </motion.span>
                )}
              </span>
            );
          })}
        </div>
      </Card>

      {/* Task board */}
      <Card p={p} title="Tasks" icon={<KanbanSquare className="size-[1.6cqw]" strokeWidth={2.2} />} pos={[55, 6]} from={{ x: "10%", y: "-8%", rotate: 5 }} delay={0.08}>
        <div className="grid h-full grid-cols-3 gap-[0.8cqw]">
          {["To do", "Doing", "Done"].map((col) => (
            <div key={col} className="flex flex-col gap-[0.6cqw] rounded-[0.6cqw] bg-[#F5F7FB] p-[0.6cqw]">
              <span className="text-[1.05cqw] font-semibold text-[#626775]">{col}</span>
              <span className="h-[2.2cqw] rounded-[0.5cqw] bg-white" />
            </div>
          ))}
          {/* The task that moves across the board */}
          <motion.span
            initial={false}
            animate={p >= 4 ? { left: ["2%", "35.5%", "69%"] } : { left: "2%" }}
            transition={p >= 4 ? { duration: 1.6, times: [0, 0.45, 1], ease: "easeInOut" } : { duration: 0 }}
            className="absolute bottom-[8%] flex h-[2.8cqw] w-[29%] items-center gap-[0.5cqw] rounded-[0.5cqw] bg-[#1F4FE0] px-[0.6cqw] shadow-[0_0.6cqw_1.4cqw_-0.4cqw_rgba(31,79,224,0.55)]"
          >
            <motion.span initial={false} animate={{ opacity: p >= 5 ? 1 : 0 }}>
              <Check className="size-[1.2cqw] text-white" strokeWidth={3} />
            </motion.span>
            <span className="h-[0.7cqw] flex-1 rounded-full bg-white/70" />
          </motion.span>
        </div>
      </Card>

      {/* Strategy (Consultancy) */}
      <Card p={p} title="Strategy" icon={<FileText className="size-[1.6cqw]" strokeWidth={2.2} />} pos={[5, 56]} from={{ x: "-10%", y: "8%", rotate: 4 }} delay={0.16}>
        <div className="flex h-full flex-col justify-center gap-[1cqw]">
          {[0, 1, 2].map((i) => (
            <span key={i} className="flex items-center gap-[0.8cqw]">
              <span
                className={`flex size-[2cqw] items-center justify-center rounded-full text-[1cqw] font-bold transition-colors duration-500 ${
                  i === 0 && unified ? "bg-[#1F4FE0] text-white" : "bg-[#EEF2FE] text-[#1F4FE0]"
                }`}
              >
                {i + 1}
              </span>
              <Bar w={["80%", "65%", "50%"][i]} className={i === 0 ? "bg-[#101114]/70" : ""} />
            </span>
          ))}
        </div>
      </Card>

      {/* Analytics (Digital) */}
      <Card p={p} title="Analytics" icon={<BarChart3 className="size-[1.6cqw]" strokeWidth={2.2} />} pos={[55, 56]} from={{ x: "10%", y: "8%", rotate: -4 }} delay={0.24}>
        <div className="flex h-full items-end gap-[0.8cqw] border-b border-[#EEF0F4] pb-[0.4cqw]">
          {BARS_AFTER.map((h, i) => (
            <motion.span
              key={i}
              initial={false}
              animate={{ height: `${p >= 6 ? h : BARS_BEFORE[i]}%` }}
              transition={{ duration: 0.7, ease: EASE, delay: p >= 6 ? i * 0.06 : 0 }}
              className="flex-1 rounded-t-[0.4cqw]"
              style={{ background: i === BARS_AFTER.length - 1 ? "#1F4FE0" : "#C7D5FF" }}
            />
          ))}
        </div>
      </Card>

      {/* Hub: everything connected into one system */}
      <motion.div
        className="absolute top-[49%] left-1/2 z-20 flex size-[8cqw] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#1F4FE0] text-white shadow-[0_1cqw_3cqw_-0.6cqw_rgba(31,79,224,0.6)]"
        initial={false}
        animate={{ scale: unified ? 1 : 0, opacity: unified ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 16 }}
      >
        <Workflow className="size-[3.6cqw]" strokeWidth={2} />
      </motion.div>
      <motion.span
        className="absolute top-[49%] left-1/2 size-[8cqw] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#1F4FE0]"
        initial={false}
        animate={unified && isActive ? { scale: [1, 1.7], opacity: [0.6, 0] } : { opacity: 0 }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
      />
    </Scene>
  );
}
