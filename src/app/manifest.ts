import type { MetadataRoute } from "next";
import { BRAND_COLORS, SITE } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: SITE.shortName,
    description:
      "Ganga Aarti booking, private and wedding Aarti, Kashi Darshan, Karmakand and Vedic astrology in Varanasi, guided by Acharya Prashant Jha.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: BRAND_COLORS.ivory,
    theme_color: BRAND_COLORS.navy,
    icons: [
      { src: "/media/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/media/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
