import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { localizePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { rich } from "@/i18n/format";
import { SITE } from "@/lib/site";

type Props = { locale: Locale; t: Dictionary; showCta?: boolean };

export function AboutSection({ locale, t, showCta = true }: Props) {
  return (
    <section id="about" aria-labelledby="about-title" className="section-light relative overflow-hidden py-20 sm:py-28">
      <Image
        src="/decorations/ornament-corner-gold.webp"
        alt=""
        width={1254}
        height={1254}
        sizes="160px"
        className="pointer-events-none absolute top-4 left-4 w-24 opacity-30 sm:w-36"
      />
      <Image
        src="/decorations/about-temple-lineart.webp"
        alt=""
        width={1024}
        height={1536}
        sizes="320px"
        className="pointer-events-none absolute right-0 bottom-0 hidden w-72 opacity-[0.12] lg:block xl:w-80"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8">
        {/* Solo portrait of the acharya in a slim gold frame — never a group photograph. */}
        <div className="reveal relative mx-auto w-full max-w-sm">
          <div className="relative overflow-hidden rounded-[1.75rem] border border-gold/45 bg-white/50 p-2 shadow-[0_24px_60px_-34px_rgb(16_36_60/0.65)]">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[1.4rem]">
              <Image
                src={SITE.acharyaPortrait}
                alt={`${SITE.guide}, who leads the ceremonies arranged by ${SITE.name}`}
                fill
                sizes="(min-width: 1024px) 24rem, (min-width: 640px) 24rem, 90vw"
                className="object-cover object-top"
              />
            </div>
          </div>
          <p className="mt-4 text-center font-serif text-lg font-semibold text-charcoal" lang="en">
            {SITE.guide}
            <span lang="hi" className="brand-mark mt-0.5 block font-serif text-sm font-medium text-gold-deep">
              {SITE.guideHindi}
            </span>
          </p>
        </div>

        <div className="reveal relative">
          <Image
            src="/decorations/trishul-gold.webp"
            alt=""
            width={1024}
            height={1536}
            sizes="96px"
            className="pointer-events-none absolute -top-6 right-0 hidden w-20 opacity-70 lg:block xl:w-24"
          />
          <p className="eyebrow eyebrow-left">{t.about.eyebrow}</p>
          <h2 id="about-title" className="mt-4 font-serif text-4xl leading-tight font-semibold text-charcoal sm:text-5xl">
            {rich(t.about.title, { name: <span className="gold-text">{t.about.name}</span> })}
          </h2>
          <div className="gold-rule mt-5 max-w-xs" />
          <p className="mt-6 text-base leading-relaxed text-charcoal/90 sm:text-lg">{t.about.p1}</p>
          <p className="mt-4 text-base leading-relaxed text-charcoal/75">{t.about.p2}</p>
          {showCta && (
            <Link href={localizePath(locale, "/about")} className="btn-gold mt-8">
              {t.about.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
