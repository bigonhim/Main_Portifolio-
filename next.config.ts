import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keeps the development badge off the "Skip the drawing" button. It never shows on the live site.
  devIndicators: { position: "bottom-right" },
};

export default nextConfig;
