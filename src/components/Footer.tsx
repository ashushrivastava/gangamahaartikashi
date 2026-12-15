import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin, Phone } from "lucide-react";
import { localizePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { fmt, rich } from "@/i18n/format";
import { CREDITS, NAV_LINKS, SERVICE_CATEGORIES, SITE } from "@/lib/site";
import { InstagramIcon, LinkedInIcon, WhatsAppIcon } from "./BrandIcons";

const social = "grid h-11 w-11 place-items-center rounded-full border border-gold/40 text-gold transition-colors hover:border-champagne hover:text-champagne";
const creditLink = "text-gold underline decoration-gold/40 underline-offset-4 transition-colors hover:text-champagne hover:decoration-champagne";

export function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <footer className="relative overflow-hidden border-t border-gold/25 bg-navy">
      <Image
        src="/decorations/footer-ornament.webp"
        alt=""
        width={1536}
        height={1024}
        sizes="100vw"
        className="pointer-events-none absolute inset-x-0 top-0 h-40 w-full object-cover object-top opacity-30"
      />
      <Image
        src="/decorations/temple-skyline-gold.webp"
        alt=""
        width={2172}
        height={724}
        sizes="100vw"
        className="pointer-events-none absolute bottom-0 left-1/2 w-[1400px] max-w-none -translate-x-1/2 translate-y-1/4 opacity-[0.08]"
      />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pt-16 pb-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_1fr_1.2fr_1.3fr] lg:px-8">
        <div>
          <Link href={localizePath(locale, "/")} className="flex items-center gap-3" aria-label={t.common.homeLinkLabel}>
            <Image src={SITE.logoLarge} alt="" width={96} height={96} sizes="80px" className="h-20 w-20 shrink-0" />
            <span className="font-serif leading-tight font-semibold text-champagne" lang="en">
              <span className="block text-xl sm:text-2xl">{SITE.name}</span>
              <span lang="hi" className="brand-mark block font-serif text-sm font-medium text-gold">
                {SITE.nameHindi}
              </span>
            </span>
          </Link>
          <p className="mt-4 font-serif text-sm text-gold" lang="en">
            {SITE.guide}
          </p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-sand">{t.footer.tagline}</p>
          <div className="mt-5 flex gap-3">
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label={t.common.instagram} title={t.common.instagram} className={social}>
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={t.common.whatsapp} title={t.common.whatsapp} className={social}>
              <WhatsAppIcon className="h-5 w-5" />
            </a>
            <a href={SITE.phoneHref} aria-label={fmt(t.common.callNumber, { phone: SITE.phoneDisplay })} title={fmt(t.common.callNumber, { phone: SITE.phoneDisplay })} className={social}>
              <Phone className="h-5 w-5" aria-hidden="true" />
            </a>
            <a href={SITE.maps} target="_blank" rel="noopener noreferrer" aria-label={t.common.getDirections} title={t.common.getDirections} className={social}>
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <nav aria-label={t.nav.footerLabel}>
          <h2 className="font-serif text-lg font-semibold text-champagne">{t.footer.quickLinks}</h2>
          <ul className="mt-4 grid gap-1 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={localizePath(locale, l.href)} className="inline-block py-1.5 text-ivory/75 transition-colors hover:text-champagne">
                  {t.nav[l.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-serif text-lg font-semibold text-champagne">{t.footer.services}</h2>
          <ul className="mt-4 grid gap-1 text-sm">
            {SERVICE_CATEGORIES.map((s) => (
              <li key={s.slug}>
                <Link href={localizePath(locale, s.href)} className="inline-block py-1.5 text-ivory/75 transition-colors hover:text-champagne">
                  {t.nav[s.key]} · <span lang="hi">{s.hindi}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-serif text-lg font-semibold text-champagne">{t.footer.contact}</h2>
          <ul className="mt-4 grid gap-3 text-sm text-ivory/80">
            <li>
              <a href={SITE.phoneHref} className="inline-flex items-center gap-3 py-1 hover:text-champagne">
                <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 py-1 hover:text-champagne">
                <WhatsAppIcon className="h-4 w-4 text-gold" />
                {t.common.whatsapp} {SITE.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 py-1 hover:text-champagne">
                <InstagramIcon className="h-4 w-4 text-gold" />
                {t.common.instagram}
              </a>
            </li>
            <li>
              <a href={SITE.maps} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 py-1 hover:text-champagne">
                <MapPin className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                {t.common.getDirections}
              </a>
            </li>
          </ul>
          <Link href={localizePath(locale, "/contact#enquiry")} className="btn-gold mt-6">
            <CalendarDays className="h-4 w-4" aria-hidden="true" />
            {t.common.enquireNow}
          </Link>
        </div>
      </div>

      <div className="relative border-t border-gold/15">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-2 px-4 py-5 text-center text-xs text-sand/80 sm:px-6 md:flex-row md:justify-between md:text-left lg:px-8">
          <p>{fmt(t.footer.copyright, { year: new Date().getFullYear() })}</p>
          <p>
            {rich(t.footer.credit, {
              ashu: (
                <a href={CREDITS.ashuLinkedIn} target="_blank" rel="noopener noreferrer" className={creditLink} lang="en">
                  Ashu Srivastav
                </a>
              ),
              piyush: (
                <span className="inline-flex items-center gap-1.5">
                  <a href={CREDITS.piyushPhoneHref} className={creditLink} title={t.footer.callPiyush} lang="en">
                    Piyush
                  </a>
                  <a
                    href={CREDITS.piyushLinkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t.footer.piyushLinkedIn}
                    title={t.footer.piyushLinkedIn}
                    className="text-gold/80 transition-colors hover:text-champagne"
                  >
                    <LinkedInIcon className="h-3.5 w-3.5" />
                  </a>
                </span>
              ),
            })}
          </p>
        </div>
      </div>
    </footer>
  );
}
