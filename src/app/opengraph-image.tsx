import { ImageResponse } from "next/og";

export const alt = "ReciclaRecife — Descarte Inteligente";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #E8F5E9 0%, #ffffff 50%, #E8F5E9 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 160,
            height: 160,
            borderRadius: 48,
            background: "linear-gradient(135deg, #2ECC71 0%, #6FCF97 100%)",
            boxShadow: "0 20px 40px rgba(46, 204, 113, 0.35)",
            marginBottom: 48,
          }}
        >
          <svg width="92" height="92" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.2}>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
        </div>

        <div style={{ display: "flex", fontSize: 84, fontWeight: 700, color: "#1a1a1a" }}>
          Recicla
          <span style={{ color: "#2ECC71" }}>Recife</span>
        </div>

        <div style={{ display: "flex", marginTop: 16, fontSize: 38, color: "#4F4F4F" }}>
          Descarte Inteligente em Recife
        </div>
      </div>
    ),
    { ...size }
  );
}
