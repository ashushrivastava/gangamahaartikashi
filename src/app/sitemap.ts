import type { MetadataRoute } from "next";
import { LOCALES, localizePath } from "@/i18n/config";
import { languageAlternates } from "@/lib/seo";
import { NAV_LINKS, SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const abs = (p: string) => `${SITE.url}${p}`;
  const paths = [...NAV_LINKS.map((l) => l.href as string), "/services/karmakand", "/services/astrology"];
  return paths.flatMap((href) =>
    LOCALES.map((locale) => ({
      url: abs(localizePath(locale, href)),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: href === "/" ? 1 : 0.8,
      alternates: {
        languages: Object.fromEntries(Object.entries(languageAlternates(href)).map(([k, v]) => [k, abs(v)])),
      },
    })),
  );
}
