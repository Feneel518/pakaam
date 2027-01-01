import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

const lastModified = new Date("2027-01-01T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteConfig.domain}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      images: [
        "share.jpg",
        "img/box3.webp",
        "img/box5.webp",
        "img/box10.webp",
        "img/goodies.webp",
      ].map((file) => `${siteConfig.domain}/site/${file}`),
    },
    { url: `${siteConfig.domain}/terms`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteConfig.domain}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
}
