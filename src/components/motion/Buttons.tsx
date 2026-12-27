import type { ReactNode } from "react";

/** Label that rolls up on hover (use inside an element with class "hv-roll"). */
export function RollText({ children }: { children: string }) {
  return (
    <span className="roll">
      <span data-t={children}>{children}</span>
    </span>
  );
}

/** Arrow that slides out right and back in from the left on hover
 *  (use inside an element with class "hv-pass"). */
export function PassArrow({ className = "", children = "→" }: { className?: string; children?: ReactNode }) {
  return (
    <span aria-hidden="true" className={`arw ${className}`}>
      <span>{children}</span>
      <span>{children}</span>
    </span>
  );
}
