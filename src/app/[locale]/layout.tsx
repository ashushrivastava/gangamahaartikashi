import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import {
  Cormorant_Garamond,
  Inter,
  Noto_Sans_Bengali,
  Noto_Sans_Devanagari,
  Noto_Sans_Tamil,
  Noto_Serif_Bengali,
  Noto_Serif_Devanagari,
  Noto_Serif_Tamil,
} from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingDock } from "@/components/FloatingDock";
import { Preloader } from "@/components/Preloader";
import { HTML_LANG, LOCALES, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { I18nProvider } from "@/i18n/I18nProvider";
import { pageMetadata } from "@/lib/seo";
import { BRAND_COLORS, SERVICE_CATEGORIES, SITE } from "@/lib/site";
import "../globals.css";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-cormorant", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
// Indic faces are only downloaded when their script appears on the page (unicode-range), so they are not preloaded.
const serifDeva = Noto_Serif_Devanagari({ subsets: ["devanagari"], variable: "--font-serif-deva", display: "swap", preload: false });
const serifTamil = Noto_Serif_Tamil({ subsets: ["tamil"], variable: "--font-serif-tamil", display: "swap", preload: false });
const serifBeng = Noto_Serif_Bengali({ subsets: ["bengali"], variable: "--font-serif-beng", display: "swap", preload: false });
const sansDeva = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-sans-deva", display: "swap", preload: false });
const sansTamil = Noto_Sans_Tamil({ subsets: ["tamil"], variable: "--font-sans-tamil", display: "swap", preload: false });
const sansBeng = Noto_Sans_Bengali({ subsets: ["bengali"], variable: "--font-sans-beng", display: "swap", preload: false });

const fontVars = [cormorant, inter, serifDeva, serifTamil, serifBeng, sansDeva, sansTamil, sansBeng].map((f) => f.variable).join(" ");

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return {
    ...pageMetadata(locale, t, "/", t.meta.homeTitle, t.meta.homeDescription, true),
    metadataBase: new URL(SITE.url),
    title: { default: t.meta.homeTitle, template: `%s | ${SITE.name}` },
    applicationName: SITE.name,
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = { themeColor: BRAND_COLORS.navy, width: "device-width", initialScale: 1 };

// Skips the preloader on repeat full-page loads within the same browser session.
const preloaderSkip = `try{if(sessionStorage.getItem('bae-loaded'))document.documentElement.dataset.loaded='1'}catch(e){}`;

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  // One @graph so the Organization, the website and the person are linked rather than repeated.
  const base = `${SITE.url}/${locale}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": `${SITE.url}/#business`,
        name: SITE.name,
        alternateName: SITE.nameHindi,
        description: t.meta.homeDescription,
        inLanguage: HTML_LANG[locale],
        url: base,
        logo: `${SITE.url}${SITE.logoLarge}`,
        image: `${SITE.url}/media/hero-poster.webp`,
        telephone: SITE.phoneE164,
        address: { "@type": "PostalAddress", addressLocality: SITE.locality, addressRegion: SITE.region, addressCountry: "IN" },
        areaServed: { "@type": "City", name: SITE.locality },
        founder: { "@id": `${SITE.url}/#acharya` },
        sameAs: [SITE.instagram],
        hasMap: SITE.maps,
        makesOffer: SERVICE_CATEGORIES.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, description: s.description, areaServed: SITE.locality },
        })),
      },
      {
        "@type": "Person",
        "@id": `${SITE.url}/#acharya`,
        name: SITE.guide,
        alternateName: SITE.guideHindi,
        jobTitle: "Acharya",
        worksFor: { "@id": `${SITE.url}/#business` },
        url: `${base}/about`,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        name: SITE.name,
        url: base,
        inLanguage: HTML_LANG[locale],
        publisher: { "@id": `${SITE.url}/#business` },
      },
    ],
  };

  return (
    <html lang={HTML_LANG[locale]} className={fontVars} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preloaderSkip }} />
        <noscript>
          <style>{`.preloader{display:none}`}</style>
        </noscript>
      </head>
      <body>
        <I18nProvider locale={locale} t={t}>
          <Preloader />
          <a
            href="#main"
            className="sr-only z-[60] rounded bg-champagne px-4 py-2 font-semibold text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          >
            {t.common.skipToContent}
          </a>
          <Navbar />
          <main id="main">{children}</main>
          <Footer locale={locale} t={t} />
          <FloatingDock />
        </I18nProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
