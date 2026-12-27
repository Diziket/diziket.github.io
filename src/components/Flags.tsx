import type { ReactNode } from "react";

const usStripes = Array.from({ length: 13 }, (_, i) => (
  <rect key={i} y={(i * 3.0769).toFixed(2)} width="40" height="3.18" fill={i % 2 ? "#FFFFFF" : "#B22234"} />
));
const usStars = [3.0, 7.2, 11.4, 15.6, 19.8].flatMap((cy, row) =>
  (row % 2 ? [5.3, 9.9, 14.5, 19.1] : [3.0, 7.6, 12.2, 16.8]).map((cx) => (
    <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="0.9" fill="#FFFFFF" />
  )),
);

const flags: { label: string; svg: ReactNode }[] = [
  {
    label: "UAE",
    svg: (
      <>
        <rect width="40" height="40" fill="#FFFFFF" />
        <rect x="10" width="30" height="13.4" fill="#00843D" />
        <rect x="10" y="26.6" width="30" height="13.4" fill="#000000" />
        <rect width="10.5" height="40" fill="#EF3340" />
      </>
    ),
  },
  {
    label: "USA",
    svg: (
      <>
        {usStripes}
        <rect width="20" height="21.5" fill="#3C3B6E" />
        {usStars}
      </>
    ),
  },
  {
    label: "United Kingdom",
    svg: (
      <>
        <rect width="40" height="40" fill="#012169" />
        <path d="M0 0 L40 40 M40 0 L0 40" stroke="#FFFFFF" strokeWidth="8" />
        <path d="M0 0 L40 40 M40 0 L0 40" stroke="#C8102E" strokeWidth="2.6" />
        <path d="M20 0 V40 M0 20 H40" stroke="#FFFFFF" strokeWidth="11" />
        <path d="M20 0 V40 M0 20 H40" stroke="#C8102E" strokeWidth="6.5" />
      </>
    ),
  },
  {
    label: "India",
    svg: (
      <>
        <rect width="40" height="13.4" fill="#FF9933" />
        <rect y="13.3" width="40" height="13.4" fill="#FFFFFF" />
        <rect y="26.6" width="40" height="13.4" fill="#138808" />
        <circle cx="20" cy="20" r="4.6" fill="none" stroke="#000080" strokeWidth="1.1" />
        <circle cx="20" cy="20" r="1" fill="#000080" />
      </>
    ),
  },
  {
    label: "Canada",
    svg: (
      <>
        <rect width="40" height="40" fill="#FFFFFF" />
        <rect width="10.5" height="40" fill="#D80621" />
        <rect x="29.5" width="10.5" height="40" fill="#D80621" />
        <polygon
          points="20,9 22,14 25,12.5 24,18 27.5,16.5 26.5,20 29,20.5 24.5,24.5 25,27 20.8,26 20.8,31 19.2,31 19.2,26 15,27 15.5,24.5 11,20.5 13.5,20 12.5,16.5 16,18 15,12.5 18,14"
          fill="#D80621"
        />
      </>
    ),
  },
];

export function FlagStack() {
  return (
    <div className="flex items-center">
      {flags.map((f, i) => (
        <span
          key={f.label}
          role="img"
          aria-label={f.label}
          className="inline-flex size-[42px] flex-none overflow-hidden rounded-full border-2 border-white shadow-[0_4px_12px_rgba(10,13,26,0.12)]"
          style={{ marginLeft: i === 0 ? 0 : -12 }}
        >
          <svg viewBox="0 0 40 40" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="size-full">
            {f.svg}
          </svg>
        </span>
      ))}
    </div>
  );
}
