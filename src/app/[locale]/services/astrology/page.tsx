import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppForm, type FormField } from "@/components/WhatsAppForm";
import { loadLocale, type LocaleParams } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/seo";
import { ASTROLOGY_SERVICES } from "@/lib/site";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale, t } = await loadLocale(params);
  return pageMetadata(
    locale,
    t,
    "/services/astrology",
    "Astrology — Kundli, Matching & Vedic Consultation",
    "Kundli analysis, Janam Kundli, horoscope reading, Kundli matching, dosha analysis, career guidance and muhurat consultation with Acharya Prashant Jha.",
  );
}

const FIELDS: readonly FormField[] = [
  { name: "name", label: "Full Name", type: "text", required: true, half: true },
  { name: "phone", label: "WhatsApp Number", type: "tel", required: true, half: true, placeholder: "e.g. 98765 43210" },
  { name: "dob", label: "Date of Birth", type: "date", required: true, half: true },
  { name: "tob", label: "Exact Time of Birth", type: "time", required: true, half: true },
  { name: "pob", label: "Place of Birth (City / State)", type: "text", required: true, half: true },
  { name: "gender", label: "Gender", type: "select", half: true, options: ["Male", "Female", "Other"], placeholder: "Select (optional)" },
  { name: "type", label: "Type of Consultation", type: "select", required: true, options: ASTROLOGY_SERVICES.map((s) => s.name), placeholder: "Select a consultation" },
  { name: "method", label: "Preferred Consultation Method", type: "select", required: true, options: ["Call", "WhatsApp", "In Person"], placeholder: "Select a method" },
  { name: "questions", label: "Specific Questions / Concerns", type: "textarea" },
];

// This page is intentionally typography-only: no photographs, portraits or image placeholders.
export default async function AstrologyPage({ params }: LocaleParams) {
  await loadLocale(params);
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgb(201_162_76/0.2),transparent_60%),linear-gradient(180deg,#120e0a,#0b0806)]" />
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="eyebrow hero-in" lang="hi">
            ज्योतिष
          </p>
          <h1 className="hero-in-2 mt-5 font-serif text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
            <span className="gold-text">Vedic Astrology</span>
          </h1>
          <p className="hero-in-3 mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ivory/85 sm:text-lg">
            Clarity and direction from the birth chart — thoughtful Kundli guidance rooted in classical Vedic tradition.
          </p>
          <a href="#enquiry" className="btn-gold hero-in-3 mt-8">
            Request a Consultation
          </a>
        </div>
      </section>

      <section aria-labelledby="astro-title" className="section-light py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading id="astro-title" eyebrow="Consultations" title="Guidance for Every Question" intro="Each reading is prepared carefully from your exact birth details." />
          <ol className="mt-12 grid gap-5 sm:grid-cols-2">
            {ASTROLOGY_SERVICES.map((s, i) => (
              <li
                key={s.name}
                className="reveal card-frame group relative overflow-hidden p-7 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-gold/70"
              >
                <span aria-hidden="true" className="gold-text pointer-events-none absolute -top-2 right-4 font-serif text-7xl font-bold opacity-25 transition-opacity group-hover:opacity-45">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="relative font-serif text-2xl font-semibold text-champagne">{s.name}</h3>
                <span aria-hidden="true" className="mt-3 block h-px w-12 bg-gradient-to-r from-gold to-transparent" />
                <p className="relative mt-3 leading-relaxed text-sand">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="enquiry" aria-labelledby="enquiry-title" className="texture-bg scroll-mt-20 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading id="enquiry-title" eyebrow="Astrology Enquiry" title="Request a Consultation" intro="Accurate birth details help a precise reading. Your enquiry opens on WhatsApp, ready to send." />
          <div className="mt-10">
            <WhatsAppForm fields={FIELDS} category="Astrology Consultation" />
          </div>
        </div>
      </section>
    </>
  );
}
