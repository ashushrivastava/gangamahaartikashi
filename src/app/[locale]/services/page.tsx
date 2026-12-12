import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ServicesSection } from "@/components/ServicesSection";
import { CtaBand } from "@/components/CtaBand";
import { loadLocale, type LocaleParams } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale, t } = await loadLocale(params);
  return pageMetadata(locale, t, "/services", t.meta.servicesTitle, t.meta.servicesDescription);
}

export default async function ServicesPage({ params }: LocaleParams) {
  const { locale, t } = await loadLocale(params);
  return (
    <>
      <PageHero {...t.pages.services} />
      <ServicesSection locale={locale} t={t} showViewAll={false} />
      <CtaBand locale={locale} t={t} />
    </>
  );
}
