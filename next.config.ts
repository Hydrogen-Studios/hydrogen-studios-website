import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      ...["/artist", "/artist/index.html"].map((source) => ({
        source,
        has: [{ type: "host" as const, value: "(?:www\\.)?hydrogenstudios\\.us" }],
        destination: "https://artist.hydrogenstudios.us/",
        permanent: true,
      })),
      {
        source: "/:path*",
        has: [{ type: "host" as const, value: "www\\.hydrogenstudios\\.us" }],
        destination: "https://hydrogenstudios.us/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [{
      source: "/speedbreak-concepts/:path*",
      headers: [{ key: "X-Robots-Tag", value: "noindex" }],
    }];
  },
  async rewrites() {
    const artistHost = [{ type: "host" as const, value: "artist\\.hydrogenstudios\\.us" }];

    return {
      beforeFiles: [
        { source: "/", has: artistHost, destination: "/artist/index.html" },
        { source: "/favicon.ico", has: artistHost, destination: "/artist/favicon.ico" },
        { source: "/artist", destination: "/artist/index.html" },
        { source: "/octane/docs", destination: "/octane-docs/generated/index.html" },
        { source: "/octane/docs/:slug", destination: "/octane-docs/generated/:slug.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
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
