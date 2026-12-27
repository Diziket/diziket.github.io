import { ImageResponse } from "next/og";

// Home-screen icon for iPhone and iPad.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0A0D1A",
        }}
      >
        <svg width="104" height="114" viewBox="11 8 44 48" fill="none">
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
      </div>
    ),
    size,
  );
}
