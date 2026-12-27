"use client";

import { useEffect, useRef, type RefObject } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

/**
 * The step icon, drawn as a field of dots. Scroll position alone decides where
 * every dot is: each one slides from its spot in one icon to its spot in the
 * next, bursting outwards half-way, so the morph is exactly as smooth as the
 * scroll. The cursor pushes dots aside; they spring back when it leaves.
 */

type Stroke = { d: string; w?: number; accent?: boolean };

// Icons in a 400×400 box, one per step (same artwork as before, as strokes).
const ICONS: Stroke[][] = [
  // Intro call: speech bubble with three dots
  [
    { d: "M110 120 h180 a20 20 0 0 1 20 20 v100 a20 20 0 0 1 -20 20 h-110 l-50 40 v-40 h-20 a20 20 0 0 1 -20 -20 v-100 a20 20 0 0 1 20 -20 z" },
    { d: "M160 190 h0.1", w: 22, accent: true },
    { d: "M200 190 h0.1 M240 190 h0.1", w: 22 },
  ],
  // Scope & quote: document with lines and a tick
  [
    { d: "M130 90 h110 l40 40 v170 a12 12 0 0 1 -12 12 h-138 a12 12 0 0 1 -12 -12 v-198 a12 12 0 0 1 12 -12 z M240 90 v40 h40" },
    { d: "M150 160 h100 M150 190 h100 M150 220 h56" },
    { d: "M170 262 l20 20 l42 -42", accent: true },
  ],
  // Design: browser window with a wireframe
  [
    { d: "M104 104 h192 a14 14 0 0 1 14 14 v164 a14 14 0 0 1 -14 14 h-192 a14 14 0 0 1 -14 -14 v-164 a14 14 0 0 1 14 -14 z M90 146 h220" },
    { d: "M112 170 h80 v104 h-80 z M214 178 h74 M214 206 h74 M214 234 h44" },
    { d: "M112 125 h0.1", w: 14, accent: true },
    { d: "M132 125 h0.1", w: 14 },
  ],
  // Build: code brackets with a slash
  [
    { d: "M150 136 l-64 64 l64 64 M250 136 l64 64 l-64 64" },
    { d: "M224 104 l-48 192", accent: true },
  ],
  // Launch & support: rocket
  [
    { d: "M200 76 c52 40 62 112 40 176 h-80 c-22 -64 -12 -136 40 -176 z M162 232 l-34 44 h42 M238 232 l34 44 h-42" },
    { d: "M220 168 a20 20 0 1 1 -40 0 a20 20 0 1 1 40 0", accent: true },
    { d: "M184 272 l16 44 l16 -44", accent: true },
  ],
];

const COUNT = 1000;
const SAMPLE = 200; // offscreen canvas size (half of the 400 box)
const BLUE = "rgb(77,120,255)";
const CYAN = "rgb(34,211,238)";

type Shape = { x: Float32Array; y: Float32Array; a: Uint8Array };

/** Stroke an icon offscreen and pick COUNT points (0..1 box) from its pixels. */
function sampleIcon(strokes: Stroke[]): Shape {
  const c = document.createElement("canvas");
  c.width = c.height = SAMPLE;
  const g = c.getContext("2d", { willReadFrequently: true })!;
  g.scale(SAMPLE / 400, SAMPLE / 400);
  g.lineCap = "round";
  g.lineJoin = "round";
  for (const s of strokes) {
    g.lineWidth = s.w ?? 9;
    // Red channel marks accent pixels so those dots can be cyan.
    g.strokeStyle = s.accent ? "rgb(255,0,255)" : "rgb(0,0,255)";
    g.stroke(new Path2D(s.d));
  }
  const px = g.getImageData(0, 0, SAMPLE, SAMPLE).data;
  const pts: [number, number, number][] = [];
  // Raster order (top to bottom), so dot i lands in roughly the same area of
  // every icon and dots don't criss-cross during a morph.
  for (let y = 0; y < SAMPLE; y += 2) {
    for (let x = 0; x < SAMPLE; x += 2) {
      const i = (y * SAMPLE + x) * 4;
      if (px[i + 3] > 128) pts.push([x / SAMPLE, y / SAMPLE, px[i] > 128 ? 1 : 0]);
    }
  }
  const shape: Shape = { x: new Float32Array(COUNT), y: new Float32Array(COUNT), a: new Uint8Array(COUNT) };
  for (let k = 0; k < COUNT; k++) {
    // Spread COUNT dots evenly over the icon's points, keeping their order.
    const p = pts[Math.floor((k * pts.length) / COUNT)] ?? [0.5, 0.5, 0];
    shape.x[k] = p[0];
    shape.y[k] = p[1];
    shape.a[k] = p[2];
  }
  return shape;
}

/** Holds each icon for part of the step, then morphs: 0..1 → 0..1. */
function settle(f: number) {
  const t = Math.min(1, Math.max(0, (f - 0.18) / 0.64));
  return t * t * (3 - 2 * t);
}

/**
 * `step` is the current step. When `progressRef` is given (the pinned,
 * scroll-driven section) it holds a continuous position 0..N-1 that the dots
 * follow exactly; otherwise they glide to `step` on their own.
 */
export function DotIcons({
  step,
  label,
  progressRef,
}: {
  step: number;
  label: string;
  progressRef?: RefObject<number>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();
  const stepRef = useRef(step);
  const wakeRef = useRef<() => void>(() => {});

  useEffect(() => {
    stepRef.current = step;
    wakeRef.current();
  }, [step]);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const g = c.getContext("2d")!;
    const shapes = ICONS.map(sampleIcon);
    const last = shapes.length - 1;

    // A fixed random burst direction and strength per dot.
    const bx = new Float32Array(COUNT);
    const by = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 0.35 + Math.random() * 0.65;
      bx[i] = Math.cos(a) * r;
      by[i] = Math.sin(a) * r;
    }
    // Cursor offset per dot, springing back to zero.
    const ox = new Float32Array(COUNT);
    const oy = new Float32Array(COUNT);
    const vx = new Float32Array(COUNT);
    const vy = new Float32Array(COUNT);

    let size = 0;
    let dpr = 1;
    let pos = stepRef.current; // shown position, 0..last
    let drawn = -1;
    let offsetsLive = false;
    const ptr = { x: 0, y: 0, on: false };

    const resize = () => {
      size = c.getBoundingClientRect().width;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      c.width = Math.round(size * dpr);
      c.height = Math.round(size * dpr);
      drawn = -1;
      draw();
    };

    const draw = () => {
      const i0 = Math.min(last, Math.floor(pos));
      const i1 = Math.min(last, i0 + 1);
      const t = settle(pos - i0);
      const A = shapes[i0];
      const B = shapes[i1];
      const s = size * 0.78;
      const o = size * 0.11;
      const spread = Math.sin(Math.PI * t) * size * 0.22;
      const d = Math.max(1.6, size / 230);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, size, size);
      // One path per colour; squares are much cheaper than arcs.
      for (const accent of [0, 1]) {
        g.beginPath();
        for (let k = 0; k < COUNT; k++) {
          const a = t < 0.5 ? A.a[k] : B.a[k];
          if (a !== accent) continue;
          const x = o + (A.x[k] + (B.x[k] - A.x[k]) * t) * s + bx[k] * spread + ox[k];
          const y = o + (A.y[k] + (B.y[k] - A.y[k]) * t) * s + by[k] * spread + oy[k];
          g.rect(x - d / 2, y - d / 2, d, d);
        }
        g.fillStyle = accent ? CYAN : BLUE;
        g.fill();
      }
      drawn = pos;
    };

    if (reduced) {
      const ro = new ResizeObserver(resize);
      ro.observe(c);
      wakeRef.current = () => {
        pos = stepRef.current;
        draw();
      };
      return () => {
        ro.disconnect();
        wakeRef.current = () => {};
      };
    }

    let raf = 0;
    let visible = false;

    const frame = () => {
      raf = 0;
      // Where the dots should be: the scroll position, or the current step.
      const target = progressRef ? Math.min(last, Math.max(0, progressRef.current)) : stepRef.current;
      pos = progressRef ? target : pos + (target - pos) * 0.07;
      if (Math.abs(target - pos) < 0.0005) pos = target;

      // Cursor push, with a spring back to rest.
      offsetsLive = false;
      {
        const reach = size * 0.15;
        const i0 = Math.min(last, Math.floor(pos));
        const i1 = Math.min(last, i0 + 1);
        const t = settle(pos - i0);
        const s = size * 0.78;
        const o = size * 0.11;
        for (let k = 0; k < COUNT; k++) {
          if (ptr.on) {
            const x = o + (shapes[i0].x[k] + (shapes[i1].x[k] - shapes[i0].x[k]) * t) * s + ox[k];
            const y = o + (shapes[i0].y[k] + (shapes[i1].y[k] - shapes[i0].y[k]) * t) * s + oy[k];
            const dx = x - ptr.x;
            const dy = y - ptr.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < reach * reach) {
              const dd = Math.sqrt(d2) || 1;
              const f = (1 - dd / reach) * 1.6;
              vx[k] += (dx / dd) * f;
              vy[k] += (dy / dd) * f;
            }
          }
          vx[k] = (vx[k] - ox[k] * 0.06) * 0.86;
          vy[k] = (vy[k] - oy[k] * 0.06) * 0.86;
          ox[k] += vx[k];
          oy[k] += vy[k];
          if (Math.abs(ox[k]) > 0.05 || Math.abs(oy[k]) > 0.05) offsetsLive = true;
        }
      }

      if (pos !== drawn || offsetsLive) draw();
      // Keep going while anything moves. When scroll-driven, keep reading the
      // scroll position while on screen (cheap: it only redraws on change).
      if (visible && (progressRef || pos !== target || offsetsLive || ptr.on)) {
        raf = requestAnimationFrame(frame);
      }
    };

    const wake = () => {
      if (!visible || raf) return;
      raf = requestAnimationFrame(frame);
    };
    wakeRef.current = wake;

    const ro = new ResizeObserver(resize);
    ro.observe(c);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) wake();
      else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(c);

    const move = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      ptr.x = e.clientX - r.left;
      ptr.y = e.clientY - r.top;
      ptr.on = true;
      wake();
    };
    const leave = () => {
      ptr.on = false;
      wake();
    };
    c.addEventListener("pointermove", move);
    c.addEventListener("pointerleave", leave);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      c.removeEventListener("pointermove", move);
      c.removeEventListener("pointerleave", leave);
      wakeRef.current = () => {};
    };
  }, [reduced, progressRef]);

  return (
    <div className="relative aspect-square w-full">
      <div
        aria-hidden="true"
        className="absolute inset-[6%] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(31,79,224,0.28) 0%, rgba(31,79,224,0.07) 45%, transparent 70%)",
        }}
      />
      <canvas ref={canvasRef} role="img" aria-label={label} className="absolute inset-0 size-full" />
    </div>
  );
}
