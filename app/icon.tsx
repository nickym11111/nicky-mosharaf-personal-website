import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

const PLAYFAIR_ITALIC_SEMIBOLD_URL =
  "https://fonts.gstatic.com/s/playfairdisplay/v40/nuFRD-vYSZviVYUb_rj3ij__anPXDTnCjmHKM4nYO7KN_naUXtHA_w.woff";

export default async function Icon() {
  const fontData = await fetch(PLAYFAIR_ITALIC_SEMIBOLD_URL).then((res) =>
    res.arrayBuffer()
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#ffffff",
          color: "#1d4437",
          fontFamily: "Playfair Display",
          fontStyle: "italic",
          fontWeight: 600,
          fontSize: 20,
          letterSpacing: "-0.5px",
        }}
      >
        NM
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Playfair Display",
          data: fontData,
          style: "italic",
          weight: 600,
        },
      ],
    }
  );
}
