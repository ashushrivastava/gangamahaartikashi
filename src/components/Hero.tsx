import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { localizePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { HeroVideo } from "./HeroVideo";

export function Hero({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink lg:items-center">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/media/hero-poster.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-scale-x-100 object-cover object-[28%_center] lg:object-[38%_center]"
        />
        <HeroVideo />
        {/* Readability overlays: bottom-up on mobile, left-to-right on desktop. */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/10 lg:bg-gradient-to-r lg:from-ink/95 lg:via-ink/60 lg:to-ink/5" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 pt-28 pb-16 sm:px-6 sm:pb-20 lg:px-8 lg:py-32">
        <div className="max-w-2xl">
          <p className="eyebrow eyebrow-left hero-in">{t.hero.eyebrow}</p>
          <h1 id="hero-title" className="hero-title hero-in-2 mt-5 font-serif text-[2.6rem] leading-[1.05] font-bold sm:text-6xl lg:text-7xl">
            <span className="gold-text">{t.hero.title}</span>
          </h1>
          <p className="hero-in-3 mt-6 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg">{t.hero.subtitle}</p>
          <div className="hero-in-3 mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link href={localizePath(locale, "/contact#enquiry")} className="btn-gold">
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              {t.hero.primaryCta}
            </Link>
            <Link href={localizePath(locale, "/services")} className="btn-ghost">
              {t.hero.secondaryCta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
