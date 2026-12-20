import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/images/gtd4w1cq/production/**",
      },
      {
        protocol: "https",
        hostname: "assets.teenage.engineering",
        pathname: "/_img/**",
      },
      {
        protocol: "https",
        hostname: "www.apple.com",
        pathname: "/v/apple-watch-series-12/**",
      },
    ],
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
