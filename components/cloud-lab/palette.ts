// Colours for the cloud lab, one set per time of day. All three cloud techniques read from
// the same palette so they can be compared fairly. `sky` values match the home page's sky stops.
export type TimeOfDay = "morning" | "afternoon" | "golden" | "dusk";

export type Palette = {
  label: string;
  sky: string;
  /** Lit side of the clouds. */
  light: string;
  /** Underside / shadowed side of the clouds. */
  shade: string;
  /** Bright centre of the sun. */
  sunCore: string;
  /** Glow around the sun, also used to rim-light nearby clouds. */
  sunGlow: string;
  /** Where the sun sits, as fractions of the panel (0,0 = top left). */
  sun: { x: number; y: number };
};

export const PALETTES: Record<TimeOfDay, Palette> = {
  morning: {
    label: "Morning",
    sky: "#eef3f7",
    light: "#ffffff",
    shade: "#c9d4de",
    sunCore: "#fffaf0",
    sunGlow: "#f6d77a",
    sun: { x: 0.8, y: 0.2 },
  },
  afternoon: {
    label: "Afternoon",
    sky: "#f6deb6",
    light: "#fff8ec",
    shade: "#d9b48a",
    sunCore: "#fff6dc",
    sunGlow: "#f5c85c",
    sun: { x: 0.72, y: 0.35 },
  },
  golden: {
    label: "Golden hour",
    sky: "#d96f4e",
    light: "#ffd3a6",
    shade: "#a9524a",
    sunCore: "#fff0c2",
    sunGlow: "#f6b44e",
    sun: { x: 0.6, y: 0.68 },
  },
  dusk: {
    label: "Dusk",
    sky: "#2e2440",
    light: "#9a7ca8",
    shade: "#3a2d4e",
    sunCore: "#f6a25a",
    sunGlow: "#d96f4e",
    sun: { x: 0.5, y: 0.98 },
  },
};

export const hexToRgb = (hex: string): [number, number, number] => {
  const n = parseInt(hex.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};
