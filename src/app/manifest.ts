import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: "Prashant Jha",
    start_url: "/",
    display: "browser",
    background_color: "#0b0806",
    theme_color: "#0b0806",
    icons: [
      { src: "/icon.png", sizes: "192x192", type: "image/png" },
      { src: "/media/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
