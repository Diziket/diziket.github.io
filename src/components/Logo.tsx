import { cn } from "@/lib/cn";

type MarkProps = {
  /** Unique id for the gradient; needed when the mark appears more than once. */
  gradientId?: string;
  /** Flat brand colour instead of the gradient (used in the footer). */
  flat?: boolean;
  /** Show the small diamond in the middle of the D. */
  diamond?: boolean;
  /** Pulse the dot on the curve. */
  pulse?: boolean;
  /** Single colour (e.g. "currentColor") for the whole mark; overrides flat/gradient. */
  mono?: string;
  className?: string;
  viewBox?: string;
};

export function LogoMark({
  gradientId = "diziket-grad",
  flat = false,
  diamond = true,
  pulse = false,
  mono,
  className,
  viewBox = "11 8 44 48",
}: MarkProps) {
  const solid = flat || Boolean(mono);
  const stroke = mono ?? (flat ? "#1F4FE0" : `url(#${gradientId})`);
  return (
    <svg viewBox={viewBox} fill="none" aria-hidden="true" className={className} overflow="visible">
      {!solid && (
        <defs>
          <linearGradient id={gradientId} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#1F4FE0" />
            <stop offset="1" stopColor="#0EA5C4" />
          </linearGradient>
        </defs>
      )}
      <path
        d="M16 12 V52 M16 12 H30 A20 20 0 0 1 44.14 46.14 M16 52 H28"
        stroke={stroke}
        strokeWidth="8"
        strokeLinecap="round"
      />
      <circle className={pulse ? "node" : undefined} cx="44.14" cy="46.14" r="5.5" fill={mono ?? "#0EA5C4"} />
      {diamond && !mono && (
        <rect x="27" y="29" width="6" height="6" transform="rotate(45 30 32)" fill="#0A0D1A" />
      )}
    </svg>
  );
}

export function Wordmark({
  size = 30,
  footer = false,
  mono = false,
}: {
  size?: number;
  footer?: boolean;
  /** One colour, inherited from the text (used in the blending nav). */
  mono?: boolean;
}) {
  return (
    <span
      className={cn(
        "font-display leading-none font-extrabold tracking-[-0.045em] whitespace-nowrap",
        !mono && "text-ink",
      )}
      style={{ fontSize: size }}
    >
      <LogoMark
        gradientId={footer ? "gFoot" : "gNav"}
        flat={footer}
        diamond={!footer}
        pulse={!footer}
        mono={mono ? "currentColor" : undefined}
        className="mr-[0.24em] inline-block h-[0.95em] w-[0.87em] align-[-0.12em]"
      />
      Diziket
    </span>
  );
}
