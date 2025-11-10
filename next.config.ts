import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "www.eatingwell.com",
      },
      {
        protocol: "https",
        hostname: "unsplash.com",
      },
    ],
  },
  turbopack: {
    resolveAlias: {
      "@": path.resolve(__dirname, "app"),
    },
  },
};

export default nextConfig;
