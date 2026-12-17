import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF where the browser supports it (about a third smaller than WebP), WebP otherwise
    formats: ["image/avif", "image/webp"],
    // YouTube thumbnails for the click-to-play videos on the case study pages
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
  },
  experimental: {
    // Put the (small, Tailwind) CSS straight into the page instead of a separate file the
    // browser has to fetch before it can show anything: a faster first view on slow connections.
    inlineCss: true,
  },
};

export default nextConfig;
