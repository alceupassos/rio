import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.data.rio" },
      { protocol: "https", hostname: "**.cor.rio" },
      { protocol: "https", hostname: "openweathermap.org" },
    ],
  },
};

export default nextConfig;
