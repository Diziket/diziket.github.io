import { ImageResponse } from "next/og";

// Share image for links to the site (Open Graph; X/Twitter falls back to it).
export const alt = "Diziket: we bring you more sales, customers, traffic and leads";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const mark = (
  <svg width="64" height="70" viewBox="11 8 44 48" fill="none">
    <defs>
      <linearGradient id="g" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#4D78FF" />
        <stop offset="1" stopColor="#22D3EE" />
      </linearGradient>
    </defs>
    <path
      d="M16 12 V52 M16 12 H30 A20 20 0 0 1 44.14 46.14 M16 52 H28"
      stroke="url(#g)"
      strokeWidth="8"
      strokeLinecap="round"
    />
    <circle cx="44.14" cy="46.14" r="5.5" fill="#22D3EE" />
  </svg>
);

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#0A0F24",
          backgroundImage: "radial-gradient(rgba(143,169,255,0.16) 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
          color: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 44, fontWeight: 800 }}>
          {mark}
          Diziket
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1, letterSpacing: "-0.04em" }}>
            We bring you more sales.
          </div>
          <div style={{ fontSize: 32, color: "#A3ABCF", maxWidth: 900, lineHeight: 1.4 }}>
            Custom software, AI systems and digital growth, from first idea to production.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
