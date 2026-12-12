import type { Metadata } from "next";
import { DEFAULT_LOCALE, LOCALES, OG_LOCALE, localizePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { SITE } from "./site";

/** hreflang map for a locale-independent path ("/", "/about"). */
export function languageAlternates(path: string) {
  return {
    ...Object.fromEntries(LOCALES.map((l) => [l, localizePath(l, path)])),
    "x-default": localizePath(DEFAULT_LOCALE, path),
  };
}

export function pageMetadata(locale: Locale, t: Dictionary, path: string, title: string, description: string, absoluteTitle = false): Metadata {
  const url = localizePath(locale, path);
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE.name}`;
  const image = { url: "/media/hero-poster.webp", width: 1600, height: 900, alt: t.meta.ogImageAlt };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      locale: OG_LOCALE[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      siteName: SITE.name,
      url,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image.url] },
  };
}
