import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.title,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#FEF2D6",
    theme_color: "#FEF2D6",
    lang: siteConfig.language,
    icons: [
      { src: "/site/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/site/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
