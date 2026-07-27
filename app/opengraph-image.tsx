import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name} — ${site.tagline}`;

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
          padding: "72px",
          background: "#17140f",
          color: "#f7f4ee",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            fontSize: 22,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "#b0863a",
            fontFamily: "monospace",
          }}
        >
          Airport Residential · Accra, Ghana
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1.02 }}>
            {site.name}
          </div>
          <div style={{ fontSize: 34, color: "#cfc7b6", marginTop: 20, maxWidth: 820 }}>
            {site.tagline}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 24,
            color: "#cfc7b6",
          }}
        >
          <div style={{ width: 48, height: 4, background: "#1e4d3b" }} />
          Boutique rooms &amp; suites · Pool · Kitchen · Spa
        </div>
      </div>
    ),
    { ...size }
  );
}
