import { ImageResponse } from "next/og";

export const alt = "Photron Electrical Services — Solar & electrical Zimbabwe";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0c2744 0%, #1e3a5f 45%, #ea580c 100%)",
          padding: 72,
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginBottom: 24,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 12,
              background: "#fbbf24",
            }}
          />
          <span style={{ fontSize: 28, fontWeight: 700, color: "white" }}>
            Photron Electrical Services
          </span>
        </div>
        <div
          style={{
            fontSize: 52,
            fontWeight: 800,
            color: "white",
            lineHeight: 1.15,
            maxWidth: 900,
          }}
        >
          Solar installation & electrical services in Zimbabwe
        </div>
        <div style={{ fontSize: 26, color: "#fde68a", marginTop: 24 }}>
          Gweshe shops, Chiweshe · Reliable · Professional
        </div>
      </div>
    ),
    { ...size },
  );
}
