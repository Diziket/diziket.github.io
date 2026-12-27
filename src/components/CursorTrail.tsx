"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

const COUNT = 14;
const dots = Array.from({ length: COUNT }, (_, i) => {
  const size = i === 0 ? 14 : Math.max(4, 12 - i * 0.6);
  return {
    size,
    color: i === 0 ? "#1F4FE0" : i % 2 ? "rgba(31,79,224,0.55)" : "rgba(14,165,196,0.5)",
    glow: i === 0 ? "0 0 18px rgba(31,79,224,0.6)" : "none",
  };
});

/** A trail of dots that follows the mouse (desktop pointers only). */
export function CursorTrail() {
  const els = useRef<(HTMLSpanElement | null)[]>([]);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !window.matchMedia("(pointer: fine)").matches) return;
    const m = { x: -200, y: -200, on: false };
    const pts = dots.map(() => ({ x: m.x, y: m.y }));
    let raf = 0;
    const nodes = els.current;

    // Runs only while the dots are catching up, then stops until the mouse moves.
    const step = () => {
      let { x, y } = m;
      let moving = false;
      nodes.forEach((el, i) => {
        const p = pts[i];
        p.x += (x - p.x) * 0.38;
        p.y += (y - p.y) * 0.38;
        if (Math.abs(x - p.x) > 0.1 || Math.abs(y - p.y) > 0.1) moving = true;
        x = p.x;
        y = p.y;
        if (el) {
          el.style.transform = `translate(${p.x}px,${p.y}px)`;
          el.style.opacity = m.on ? String((1 - i / COUNT) * 0.9) : "0";
        }
      });
      raf = moving ? requestAnimationFrame(step) : 0;
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(step);
    };

    const onMove = (e: MouseEvent) => {
      m.x = e.clientX;
      m.y = e.clientY;
      m.on = true;
      wake();
    };
    const onLeave = () => {
      m.on = false;
      wake();
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      nodes.forEach((el) => el && (el.style.opacity = "0"));
    };
  }, [reduced]);

  return (
    <>
      {dots.map((d, i) => (
        <span
          key={i}
          ref={(el) => {
            els.current[i] = el;
          }}
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-50 rounded-full opacity-0"
          style={{
            width: d.size,
            height: d.size,
            margin: `${-d.size / 2}px 0 0 ${-d.size / 2}px`,
            background: d.color,
            boxShadow: d.glow,
          }}
        />
      ))}
    </>
  );
}
