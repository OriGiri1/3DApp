import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // No cacheComponents/partialPrefetching: unused by this one-page app, and they hang page renders on Cloudflare Workers.
  serverExternalPackages: ["msedge-tts"], // its websocket client (isomorphic-ws → ws) breaks when bundled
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
