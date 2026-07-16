import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "linear-gradient(160deg, #071a33 0%, #0b2545 55%, #123162 100%)",
          color: "#f2f5fb",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 999,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(232,212,149,0.5)",
              fontSize: 24,
              fontWeight: 700,
              color: "#e8d495",
            }}
          >
            CA
          </div>
          <div
            style={{
              fontSize: 22,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#e8d495",
              display: "flex",
            }}
          >
            {site.cargo} de {site.cidade}/{site.uf}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 72, fontWeight: 700, display: "flex" }}>{site.nome}</div>
          <div style={{ fontSize: 28, color: "#c7d3e8", maxWidth: 900, display: "flex" }}>
            {site.slogan}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 20,
            color: "#8ea1c4",
          }}
        >
          {site.domain.replace("https://", "")}
        </div>
      </div>
    ),
    { ...size }
  );
}
