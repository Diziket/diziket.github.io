import type Lenis from "lenis";

// The page's Lenis instance, set by <Motion />, so other components can
// scroll smoothly without owning it.
let instance: Lenis | null = null;

export function setLenis(l: Lenis | null) {
  instance = l;
}

/** Scroll the page to a y position, gliding when smooth scroll is on. */
export function scrollToY(y: number) {
  if (instance) instance.scrollTo(y);
  else window.scrollTo({ top: y, behavior: "smooth" });
}
