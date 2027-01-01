const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const siteConfig = {
  name: "Pakaam",
  shortName: "Pakaam",
  title:
    "Pakaam | Valsadi Kesar mangoes, straight from Valsad",
  description:
    "Hold a box of naturally ripened Valsadi Kesar mangoes for summer 2027 with a refundable ₹199. Every box comes with a letter, a postcard, an art card and a recipe card.",
  domain: configuredSiteUrl && configuredSiteUrl.length > 0
    ? configuredSiteUrl.replace(/\/+$/, "")
    : "https://www.pakaam.in",
  locale: "en_IN",
  language: "en-IN",
  region: "IN-GJ",
  city: "Valsad",
  state: "Gujarat",
  postalCode: "396001",
  country: "IN",
  phone: "+91 90990 64667",
  email: "feneelp@gmail.com",
  whatsappNumber: "919099064667",
  keywords: [
    "Valsadi Kesar mangoes",
    "Kesar mangoes Valsad",
    "buy mangoes in Valsad",
    "mango boxes Gujarat",
    "orchard direct mangoes",
    "naturally ripened mangoes",
    "premium mango gifting Gujarat",
    "Kesar mango delivery Gujarat",
    "Pakaam mangoes",
  ],
  socialImage: "/site/share.jpg",
} as const;

export const siteUrl = new URL(siteConfig.domain);
