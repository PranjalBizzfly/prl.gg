import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Old URLs → spec URLs (permanent).
  async redirects() {
    return [
      { source: "/legal/privacy-policy", destination: "/legal/privacy", permanent: true },
      { source: "/legal/terms-of-service", destination: "/legal/terms", permanent: true },
      { source: "/legal/cookie-policy", destination: "/legal/cookies", permanent: true },
      { source: "/talk-to-sales", destination: "/contact/sales", permanent: true },
      { source: "/platform/support", destination: "/support", permanent: true },
    ];
  },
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
