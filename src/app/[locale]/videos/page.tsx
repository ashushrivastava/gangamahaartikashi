import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { VideoGallery } from "@/components/VideoGallery";
import { CtaBand } from "@/components/CtaBand";
import { loadLocale, type LocaleParams } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale, t } = await loadLocale(params);
  return pageMetadata(locale, t, "/videos", "Video Gallery — Ganga Aarti & Ceremonies", "Watch Ganga Aarti and spiritual ceremony videos from Acharya Prashant Jha.");
}

export default async function VideosPage({ params }: LocaleParams) {
  const { locale, t } = await loadLocale(params);
  return (
    <>
      <PageHero eyebrow="Videos" title="Video Gallery" intro="Watch the light, sound and devotion of Ganga Aarti and sacred ceremonies." />
      <section aria-label="Videos" className="texture-bg py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <VideoGallery />
        </div>
      </section>
      <CtaBand locale={locale} t={t} />
    </>
  );
}
