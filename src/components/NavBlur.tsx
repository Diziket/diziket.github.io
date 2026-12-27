"use client";

import { useEffect, useRef } from "react";

/** Progressive blur under the nav, shown once the page has scrolled. */
export function NavBlur() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => el.classList.toggle("is-on", window.scrollY > 0);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return <div ref={ref} aria-hidden="true" className="nav-blur" />;
}
