import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteConfig.domain}/`,
      lastModified: new Date("2027-01-01T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 1,
      images: [
        `${siteConfig.domain}/site/share.jpg`,
        `${siteConfig.domain}/site/img/box10.webp`,
        `${siteConfig.domain}/site/img/box5.webp`,
        `${siteConfig.domain}/site/img/box3.webp`,
      ],
    },
  ];
}
