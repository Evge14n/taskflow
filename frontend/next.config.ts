import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Disable strict mode to prevent double renders in development
  reactStrictMode: false,

  // Allow all dev origins
  allowedDevOrigins: ["localhost", "127.0.0.1"],
};

export default nextConfig;
