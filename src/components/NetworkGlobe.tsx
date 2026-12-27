"use client";

import { useEffect, useRef } from "react";
import { LAND_POINTS } from "@/lib/globe-data";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

type Vec = [number, number, number];
export type GlobeCity = { name: string; lat: number; lon: number; base?: boolean };

const RAD = Math.PI / 180;
const TAU = Math.PI * 2;
const toVec = (la: number, lo: number): Vec => [Math.cos(la * RAD) * Math.cos(lo * RAD), Math.sin(la * RAD), Math.cos(la * RAD) * Math.sin(lo * RAD)];

/** Great-circle arc from a to b, lifted off the surface in the middle. */
function arc(a: Vec, b: Vec): Vec[] {
  const om = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])));
  const so = Math.sin(om) || 1;
  const pts: Vec[] = [];
  for (let k = 0; k <= 48; k++) {
    const t = k / 48;
    const A = Math.sin((1 - t) * om) / so;
    const B = Math.sin(t * om) / so;
    const h = 1 + Math.sin(Math.PI * t) * (0.03 + om * 0.06);
    pts.push([(a[0] * A + b[0] * B) * h, (a[1] * A + b[1] * B) * h, (a[2] * A + b[2] * B) * h]);
  }
  return pts;
}

/**
 * A dotted globe with every city joined to every other by an arc. Drag to spin
 * (it keeps turning with momentum, then settles into a slow spin); city names
 * sit beside their dots. Vertical drags still scroll the page on touch screens.
 */
export function NetworkGlobe({ cities, className }: { cities: GlobeCity[]; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const L = LAND_POINTS.split(",").map(Number);
    const land: Vec[] = [];
    for (let i = 0; i < L.length; i += 2) land.push(toVec(L[i], L[i + 1]));
    const pts = cities.map((p) => toVec(p.lat, p.lon));
    const arcs: Vec[][] = [];
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) arcs.push(arc(pts[i], pts[j]));
    const font = getComputedStyle(document.body).fontFamily;

    // Start with the base city facing the viewer, turned a little east so the arcs west show.
    const base = cities.find((p) => p.base) ?? cities[0];
    const s = { ang: Math.atan2(Math.cos(base.lat * RAD) * Math.cos(base.lon * RAD), Math.cos(base.lat * RAD) * Math.sin(base.lon * RAD)) - 0.5, tilt: 0.42, vel: 0.0022, T: 0 };
    let drag: { x: number; y: number; t: number } | null = null;

    const draw = () => {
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
      const R = Math.min(w, h) * 0.42;
      const cx = w / 2;
      const cy = h / 2;
      const ca = Math.cos(s.ang), sa = Math.sin(s.ang), ct = Math.cos(s.tilt), st = Math.sin(s.tilt);
      const P = (p: Vec): Vec => {
        const x = p[0] * ca - p[2] * sa;
        const z = p[0] * sa + p[2] * ca;
        const y2 = p[1] * ct - z * st;
        const z2 = p[1] * st + z * ct;
        // x flipped so east is to the right, as on a map.
        return [cx - x * R, cy - y2 * R, z2];
      };

      // Body and rim.
      const body = g.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
      body.addColorStop(0, "rgba(31,79,224,0.28)");
      body.addColorStop(1, "rgba(10,15,36,0.0)");
      g.fillStyle = body;
      g.beginPath();
      g.arc(cx, cy, R, 0, TAU);
      g.fill();
      g.strokeStyle = "rgba(143,169,255,0.25)";
      g.lineWidth = 1;
      g.stroke();

      // Land dots, back ones faint.
      for (const v of land) {
        const q = P(v);
        const front = q[2] > 0;
        g.globalAlpha = front ? 0.3 + q[2] * 0.6 : 0.07;
        g.fillStyle = "#5B82FF";
        g.fillRect(q[0] - 0.9, q[1] - 0.9, front ? 1.8 : 1.2, front ? 1.8 : 1.2);
      }

      // Arcs between every pair of cities, with a packet travelling along each.
      arcs.forEach((a, i) => {
        g.strokeStyle = "#4D78FF";
        g.lineWidth = 1.3;
        for (let k = 0; k < a.length - 1; k++) {
          const q1 = P(a[k]);
          const q2 = P(a[k + 1]);
          if (q1[2] < -0.1 && q2[2] < -0.1) continue;
          g.globalAlpha = 0.15 + Math.max(0, q1[2]) * 0.5;
          g.beginPath();
          g.moveTo(q1[0], q1[1]);
          g.lineTo(q2[0], q2[1]);
          g.stroke();
        }
        const u = (s.T * 0.22 + i * 0.137) % 1.4;
        if (u <= 1) {
          const q = P(a[Math.min(a.length - 1, Math.floor(u * (a.length - 1)))]);
          if (q[2] > -0.05) {
            g.globalAlpha = 1;
            g.fillStyle = "#22D3EE";
            g.shadowColor = "#22D3EE";
            g.shadowBlur = 10;
            g.beginPath();
            g.arc(q[0], q[1], 2.4, 0, TAU);
            g.fill();
            g.shadowBlur = 0;
          }
        }
      });

      // Cities: pulse, dot and name.
      g.font = `500 13px ${font}`;
      g.textBaseline = "middle";
      cities.forEach((p, i) => {
        const q = P(pts[i]);
        if (q[2] < 0.02) return;
        const fade = Math.min(1, q[2] * 4);
        const pulse = (s.T * 0.7 + i * 0.27) % 1;
        g.globalAlpha = (1 - pulse) * 0.6 * fade;
        g.strokeStyle = "#22D3EE";
        g.lineWidth = 1;
        g.beginPath();
        g.arc(q[0], q[1], 3 + pulse * (p.base ? 18 : 12), 0, TAU);
        g.stroke();
        g.globalAlpha = fade;
        g.fillStyle = p.base ? "#FFFFFF" : "#22D3EE";
        g.beginPath();
        g.arc(q[0], q[1], p.base ? 4 : 3, 0, TAU);
        g.fill();
        // Label in a small dark pill, to the right of the dot.
        const tw = g.measureText(p.name).width;
        g.globalAlpha = 0.85 * fade;
        g.fillStyle = "#0a0f24";
        g.beginPath();
        g.roundRect(q[0] + 9, q[1] - 11, tw + 16, 22, 11);
        g.fill();
        g.globalAlpha = fade;
        g.fillStyle = "#FFFFFF";
        g.fillText(p.name, q[0] + 17, q[1] + 0.5);
      });
      g.globalAlpha = 1;
    };

    // Drag to spin.
    const down = (e: PointerEvent) => {
      drag = { x: e.clientX, y: e.clientY, t: performance.now() };
      c.setPointerCapture(e.pointerId);
      c.style.cursor = "grabbing";
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      const k = 1 / (c.clientWidth * 0.42 || 1);
      s.ang += dx * k;
      s.tilt = Math.max(-0.2, Math.min(1.0, s.tilt + dy * k * 0.6));
      s.vel = (dx * k) / Math.max(1, (performance.now() - drag.t) / 16);
      drag = { x: e.clientX, y: e.clientY, t: performance.now() };
      if (reduced) draw();
    };
    const up = () => {
      drag = null;
      c.style.cursor = "";
    };
    c.addEventListener("pointerdown", down);
    c.addEventListener("pointermove", move);
    c.addEventListener("pointerup", up);
    c.addEventListener("pointercancel", up);

    let raf = 0;
    let on = false;
    const frame = () => {
      if (!drag) {
        s.ang += s.vel;
        s.vel += (0.0022 - s.vel) * 0.02; // momentum eases back to the idle spin
      }
      s.T += 1 / 60;
      draw();
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      if (reduced) return draw();
      if (e.isIntersecting && !on) {
        on = true;
        raf = requestAnimationFrame(frame);
      } else if (!e.isIntersecting && on) {
        on = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(c);
    const ro = new ResizeObserver(draw);
    ro.observe(c);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      c.removeEventListener("pointerdown", down);
      c.removeEventListener("pointermove", move);
      c.removeEventListener("pointerup", up);
      c.removeEventListener("pointercancel", up);
    };
  }, [cities, reduced]);

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label={`Globe showing ${cities.map((p) => p.name).join(", ")}, connected to each other`}
      className={["cursor-grab touch-pan-y select-none", className].filter(Boolean).join(" ")}
    />
  );
}
