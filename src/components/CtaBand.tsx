import Image from "next/image";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { localizePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { SITE } from "@/lib/site";
import { WhatsAppIcon } from "./BrandIcons";

export function CtaBand({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden border-y border-gold/30 bg-night">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgb(201_162_76/0.16),transparent_60%)]" />
      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-12 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
        <Image src="/media/preloader-diya.webp" alt="" width={320} height={320} sizes="120px" className="h-24 w-24 shrink-0 md:h-28 md:w-28" />
        <div className="flex-1">
          <h2 id="cta-title" className="font-serif text-3xl font-semibold sm:text-4xl">
            <span className="gold-text">{t.cta.title}</span>
          </h2>
          <p className="mt-2 text-sand">{t.cta.text}</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row md:flex-col lg:flex-row">
          <Link href={localizePath(locale, "/contact#enquiry")} className="btn-gold whitespace-nowrap">
            <CalendarDays className="h-4 w-4" aria-hidden="true" />
            {t.common.enquireNow}
          </Link>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-ghost whitespace-nowrap">
            <WhatsAppIcon className="h-4 w-4" />
            {t.common.whatsapp}
          </a>
        </div>
      </div>
    </section>
  );
}
