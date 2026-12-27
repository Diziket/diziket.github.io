"use client";

import { useEffect } from "react";

/**
 * Page-colour crossfade between tagged sections ([data-ground="#hex"]).
 * All tagged sections paint one shared colour, --ground. When the next tagged
 * section's top passes 35% of the viewport, the colour hands over to it and a
 * CSS transition does the fade. Sections whose own colour isn't the current one
 * get [data-ground-off], which fades their content back, so a dark section is
 * revealed as the page darkens around it. Styles are in globals.css.
 */
export function GroundFade() {
  useEffect(() => {
    const root = document.documentElement;
    const sections = [...document.querySelectorAll<HTMLElement>("[data-ground]")];
    if (!sections.length) return;
    let frame = 0;
    let current = "";

    const paint = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let i = 0;
      sections.forEach((el, k) => {
        if (el.getBoundingClientRect().top < line) i = k;
      });
      const ground = sections[i].dataset.ground ?? "";
      // Only touch the root at a handoff, never per frame.
      if (ground === current) return;
      current = ground;
      root.style.setProperty("--ground", ground);
      for (const el of sections) el.toggleAttribute("data-ground-off", el.dataset.ground !== ground);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    paint();
    root.setAttribute("data-grounded", "");
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      root.removeAttribute("data-grounded");
      root.style.removeProperty("--ground");
      for (const el of sections) el.removeAttribute("data-ground-off");
    };
  }, []);

  return null;
}
