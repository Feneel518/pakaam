import type { NextConfig } from "next";

// pakaam.in/messages, /message and /society open WhatsApp (see src/app/messages/route.ts).
// Apps that fetch a link only to draw its preview get the home page, so the mango picture shows.
const PREVIEW_BOTS =
  ".*(WhatsApp|facebookexternalhit|Facebot|TelegramBot|Twitterbot|LinkedInBot|Slackbot|Discordbot).*";

const nextConfig: NextConfig = {
  // The pages are plain HTML in public/site, so visitors download no React code.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/site/index.html" },
        { source: "/terms", destination: "/site/terms.html" },
        { source: "/privacy", destination: "/site/privacy.html" },
        {
          source: "/:link(messages|message|society)",
          has: [{ type: "header", key: "user-agent", value: PREVIEW_BOTS }],
          destination: "/site/index.html",
        },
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
