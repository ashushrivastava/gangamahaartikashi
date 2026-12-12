import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/Hero";
import { FeatureStrip } from "@/components/FeatureStrip";
import { ServicesSection } from "@/components/ServicesSection";
import { AboutSection } from "@/components/AboutSection";
import { GalleryGrid } from "@/components/GalleryGrid";
import { CtaBand } from "@/components/CtaBand";
import { localizePath } from "@/i18n/config";
import { loadLocale, type LocaleParams } from "@/i18n/get-dictionary";
import { getGalleryImages } from "@/lib/gallery";

export default async function HomePage({ params }: LocaleParams) {
  const { locale, t } = await loadLocale(params);
  const gallery = getGalleryImages();

  return (
    <>
      <Hero locale={locale} t={t} />
      <FeatureStrip t={t} />
      <ServicesSection locale={locale} t={t} />
      <AboutSection locale={locale} t={t} />

      <section aria-labelledby="gallery-title" className="texture-bg py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="reveal flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow eyebrow-left">{t.gallery.eyebrow}</p>
              <h2 id="gallery-title" className="mt-4 font-serif text-3xl font-semibold sm:text-4xl lg:text-5xl">
                {t.gallery.title}
              </h2>
              <p className="mt-3 text-sand">{t.gallery.intro}</p>
            </div>
            {gallery.length > 0 && (
              <Link href={localizePath(locale, "/gallery")} className="btn-gold self-start sm:self-auto">
                {t.gallery.viewAll}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
          <div className="mt-10">
            <GalleryGrid images={gallery} t={t} variant="strip" />
          </div>
        </div>
      </section>

      <CtaBand locale={locale} t={t} />
    </>
  );
}
