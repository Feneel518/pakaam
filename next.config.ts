import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The home page is a plain HTML page in public/site, so visitors download no React code.
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/site/index.html" }],
      afterFiles: [],
      fallback: [],
    };
  },
  async headers() {
    return [
      {
        source: "/site/:folder(img|motion)/:file*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
