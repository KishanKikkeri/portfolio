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
          backgroundColor: "#ffffff",
          color: "#111111",
          padding: "72px",
          fontFamily: "system-ui, sans-serif",
          border: "1px solid #e5e5e5",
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
            color: "#6b6b6b",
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
              color: "#6b6b6b",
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
            borderTop: "1px solid #e5e5e5",
            paddingTop: "28px",
            fontSize: 22,
            color: "#6b6b6b",
          }}
        >
          <span>{siteMetadata.institution}</span>
          <span style={{ color: "#111111" }}>github.com/KishanKikkeri</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
