import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #123162 0%, #071a33 100%)",
          borderRadius: 14,
        }}
      >
        <span
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: "#e8d495",
            fontFamily: "serif",
          }}
        >
          CA
        </span>
      </div>
    ),
    { ...size }
  );
}
