import { ImageResponse } from "next/og";
import { siteMetadata } from "@/data/site";

export const alt = `${siteMetadata.name} — ${siteMetadata.role}`;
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
          justifyContent: "space-between",
          backgroundColor: "#070b14",
          color: "#edf3ff",
          padding: "72px",
          fontFamily: "system-ui, sans-serif",
          border: "1px solid #273143",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 20,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#a6c8f9",
          }}
        >
          <span>{siteMetadata.role}</span>
          <span>{siteMetadata.graduationPeriod}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: 84,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            {siteMetadata.name}
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#a6c8f9",
              maxWidth: "900px",
              lineHeight: 1.35,
            }}
          >
            {siteMetadata.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #273143",
            paddingTop: "28px",
            fontSize: 22,
            color: "#a6c8f9",
          }}
        >
          <span>{siteMetadata.institution}</span>
          <span style={{ color: "#edf3ff" }}>github.com/KishanKikkeri</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
