import { ImageResponse } from "next/og";

// The card shown when the site is shared on LinkedIn, iMessage, Slack and so on.
export const alt = "Nicky Mosharaf: software engineer in Boston, shown over a setting sun";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const NAME = "Nicky Mosharaf";

/** Fetch just the glyphs we need from Google Fonts as TTF (ImageResponse can't read woff2). */
async function loadFraunces(text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Fraunces:wght@500&text=${encodeURIComponent(text)}`,
    ).then((r) => r.text());
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    return await fetch(url).then((r) => r.arrayBuffer());
  } catch {
    return null; // fall back to the default font rather than failing the build
  }
}

export default async function OpengraphImage() {
  const fraunces = await loadFraunces(NAME);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "linear-gradient(180deg, #f6deb6 0%, #f1b97a 50%, #d96f4e 76%)",
        }}
      >
        {/* the sun, half set behind the horizon */}
        <div
          style={{
            position: "absolute",
            left: 760,
            top: 330,
            width: 300,
            height: 300,
            borderRadius: 150,
            background: "#f6b44e",
          }}
        />
        {/* dusk below the horizon */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 480,
            bottom: 0,
            background: "#2e2440",
            display: "flex",
            alignItems: "center",
            paddingLeft: 80,
            color: "#f7eedf",
            fontSize: 30,
          }}
        >
          Computer Science · Northeastern University
        </div>
        <div style={{ position: "absolute", left: 80, top: 110, display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontFamily: fraunces ? "Fraunces" : undefined,
              fontSize: 96,
              color: "#22140f",
              letterSpacing: -2,
            }}
          >
            {NAME}
          </div>
          <div style={{ fontSize: 36, color: "#22140f", marginTop: 12 }}>Software engineer · Boston, MA</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: fraunces ? [{ name: "Fraunces", data: fraunces, weight: 500, style: "normal" }] : undefined,
    },
  );
}
