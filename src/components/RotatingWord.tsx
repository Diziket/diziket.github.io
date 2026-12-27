"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { heroWords, type HeroWord } from "@/lib/content";
import { useInView } from "./useInView";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "#1F4FE0",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  className: "h-[58%] w-[58%]",
};

const CYAN = "#0EA5C4";

// One small line icon per word, in a 24×24 box.
const icons: Record<HeroWord, ReactNode> = {
  Sales: (
    <>
      <path d="M3 17l6-6 4 4 8-8" />
      <path d="M14 7h7v7" stroke={CYAN} />
    </>
  ),
  Clicks: (
    <>
      <path d="M8 4l12 6.5-5.2 1.6L12.5 17z" />
      <path d="M3 3.5l2 1.2M2.5 8.5h2.3M5 12.5l1.8-1.2" stroke={CYAN} />
    </>
  ),
  Customers: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
      <path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.2a6 6 0 0 1 3.5 5.8" stroke={CYAN} />
    </>
  ),
  Traffic: (
    <>
      <path d="M3 12h4l3-7 4 14 3-7h4" />
    </>
  ),
  Revenue: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M15 9.2A3 3 0 0 0 12 7.8c-1.7 0-3 .9-3 2.1 0 2.9 6 1.5 6 4.3 0 1.2-1.3 2.1-3 2.1a3.3 3.3 0 0 1-3-1.5M12 6v1.8M12 16.3V18" stroke={CYAN} />
    </>
  ),
  Views: (
    <>
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" stroke={CYAN} />
    </>
  ),
  Installs: (
    <>
      <rect x="6" y="2" width="12" height="20" rx="3" />
      <path d="M12 7v7M9 11.5l3 3 3-3" stroke={CYAN} />
    </>
  ),
  Clients: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
      <path d="M3 13h18" stroke={CYAN} />
    </>
  ),
  Calls: (
    <>
      <path d="M5 3h3.5l1.5 4.5-2.2 1.6a12 12 0 0 0 7.1 7.1l1.6-2.2L21 15.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" />
      <path d="M14.5 3.5a6 6 0 0 1 6 6" stroke={CYAN} />
    </>
  ),
  Orders: (
    <>
      <path d="M5 7h14l-1 14H6z" />
      <path d="M9 10V6a3 3 0 0 1 6 0v4" stroke={CYAN} />
    </>
  ),
  Bookings: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
      <path d="M9 15l2 2 4-4" stroke={CYAN} />
    </>
  ),
  Leads: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.2" fill={CYAN} stroke={CYAN} />
    </>
  ),
};

function WordIcon({ word }: { word: HeroWord }) {
  return <svg {...iconProps}>{icons[word]}</svg>;
}

export function RotatingWord() {
  const [i, setI] = useState(0);
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref);

  // Rotate only while on screen.
  useEffect(() => {
    if (reduced || !inView) return;
    const t = setInterval(() => setI((n) => (n + 1) % heroWords.length), 2400);
    return () => clearInterval(t);
  }, [reduced, inView]);

  const word = heroWords[i];
  return (
    <span ref={ref} className="inline-flex">
      {/* key forces a remount so the swap-in animation replays on each change */}
      <span key={word} className="swap inline-flex items-center gap-[0.14em]">
        <span className="tile">
          <WordIcon word={word} />
        </span>
        {word}
      </span>
    </span>
  );
}
