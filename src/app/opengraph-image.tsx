import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 72,
          background: "linear-gradient(145deg, #0a0c1c 0%, #12102a 45%, #0a1520 100%)",
          color: "#fafafa",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -80,
            top: -80,
            width: 420,
            height: 420,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(34,211,238,0.35) 0%, transparent 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: -60,
            bottom: -60,
            width: 360,
            height: 360,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(232,121,249,0.28) 0%, transparent 70%)",
          }}
        />
        <p
          style={{
            margin: 0,
            fontSize: 28,
            letterSpacing: "0.35em",
            textTransform: "uppercase",
            color: "#67e8f9",
            fontWeight: 700,
          }}
        >
          {site.name}
        </p>
        <h1
          style={{
            marginTop: 24,
            marginBottom: 0,
            fontSize: 64,
            lineHeight: 1.05,
            fontWeight: 800,
            maxWidth: 900,
          }}
        >
          Игровая экосистема без границ
        </h1>
        <p style={{ marginTop: 28, fontSize: 26, color: "#a1a1aa", maxWidth: 780 }}>
          {site.description.slice(0, 120)}…
        </p>
      </div>
    ),
    { ...size },
  );
}
