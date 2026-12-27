"use client";

import { motion } from "motion/react";
import { ArrowUp, MapPin, Phone, Search, Sparkles, Star } from "lucide-react";
import { EASE, Bar, Scene, TagRow, appear, box, surface, usePhase, type ServiceAnimationProps } from "./shared";

// Phases: 1 search UI in · 2 query typed · 3 results · 4 your result climbs ·
// 5 local listing · 6 AI answer · 7 labels. Phase 0 resets.
const MARKS = [0.45, 0.8, 1.8, 2.8, 3.8, 4.5, 5.2] as const;
const LOOP = 7.6;

const QUERY = "web design agency near me";
// Typing: reveal the text one character at a time.
const typeEase = (t: number) => Math.floor(t * QUERY.length) / QUERY.length;

type Result = { url: string; title?: string; yours?: boolean };
const RESULTS: Result[] = [
  { url: "example-studio.com" },
  { url: "another-agency.com" },
  { url: "yourbusiness.com", title: "Your Business · Web design & development", yours: true },
];
// Card position (in card heights) before and after your result climbs.
const BEFORE = [0, 1, 2];
const AFTER = [1, 2, 0];

export function OptimizationAnimation({ isActive }: ServiceAnimationProps) {
  const p = usePhase(isActive, MARKS, LOOP);
  const climbed = p >= 4;

  return (
    <Scene>
      {/* Search field */}
      <motion.div
        style={box(5, 6, 58, 10)}
        {...appear(p >= 1, 0, -8)}
        className={`${surface} flex items-center gap-[1.2cqw] rounded-full px-[2cqw]`}
      >
        <Search className="size-[2.2cqw] flex-none text-[#1F4FE0]" strokeWidth={2.4} />
        <span className="relative text-[1.8cqw] whitespace-nowrap">
          <motion.span
            className="inline-block overflow-hidden align-bottom"
            initial={false}
            animate={{ clipPath: p >= 2 ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" }}
            transition={p >= 2 && p < 3 ? { duration: 0.9, ease: typeEase } : { duration: 0 }}
          >
            {QUERY}
          </motion.span>
          <motion.span
            initial={false}
            animate={p === 2 ? { opacity: [1, 0, 1] } : { opacity: 0 }}
            transition={{ duration: 0.7, repeat: p === 2 ? Infinity : 0 }}
            className="ml-[0.2cqw] inline-block h-[2.2cqw] w-[0.25cqw] translate-y-[0.3cqw] bg-[#1F4FE0]"
          />
        </span>
      </motion.div>

      {/* Organic results (SEO) */}
      <div style={box(5, 21, 58, 66)}>
        {RESULTS.map((r, i) => (
          <motion.div
            key={r.url}
            initial={false}
            animate={{
              opacity: p >= 3 ? 1 : 0,
              y: `${(climbed ? AFTER[i] : BEFORE[i]) * 118}%`,
            }}
            transition={{
              opacity: { duration: 0.45, delay: p >= 3 ? i * 0.12 : 0 },
              y: { duration: 0.9, ease: EASE },
            }}
            className={`${surface} absolute inset-x-0 top-0 flex h-[27%] flex-col justify-center gap-[0.7cqw] px-[2cqw] ${
              r.yours ? "z-10 border-[#1F4FE0]/60 shadow-[0_1.4cqw_3.4cqw_-1.2cqw_rgba(31,79,224,0.35)]" : ""
            }`}
          >
            <span className="flex items-center gap-[0.8cqw] text-[1.3cqw] text-[#626775]">
              <span className={`size-[1.6cqw] rounded-full ${r.yours ? "bg-[#1F4FE0]" : "bg-[#DDE2EC]"}`} />
              {r.url}
            </span>
            {r.title ? (
              <span className="truncate text-[1.7cqw] font-semibold text-[#1F4FE0]">{r.title}</span>
            ) : (
              <Bar w="75%" className="h-[1.2cqw] bg-[#C9D2E6]" />
            )}
            <Bar w="90%" />
            {r.yours && (
              <motion.span
                initial={false}
                animate={{ opacity: climbed ? 1 : 0, scale: climbed ? 1 : 0.6 }}
                transition={{ duration: 0.4, delay: climbed ? 0.5 : 0 }}
                className="absolute top-1/2 right-[2cqw] flex size-[3.6cqw] -translate-y-1/2 items-center justify-center rounded-full bg-[#1F4FE0] text-white"
              >
                <ArrowUp className="size-[2cqw]" strokeWidth={2.6} />
              </motion.span>
            )}
          </motion.div>
        ))}
      </div>

      {/* Local listing (GMB) */}
      <motion.div
        style={box(67, 6, 28, 45)}
        {...appear(p >= 5, 0, 10)}
        className={`${surface} flex flex-col overflow-hidden`}
      >
        <div
          className="relative h-[52%] bg-[#EEF2F8]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1.5px, transparent 1.5px), linear-gradient(90deg, #fff 1.5px, transparent 1.5px)",
            backgroundSize: "22% 30%",
          }}
        >
          <span className="absolute top-[45%] left-0 h-[10%] w-full -rotate-12 bg-white" />
          <motion.span
            initial={false}
            animate={{ y: p >= 5 ? 0 : "-80%", opacity: p >= 5 ? 1 : 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 15, delay: p >= 5 ? 0.25 : 0 }}
            className="absolute top-[18%] left-[42%]"
          >
            <MapPin className="size-[4cqw] fill-[#1F4FE0] text-white" strokeWidth={1.6} />
          </motion.span>
        </div>
        <div className="flex flex-1 flex-col justify-center gap-[0.7cqw] px-[1.6cqw]">
          <span className="text-[1.6cqw] font-semibold">Your Business</span>
          <span className="flex gap-[0.3cqw]">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} className="size-[1.4cqw] text-[#C9D2E6]" strokeWidth={2} />
            ))}
          </span>
          <span className="flex w-fit items-center gap-[0.5cqw] rounded-full bg-[#EEF2FE] px-[1.2cqw] py-[0.4cqw] text-[1.2cqw] font-semibold text-[#1F4FE0]">
            <Phone className="size-[1.2cqw]" strokeWidth={2.4} /> Call
          </span>
        </div>
      </motion.div>

      {/* AI answer (GEO / AEO) */}
      <motion.div
        style={box(67, 55, 28, 32)}
        {...appear(p >= 6, 0, 10)}
        className={`${surface} flex flex-col gap-[0.9cqw] p-[1.6cqw]`}
      >
        <span className="flex items-center gap-[0.6cqw] text-[1.3cqw] font-semibold text-[#626775]">
          <Sparkles className="size-[1.6cqw] text-[#1F4FE0]" strokeWidth={2.2} /> AI answer
        </span>
        <Bar w="95%" />
        <Bar w="80%" />
        <motion.span
          initial={false}
          animate={{ opacity: p >= 6 ? 1 : 0, x: p >= 6 ? 0 : -6 }}
          transition={{ duration: 0.5, delay: p >= 6 ? 0.35 : 0 }}
          className="mt-auto rounded-[0.8cqw] bg-[#EEF2FE] px-[1.2cqw] py-[0.8cqw] text-[1.3cqw] leading-snug text-[#101114]"
        >
          A good option nearby is <b className="text-[#1F4FE0]">Your Business</b>.
        </motion.span>
      </motion.div>

      <TagRow tags={["SEO", "GEO", "AEO", "GMB"]} on={p >= 7} />
    </Scene>
  );
}
