import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

// Favicon: a small sun setting over dusk, matching the home page.
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          borderRadius: 7,
          overflow: "hidden",
          background: "#f1b97a",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 7,
            top: 10,
            width: 18,
            height: 18,
            borderRadius: 9,
            background: "#d96f4e",
          }}
        />
        <div style={{ position: "absolute", left: 0, right: 0, top: 21, bottom: 0, background: "#2e2440" }} />
      </div>
    ),
    { ...size },
  );
}
