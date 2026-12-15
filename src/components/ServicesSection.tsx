import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { localizePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { SERVICE_CATEGORIES } from "@/lib/site";
import { MediaSlot } from "./ImageSoon";
import { SectionHeading } from "./SectionHeading";

export function ServicesSection({ locale, t, showViewAll = true }: { locale: Locale; t: Dictionary; showViewAll?: boolean }) {
  return (
    <section id="services" aria-labelledby="services-title" className="section-light relative overflow-hidden py-20 sm:py-24">
      <Image
        src="/decorations/temple-skyline-gold.webp"
        alt=""
        width={2172}
        height={724}
        sizes="100vw"
        className="pointer-events-none absolute top-0 left-1/2 w-[1600px] max-w-none -translate-x-1/2 opacity-[0.07]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="services-title" eyebrow={t.services.eyebrow} title={t.services.title} intro={t.services.intro} />

        <ul className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2">
          {SERVICE_CATEGORIES.map((c) => (
            <li key={c.slug} className="reveal card-frame group flex flex-col overflow-hidden transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-gold/70">
              <div className="relative aspect-[16/10] overflow-hidden">
                {c.slug === "astrology" ? (
                  // Astrology is typography-driven: no photographs or image placeholders.
                  <div className="on-navy absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_50%_40%,rgb(184_149_82/0.3),transparent_65%),linear-gradient(180deg,#1D3C61,#10243C)]">
                    <span lang="hi" className="gold-text font-serif text-6xl font-semibold transition-transform duration-500 group-hover:scale-105 sm:text-7xl">
                      {c.hindi}
                    </span>
                  </div>
                ) : (
                  <MediaSlot src={c.image} alt={c.title} sizes="(min-width: 768px) 50vw, 100vw" icon={c.icon} className="transition-transform duration-500 group-hover:scale-[1.03]" />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/35 via-transparent to-transparent" />
              </div>
              <div className="relative flex flex-1 flex-col px-6 pt-9 pb-7">
                <span className="absolute -top-7 left-6 grid h-14 w-14 place-items-center rounded-full border border-gold/60 bg-navy shadow-lg shadow-navy/40">
                  <Image src={c.icon} alt="" width={32} height={32} className="h-8 w-8 object-contain" />
                </span>
                <h3 className="font-serif text-2xl leading-snug font-semibold text-charcoal sm:text-3xl">
                  {t.nav[c.key]} <span lang="hi" className="text-gold-deep">· {c.hindi}</span>
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/75 sm:text-base">{c.description}</p>
                <Link href={localizePath(locale, c.href)} className="btn-gold mt-6 self-start">
                  {t.common.exploreService}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </li>
          ))}
        </ul>

        {showViewAll && (
          <p className="mt-12 text-center">
            <Link href={localizePath(locale, "/services")} className="btn-gold px-8">
              {t.common.viewAllServices}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}
