import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  images: {
    qualities: [75, 90],
  },
  turbopack: {
    rules: {
      "*.css": {
        // Preserve .module.css extensions so Next.js can scope their classes.
        loaders: ["@tailwindcss/turbopack"],
      },
    },
  },
};

export default nextConfig;
