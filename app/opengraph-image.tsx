import { ImageResponse } from "next/og";

// The picture WhatsApp/Facebook show when someone shares a FreshCart link.
// Next.js renders this JSX to a 1200×630 PNG. Only inline styles + flexbox work
// here (no Tailwind classes), it's drawn by a mini renderer, not a browser.

export const alt = "FreshCart: Shop Smarter, Live Fresher";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const green = "#16a34a";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background:
          "linear-gradient(135deg, #16a34a 0%, #22c55e 55%, #4ade80 100%)",
        color: "white",
        fontFamily: "sans-serif",
        position: "relative",
      }}
    >
      {/* Soft light circles, like the page headers */}
      <div
        style={{
          position: "absolute",
          top: -140,
          right: -100,
          width: 520,
          height: 520,
          borderRadius: 9999,
          background: "rgba(255,255,255,0.12)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -180,
          left: 380,
          width: 420,
          height: 420,
          borderRadius: 9999,
          background: "rgba(255,255,255,0.08)",
        }}
      />

      {/* Logo: white badge with a cart */}
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div
          style={{
            width: 84,
            height: 84,
            borderRadius: 24,
            background: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke={green}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="8" cy="21" r="1" />
            <circle cx="19" cy="21" r="1" />
            <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
          </svg>
        </div>
        <div style={{ fontSize: 52, fontWeight: 800, letterSpacing: -1 }}>
          FreshCart
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            fontSize: 76,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: -2,
          }}
        >
          Shop Smarter,
        </div>
        <div
          style={{
            fontSize: 76,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: -2,
            opacity: 0.85,
          }}
        >
          Live Fresher.
        </div>
        <div style={{ display: "flex", gap: 16, marginTop: 36 }}>
          {["Top brands", "Great prices", "Fast delivery"].map((label) => (
            <div
              key={label}
              style={{
                display: "flex",
                padding: "12px 26px",
                borderRadius: 9999,
                background: "rgba(255,255,255,0.2)",
                border: "2px solid rgba(255,255,255,0.35)",
                fontSize: 28,
                fontWeight: 600,
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    </div>,
    size,
  );
}
