import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The pages are plain HTML in public/site, so visitors download no React code.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/site/index.html" },
        { source: "/terms", destination: "/site/terms.html" },
        { source: "/privacy", destination: "/site/privacy.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async redirects() {
    return [
      { source: "/terms-and-conditions", destination: "/terms", permanent: true },
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
      { source: "/refund-policy", destination: "/terms#refunds", permanent: true },
      // One address for each page, so search engines do not see copies.
      { source: "/site/index.html", destination: "/", permanent: true },
      { source: "/site/:page(terms|privacy).html", destination: "/:page", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/site/:folder(img|motion|fonts)/:file*",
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
