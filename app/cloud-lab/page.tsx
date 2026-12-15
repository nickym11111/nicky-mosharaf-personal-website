import type { Metadata } from "next";
import CloudLab from "@/components/cloud-lab/CloudLab";
import { PALETTES, type TimeOfDay } from "@/components/cloud-lab/palette";

// Temporary comparison page for picking a cloud technique; remove once one is chosen.
export const metadata: Metadata = {
  title: "Cloud lab",
  robots: { index: false, follow: false },
};

export default async function CloudLabPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  // ?time=golden (or morning, afternoon, dusk) opens the lab at that time of day
  const time = (await searchParams).time;
  const initial = typeof time === "string" && time in PALETTES ? (time as TimeOfDay) : "morning";
  return <CloudLab initial={initial} />;
}
