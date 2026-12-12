import { notFound } from "next/navigation";
import { isLocale, type Locale } from "./config";
import en, { type Dictionary } from "./dictionaries/en";
import hi from "./dictionaries/hi";
import ta from "./dictionaries/ta";
import bn from "./dictionaries/bn";

export type { Dictionary };

const DICTIONARIES: Record<Locale, Dictionary> = { en, hi, ta, bn };

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}

export type LocaleParams = { params: Promise<{ locale: string }> };

/** Resolves the route's locale param (404 for unknown locales) and its dictionary. */
export async function loadLocale(params: LocaleParams["params"]) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return { locale, t: getDictionary(locale) };
}
