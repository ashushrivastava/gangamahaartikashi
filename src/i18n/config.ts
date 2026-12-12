export const LOCALES = ["en", "hi", "ta", "bn"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE = "NEXT_LOCALE";

export const LOCALE_NAMES: Record<Locale, string> = {
  en: "English",
  hi: "हिन्दी",
  ta: "தமிழ்",
  bn: "বাংলা",
};

export const HTML_LANG: Record<Locale, string> = { en: "en-IN", hi: "hi-IN", ta: "ta-IN", bn: "bn-IN" };
export const OG_LOCALE: Record<Locale, string> = { en: "en_IN", hi: "hi_IN", ta: "ta_IN", bn: "bn_IN" };

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

/** Prefixes an internal path ("/", "/about", "/contact#enquiry") with the locale. */
export function localizePath(locale: Locale, path: string) {
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}
