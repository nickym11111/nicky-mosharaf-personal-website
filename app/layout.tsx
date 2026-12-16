import type { Metadata } from "next";
import { DM_Sans, Fraunces, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

// Typewriter-style labels on the work section's time cards
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["600"],
  preload: false, // only used further down the page, so it needn't compete with the first view
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400"], // the only weight used: much smaller files than the full variable font
  style: ["normal", "italic"],
});

const description =
  "Software engineer in Boston and Computer Science student at Northeastern University. Spend a day with me, from morning to golden hour.";

// The share image comes from app/opengraph-image.tsx; Next.js fills in its full URL
// (the Vercel production address on deploys, localhost in development).
export const metadata: Metadata = {
  title: {
    default: "Nicky Mosharaf",
    template: "%s · Nicky Mosharaf",
  },
  description,
  openGraph: {
    title: "Nicky Mosharaf",
    description,
    siteName: "Nicky Mosharaf",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nicky Mosharaf",
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${fraunces.variable} ${plexMono.variable} antialiased`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
