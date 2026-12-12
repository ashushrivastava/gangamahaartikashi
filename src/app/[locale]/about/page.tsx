import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { AboutSection } from "@/components/AboutSection";
import { FeatureStrip } from "@/components/FeatureStrip";
import { CtaBand } from "@/components/CtaBand";
import { loadLocale, type LocaleParams } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale, t } = await loadLocale(params);
  return pageMetadata(locale, t, "/about", t.meta.aboutTitle, t.meta.aboutDescription);
}

export default async function AboutPage({ params }: LocaleParams) {
  const { locale, t } = await loadLocale(params);
  return (
    <>
      <PageHero {...t.pages.about} />
      <FeatureStrip t={t} />
      <AboutSection locale={locale} t={t} showCta={false} />
      <CtaBand locale={locale} t={t} />
    </>
  );
}
