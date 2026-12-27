"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { setLenis } from "./scroll";

/**
 * Page-wide motion, driven by data attributes in the markup:
 *
 *  - Smooth "glide" scrolling (Lenis).
 *  - data-reveal="focus|rise|fade|unveil|line|count": blocks ease in each
 *    time they enter the screen (scrolling down or up) and reset once fully
 *    off screen, so they replay. Blocks arriving together stagger 60ms apart.
 *    "unveil" images also drift slightly against the scroll (desktop).
 *    "count" numbers count up from 0.
 *  - data-slide on a section: on desktop it lags 30% as it leaves, so the
 *    next section slides over it.
 *  - Looping CSS animations pause in sections that are off screen.
 *
 * Performance: visibility comes from IntersectionObserver (no per-frame
 * measuring). The only scroll-linked work is the slide-over and one parallax
 * image, which use layout measured once (on resize) and write transforms only.
 *
 * Styles live in globals.css ("Motion system"). Nothing runs when the
 * visitor prefers reduced motion. Render once, at the end of the page.
 */

const SLIDE = 0.3;
const NUM = /^(\D*)(\d+)(\D*)$/; // one number with optional prefix/suffix, e.g. "120+"

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

function countUp(el: HTMLElement, final: string) {
  const m = final.match(NUM);
  if (!m) return;
  const target = Number(m[2]);
  const t0 = performance.now();
  const tick = (now: number) => {
    const k = easeOut(Math.min(1, (now - t0) / 1200));
    el.textContent = `${m[1]}${Math.round(target * k)}${m[3]}`;
    if (k < 1 && el.classList.contains("is-in")) requestAnimationFrame(tick);
    else el.textContent = final;
  };
  requestAnimationFrame(tick);
}
const zero = (el: HTMLElement, final: string) => {
  el.textContent = final.replace(/\d+/, "0");
};

// Layout position, ignoring transforms (what the slide math needs).
const docTop = (el: HTMLElement) => {
  let y = 0;
  for (let n: HTMLElement | null = el; n; n = n.offsetParent as HTMLElement | null) y += n.offsetTop;
  return y;
};

export function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    root.classList.add("motion-ready");
    if (reduced) {
      root.classList.remove("reveal-on");
      return;
    }
    root.classList.add("reveal-on");

    const desktop = window.matchMedia("(min-width: 768px)");
    const header = document.querySelector("header");

    // ---- Smooth scroll -------------------------------------------------
    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 0.48,
      smoothWheel: true,
      autoRaf: true,
      anchors: { offset: -((header?.offsetHeight ?? 0) + 8) },
    });
    setLenis(lenis);

    // ---- Reveals (IntersectionObserver) --------------------------------
    const finals = new Map<HTMLElement, string>();
    const revealEls = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];
    for (const el of revealEls) {
      if (el.dataset.reveal !== "count") continue;
      const final = el.textContent?.trim() ?? "";
      if (!NUM.test(final)) {
        // Not a single number (e.g. a placeholder or "24/7"): just rise.
        el.dataset.reveal = "rise";
        continue;
      }
      el.setAttribute("aria-label", final);
      finals.set(el, final);
      zero(el, final);
    }

    // In: the block's top is within the bottom 95% of the screen.
    const enter = new IntersectionObserver(
      (entries) => {
        let step = 0;
        for (const e of entries) {
          const el = e.target as HTMLElement;
          if (!e.isIntersecting || el.classList.contains("is-in")) continue;
          el.style.setProperty("--reveal-i", String(Math.min(step++, 4)));
          el.classList.add("is-in");
          const final = finals.get(el);
          if (final) countUp(el, final);
        }
      },
      { rootMargin: "0px 0px -5% 0px" },
    );
    // Out: fully off screen, so it replays next time.
    const exit = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const el = e.target as HTMLElement;
        if (e.isIntersecting || !el.classList.contains("is-in")) continue;
        el.classList.remove("is-in");
        const final = finals.get(el);
        if (final) zero(el, final);
      }
    });
    for (const el of revealEls) {
      enter.observe(el);
      exit.observe(el);
    }

    // ---- Pause looping animations off screen --------------------------
    const blocks = [...document.querySelectorAll<HTMLElement>("main > section, footer")];
    const pause = new IntersectionObserver((entries) => {
      for (const e of entries) e.target.toggleAttribute("data-offscreen", !e.isIntersecting);
    });
    blocks.forEach((b) => pause.observe(b));

    // ---- Scroll-linked: slide-over + image parallax --------------------
    // Layout is measured on resize only; scrolling just writes transforms.
    const slides = [...document.querySelectorAll<HTMLElement>("[data-slide]")].map((el) => ({
      el,
      start: 0,
      end: 0,
      dist: 0,
      active: false,
    }));
    const parallax = [...document.querySelectorAll<HTMLElement>('[data-reveal="unveil"]')].map(
      (el) => ({ el, top: 0, h: 0 }),
    );
    let vh = window.innerHeight;
    const measure = () => {
      vh = window.innerHeight;
      for (const s of slides) {
        s.el.style.transform = "";
        const top = docTop(s.el);
        const h = s.el.offsetHeight;
        // Starts when its bottom meets the screen bottom (tall) or its top meets the screen top (short).
        s.start = h >= vh ? top + h - vh : top;
        s.end = top + h;
        s.dist = SLIDE * Math.min(h, vh);
      }
      for (const p of parallax) {
        p.top = docTop(p.el);
        p.h = p.el.offsetHeight;
      }
    };
    const update = () => {
      const y = window.scrollY;
      const on = desktop.matches;
      for (const s of slides) {
        const p = on ? Math.min(1, Math.max(0, (y - s.start) / (s.end - s.start))) : 0;
        s.el.style.transform = p ? `translate3d(0, ${Math.round(p * s.dist)}px, 0)` : "";
        // Promote the layer only while it is actually moving.
        const active = p > 0 && p < 1;
        if (active !== s.active) {
          s.active = active;
          s.el.style.willChange = active ? "transform" : "";
        }
      }
      for (const p of parallax) {
        // How far the image's centre is from the screen's centre, -1 to 1 (desktop only).
        const k = on
          ? Math.max(-1, Math.min(1, (p.top - y + p.h / 2 - vh / 2) / (vh / 2 + p.h / 2)))
          : 0;
        p.el.style.translate = k ? `0 ${(k * -16).toFixed(1)}px` : "";
      }
    };
    const onResize = () => {
      measure();
      update();
    };

    lenis.on("scroll", update);
    onResize();
    const ro = new ResizeObserver(onResize);
    ro.observe(document.body);
    desktop.addEventListener("change", onResize);

    // Keyboard focus shows its block straight away.
    const onFocus = (e: FocusEvent) => {
      const t = e.target as HTMLElement | null;
      for (
        let r = t?.closest<HTMLElement>("[data-reveal]");
        r;
        r = r.parentElement?.closest<HTMLElement>("[data-reveal]")
      ) {
        r.classList.add("is-in");
      }
    };
    document.addEventListener("focusin", onFocus);

    return () => {
      enter.disconnect();
      exit.disconnect();
      pause.disconnect();
      ro.disconnect();
      desktop.removeEventListener("change", onResize);
      document.removeEventListener("focusin", onFocus);
      setLenis(null);
      lenis.destroy();
      for (const s of slides) {
        s.el.style.transform = "";
        s.el.style.willChange = "";
      }
      for (const el of revealEls) el.classList.remove("is-in");
      for (const [el, final] of finals) el.textContent = final;
      root.classList.remove("reveal-on");
    };
  }, []);

  return null;
}
