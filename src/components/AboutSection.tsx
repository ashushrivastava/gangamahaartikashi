import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { localizePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { rich } from "@/i18n/format";
import { ImageSoon } from "./ImageSoon";

type Props = { locale: Locale; t: Dictionary; showCta?: boolean };

export function AboutSection({ locale, t, showCta = true }: Props) {
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden bg-ink py-20 sm:py-28">
      <Image
        src="/decorations/ornament-corner-gold.webp"
        alt=""
        width={1254}
        height={1254}
        sizes="160px"
        className="pointer-events-none absolute top-4 left-4 w-24 opacity-50 sm:w-36"
      />
      <Image
        src="/decorations/about-temple-lineart.webp"
        alt=""
        width={1024}
        height={1536}
        sizes="320px"
        className="pointer-events-none absolute right-0 bottom-0 hidden w-72 opacity-35 lg:block xl:w-80"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:px-8">
        <div className="reveal relative mx-auto w-full max-w-2xl">
          <div className="relative aspect-[2/1]">
            <div className="absolute inset-0" style={{ clipPath: "ellipse(43% 37% at 50.5% 49%)" }}>
              {/* Replace with the client's photograph: <Image src="/images/about.webp" alt={t.about.imageAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" /> */}
              <ImageSoon className="h-full w-full" />
            </div>
            <Image
              src="/decorations/about-brush-frame.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="pointer-events-none object-contain"
            />
          </div>
        </div>

        <div className="reveal relative lg:pr-24 xl:pr-32">
          <Image
            src="/decorations/trishul-gold.webp"
            alt=""
            width={1024}
            height={1536}
            sizes="96px"
            className="pointer-events-none absolute -top-6 right-0 hidden w-20 opacity-80 lg:block xl:w-24"
          />
          <p className="eyebrow eyebrow-left">{t.about.eyebrow}</p>
          <h2 id="about-title" className="mt-4 font-serif text-4xl leading-tight font-semibold text-ivory sm:text-5xl">
            {rich(t.about.title, { name: <span className="gold-text">{t.about.name}</span> })}
          </h2>
          <p className="mt-6 text-base leading-relaxed text-ivory/85 sm:text-lg">{t.about.p1}</p>
          <p className="mt-4 text-base leading-relaxed text-sand">{t.about.p2}</p>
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
