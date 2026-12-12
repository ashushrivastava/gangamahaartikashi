"use client";

import Link from "next/link";
import { localizePath } from "@/i18n/config";
import { useI18n } from "@/i18n/I18nProvider";

export default function NotFound() {
  const { locale, t } = useI18n();
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center bg-ink px-4 pt-24 text-center">
      <p className="eyebrow">{t.notFound.eyebrow}</p>
      <h1 className="mt-4 font-serif text-4xl font-semibold text-champagne sm:text-5xl">{t.notFound.title}</h1>
      <p className="mt-3 text-sand">{t.notFound.text}</p>
      <Link href={localizePath(locale, "/")} className="btn-gold mt-8">
        {t.notFound.cta}
      </Link>
    </section>
  );
}
