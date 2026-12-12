import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/PageHero";
import { EnquiryForm } from "@/components/EnquiryForm";
import { ContactDetails } from "@/components/ContactDetails";
import { loadLocale, type LocaleParams } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale, t } = await loadLocale(params);
  return pageMetadata(locale, t, "/contact", t.meta.contactTitle, t.meta.contactDescription);
}

export default async function ContactPage({ params }: LocaleParams) {
  const { t } = await loadLocale(params);
  return (
    <>
      <PageHero eyebrow={t.contact.pageEyebrow} title={t.contact.pageTitle} intro={t.contact.pageIntro} />
      <section id="enquiry" aria-labelledby="enquiry-title" className="texture-bg scroll-mt-20 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.6fr_1fr] lg:px-8">
          <div>
            <h2 id="enquiry-title" className="font-serif text-3xl font-semibold text-ivory sm:text-4xl">
              {t.contact.formTitle}
            </h2>
            <p className="mt-2 mb-6 text-sand">{t.contact.requiredNote}</p>
            <Suspense
              fallback={
                <div className="card-frame grid h-[640px] place-items-center text-sand" role="status">
                  {t.form.loading}
                </div>
              }
            >
              <EnquiryForm />
            </Suspense>
          </div>
          <aside aria-labelledby="contact-title">
            <h2 id="contact-title" className="font-serif text-3xl font-semibold text-ivory sm:text-4xl">
              {t.contact.detailsTitle}
            </h2>
            <p className="mt-2 mb-6 text-sand">{t.contact.detailsIntro}</p>
            <ContactDetails t={t} />
          </aside>
        </div>
      </section>
    </>
  );
}
