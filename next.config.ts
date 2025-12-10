import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    // !! UYARI !!
    // Projenin build alırken TypeScript hatalarını yoksaymasını sağlar.
    ignoreBuildErrors: true,
  },
  eslint: {
    // Build sırasında ESLint hatalarını yoksayar.
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
