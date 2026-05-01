import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Vercel handles output automatically - no standalone needed */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  allowedDevOrigins: [
    "preview-chat-4c4a60a2-bdd1-4720-a5f6-b1976c2d628b.space-z.ai",
    "*.space-z.ai",
  ],
};

export default nextConfig;
