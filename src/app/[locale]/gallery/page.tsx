import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { GalleryGrid } from "@/components/GalleryGrid";
import { CtaBand } from "@/components/CtaBand";
import { loadLocale, type LocaleParams } from "@/i18n/get-dictionary";
import { getGalleryImages } from "@/lib/gallery";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale, t } = await loadLocale(params);
  return pageMetadata(locale, t, "/gallery", t.meta.galleryTitle, t.meta.galleryDescription);
}

export default async function GalleryPage({ params }: LocaleParams) {
  const { locale, t } = await loadLocale(params);
  const images = getGalleryImages();
  return (
    <>
      <PageHero eyebrow={t.gallery.eyebrow} title={t.gallery.title} intro={t.gallery.intro} />
      <section aria-label={t.gallery.sectionLabel} className="texture-bg py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryGrid images={images} t={t} />
        </div>
      </section>
      <CtaBand locale={locale} t={t} />
    </>
  );
}
