"use client";

import { useEffect, useRef } from "react";
import { LAND_POINTS } from "@/lib/globe-data";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

type Vec = [number, number, number];

// Hub (India) and the client cities the arcs fly to: UAE, USA, UK, Canada.
const HUB: [number, number] = [17.4, 78.5];
const CITIES: [number, number][] = [
  [25.2, 55.3], // Dubai
  [40.7, -74.0], // New York
  [51.5, -0.1], // London
  [43.7, -79.4], // Toronto
];

const RAD = Math.PI / 180;
const toVec = (la: number, lo: number): Vec => [
  Math.cos(la * RAD) * Math.cos(lo * RAD),
  Math.sin(la * RAD),
  Math.cos(la * RAD) * Math.sin(lo * RAD),
];

type Geo = {
  land: { v: Vec; accent: boolean }[];
  grat: Vec[];
  hub: Vec;
  cities: Vec[];
  arcs: Vec[][];
};

let geoCache: Geo | null = null;
export function buildGeo(): Geo {
  if (geoCache) return geoCache;
  const L = LAND_POINTS.split(",").map(Number);
  const land: Geo["land"] = [];
  for (let i = 0; i < L.length; i += 2) {
    land.push({ v: toVec(L[i], L[i + 1]), accent: (i / 2) % 13 === 0 });
  }
  const grat: Vec[] = [];
  for (const la of [-60, -30, 0, 30, 60]) for (let j = 0; j < 120; j++) grat.push(toVec(la, j * 3));
  const hub = toVec(...HUB);
  const cities = CITIES.map((c) => toVec(...c));
  // Great-circle arcs from hub to each city, lifted off the surface.
  const arcs = cities.map((c) => {
    const dot = hub[0] * c[0] + hub[1] * c[1] + hub[2] * c[2];
    const om = Math.acos(Math.max(-1, Math.min(1, dot)));
    const so = Math.sin(om);
    const pts: Vec[] = [];
    for (let k = 0; k <= 48; k++) {
      const t = k / 48;
      const A = Math.sin((1 - t) * om) / so;
      const B = Math.sin(t * om) / so;
      const h = 1 + Math.sin(Math.PI * t) * (0.08 + om * 0.12);
      pts.push([(hub[0] * A + c[0] * B) * h, (hub[1] * A + c[1] * B) * h, (hub[2] * A + c[2] * B) * h]);
    }
    return pts;
  });
  geoCache = { land, grat, hub, cities, arcs };
  return geoCache;
}

const TAU = Math.PI * 2;

export function drawGlobe(c: HTMLCanvasElement, geo: Geo, ang: number, tilt: number, T: number) {
  const w = c.clientWidth;
  const h = c.clientHeight;
  if (!w || !h) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  if (c.width !== Math.round(w * dpr)) {
    c.width = Math.round(w * dpr);
    c.height = Math.round(h * dpr);
  }
  const g = c.getContext("2d");
  if (!g) return;
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, w, h);

  const R = Math.min(w, h) * 0.56;
  const cx = w / 2;
  const cy = h * 0.46;
  const t = 0.22 + tilt * 0.2;
  const ca = Math.cos(ang), sa = Math.sin(ang), ct = Math.cos(t), st = Math.sin(t);
  const P = (p: Vec): Vec => {
    const x = p[0] * ca - p[2] * sa;
    const z = p[0] * sa + p[2] * ca;
    const y2 = p[1] * ct - z * st;
    const z2 = p[1] * st + z * ct;
    const k = 1.25 / (1.6 - z2 * 0.35);
    // x flipped so east is to the right, as on a map.
    return [cx - x * R * k, cy - y2 * R * k, z2];
  };

  const rim = R * 0.78;
  const body = g.createRadialGradient(cx - rim * 0.3, cy - rim * 0.35, rim * 0.1, cx, cy, rim);
  body.addColorStop(0, "rgba(31,79,224,0.20)");
  body.addColorStop(1, "rgba(10,15,36,0.0)");
  g.fillStyle = body;
  g.beginPath();
  g.arc(cx, cy, rim, 0, TAU);
  g.fill();
  g.strokeStyle = "rgba(143,169,255,0.22)";
  g.lineWidth = 1;
  g.beginPath();
  g.arc(cx, cy, rim, 0, TAU);
  g.stroke();

  g.fillStyle = "#8FA9FF";
  for (const p of geo.grat) {
    const q = P(p);
    g.globalAlpha = q[2] > 0 ? 0.22 : 0.05;
    g.fillRect(q[0], q[1], 1, 1);
  }

  // Back-facing points first, then front-facing on top.
  for (let pass = 0; pass < 2; pass++) {
    for (const { v, accent } of geo.land) {
      const q = P(v);
      const front = q[2] > 0;
      if (front !== (pass === 1)) continue;
      const d = (q[2] + 1) / 2;
      g.globalAlpha = front ? 0.35 + d * 0.65 : 0.06 + d * 0.12;
      g.fillStyle = accent && front ? "#22D3EE" : "#5B82FF";
      g.beginPath();
      g.arc(q[0], q[1], front ? 0.8 + d * 1.5 : 0.7, 0, TAU);
      g.fill();
    }
  }

  geo.arcs.forEach((arc, i) => {
    g.strokeStyle = "#4D78FF";
    g.lineWidth = 1.2;
    for (let k = 0; k < arc.length - 1; k++) {
      const q1 = P(arc[k]);
      const q2 = P(arc[k + 1]);
      if (q1[2] < -0.05 && q2[2] < -0.05) continue;
      g.globalAlpha = 0.18 + Math.max(0, q1[2]) * 0.35;
      g.beginPath();
      g.moveTo(q1[0], q1[1]);
      g.lineTo(q2[0], q2[1]);
      g.stroke();
    }
    // A glowing packet travelling along each arc.
    const u = (T * 0.28 + i * 0.19) % 1.5;
    if (u <= 1) {
      const idx = Math.min(arc.length - 1, Math.floor(u * (arc.length - 1)));
      const q = P(arc[idx]);
      if (q[2] > -0.05) {
        g.globalAlpha = 1;
        g.fillStyle = "#22D3EE";
        g.shadowColor = "#22D3EE";
        g.shadowBlur = 10;
        g.beginPath();
        g.arc(q[0], q[1], 2.6, 0, TAU);
        g.fill();
        g.shadowBlur = 0;
      }
    }
  });

  [geo.hub, ...geo.cities].forEach((p, i) => {
    const q = P(p);
    if (q[2] < 0) return;
    const pulse = (T * 0.8 + i * 0.3) % 1;
    g.globalAlpha = (1 - pulse) * 0.6;
    g.strokeStyle = "#22D3EE";
    g.lineWidth = 1;
    g.beginPath();
    g.arc(q[0], q[1], 3 + pulse * (i === 0 ? 16 : 10), 0, TAU);
    g.stroke();
    g.globalAlpha = 1;
    g.fillStyle = i === 0 ? "#FFFFFF" : "#22D3EE";
    g.beginPath();
    g.arc(q[0], q[1], i === 0 ? 3.6 : 2.6, 0, TAU);
    g.fill();
  });
  g.globalAlpha = 1;
}

const dash = {
  fill: "none",
  stroke: "#4D78FF",
  strokeWidth: 6,
  strokeLinecap: "round" as const,
  strokeDasharray: "0 11",
  className: "march",
};

function StepIcon({ step }: { step: number }) {
  switch (step) {
    case 0:
      return (
        <g className="swap">
          <path {...dash} d="M110 120 h180 a20 20 0 0 1 20 20 v100 a20 20 0 0 1 -20 20 h-110 l-50 40 v-40 h-20 a20 20 0 0 1 -20 -20 v-100 a20 20 0 0 1 20 -20 z" />
          <circle cx="160" cy="190" r="9" fill="#22D3EE" />
          <circle cx="200" cy="190" r="9" fill="#4D78FF" />
          <circle cx="240" cy="190" r="9" fill="#4D78FF" />
        </g>
      );
    case 1:
      return (
        <g className="swap">
          <path {...dash} d="M130 90 h110 l40 40 v170 a12 12 0 0 1 -12 12 h-138 a12 12 0 0 1 -12 -12 v-198 a12 12 0 0 1 12 -12 z M240 90 v40 h40" />
          <path {...dash} d="M150 160 h100 M150 190 h100 M150 220 h56" />
          <path fill="none" stroke="#22D3EE" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" d="M170 262 l20 20 l42 -42" />
        </g>
      );
    case 2:
      return (
        <g className="swap">
          <path {...dash} d="M104 104 h192 a14 14 0 0 1 14 14 v164 a14 14 0 0 1 -14 14 h-192 a14 14 0 0 1 -14 -14 v-164 a14 14 0 0 1 14 -14 z M90 146 h220" />
          <path {...dash} d="M112 170 h80 v104 h-80 z M214 178 h74 M214 206 h74 M214 234 h44" />
          <circle cx="112" cy="125" r="6" fill="#22D3EE" />
          <circle cx="132" cy="125" r="6" fill="#4D78FF" />
        </g>
      );
    case 3:
      return (
        <g className="swap">
          <path {...dash} d="M150 136 l-64 64 l64 64 M250 136 l64 64 l-64 64" />
          <path {...dash} stroke="#22D3EE" strokeWidth={8} strokeDasharray="0 12" d="M224 104 l-48 192" />
        </g>
      );
    default:
      return (
        <g className="swap">
          <path {...dash} d="M200 76 c52 40 62 112 40 176 h-80 c-22 -64 -12 -136 40 -176 z M162 232 l-34 44 h42 M238 232 l34 44 h-42" />
          <circle cx="200" cy="168" r="20" fill="none" stroke="#22D3EE" strokeWidth="6" />
          <path {...dash} stroke="#22D3EE" d="M184 272 l16 44 l16 -44" />
        </g>
      );
  }
}

/** Spinning dotted globe with a 3D icon card for the current step. */
export function ProcessArt({ step, onInteract }: { step: number; onInteract: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  // Mutable animation state (kept out of React state to avoid re-renders).
  const sim = useRef({
    ang: 0,
    vel: 0.0025,
    T: 0,
    ptr: { x: 0, y: 0, on: false },
    drag: null as number | null,
    ic: { rx: 0, ry: 0, vx: 0, vy: 0, s: 1, vs: 0 },
  });

  const redraw = () => {
    const c = canvasRef.current;
    const s = sim.current;
    if (c) drawGlobe(c, buildGeo(), s.ang, s.ptr.y, s.T);
  };

  useEffect(() => {
    const geo = buildGeo();
    const c = canvasRef.current;
    if (!c) return;

    if (reduced) {
      redraw();
      const ro = new ResizeObserver(redraw);
      ro.observe(c);
      return () => ro.disconnect();
    }

    let raf = 0;
    let visible = true;
    const s = sim.current;

    const tickIcon = () => {
      const el = iconRef.current;
      const ic = s.ic;
      if (!el) return;
      const ty = s.ptr.on ? s.ptr.x * 26 : 0;
      const tx = s.ptr.on ? -s.ptr.y * 26 : 0;
      ic.vy += (ty - ic.ry) * 0.08;
      ic.vy *= 0.84;
      ic.ry += ic.vy;
      ic.vx += (tx - ic.rx) * 0.08;
      ic.vx *= 0.84;
      ic.rx += ic.vx;
      ic.vs += (1 - ic.s) * 0.14;
      ic.vs *= 0.8;
      ic.s += ic.vs;
      el.style.transform = `translateZ(60px) rotateX(${ic.rx.toFixed(2)}deg) rotateY(${ic.ry.toFixed(2)}deg) scale(${ic.s.toFixed(3)})`;
    };

    const frame = () => {
      s.ang += s.vel;
      s.vel += (0.0025 - s.vel) * 0.015;
      s.T += 1 / 60;
      drawGlobe(c, geo, s.ang, s.ptr.y, s.T);
      tickIcon();
      raf = requestAnimationFrame(frame);
    };

    // Only animate while the globe is on screen.
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !visible) {
        visible = true;
        raf = requestAnimationFrame(frame);
      } else if (!entry.isIntersecting && visible) {
        visible = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(c);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [reduced]);

  const s = sim.current;

  return (
    <div
      title="Drag to spin · click to jiggle"
      className="relative aspect-square w-full max-w-[480px] cursor-grab touch-pan-y select-none [perspective:900px]"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        s.ptr.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
        s.ptr.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
        s.ptr.on = true;
        if (s.drag !== null) {
          s.vel = Math.max(-0.08, Math.min(0.08, (e.clientX - s.drag) * 0.0012));
          s.drag = e.clientX;
        }
        if (reduced) redraw();
      }}
      onPointerLeave={() => {
        s.ptr.on = false;
        s.drag = null;
      }}
      onPointerDown={(e) => {
        s.drag = e.clientX;
        onInteract();
        s.ic.vs += 0.1;
        s.ic.vy += (Math.random() > 0.5 ? 1 : -1) * 9;
        s.ic.vx += 7;
      }}
      onPointerUp={() => {
        s.drag = null;
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(31,79,224,0.32) 0%, rgba(31,79,224,0.08) 45%, transparent 70%)",
        }}
      />
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full" />
      <div
        ref={iconRef}
        role="img"
        aria-label="Illustration for the current step"
        className="absolute right-0 bottom-[4%] size-[34%] will-change-transform [transform-style:preserve-3d] [transform:translateZ(60px)]"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-[24%] border border-[rgba(143,169,255,0.30)] backdrop-blur-[8px]"
          style={{
            background: "linear-gradient(145deg, rgba(31,79,224,0.30), rgba(10,15,36,0.88))",
            boxShadow: "0 24px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.10)",
          }}
        />
        <svg
          viewBox="40 40 320 320"
          aria-hidden="true"
          overflow="visible"
          className="relative box-border size-full p-[14%] drop-shadow-[0_0_14px_rgba(77,120,255,0.55)]"
        >
          <StepIcon key={step} step={step} />
        </svg>
      </div>
    </div>
  );
}
