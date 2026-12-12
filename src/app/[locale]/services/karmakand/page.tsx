import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { MediaSlot } from "@/components/ImageSoon";
import { WhatsAppForm, type FormField } from "@/components/WhatsAppForm";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { loadLocale, type LocaleParams } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/seo";
import { KARMAKAND_SERVICES, SITE } from "@/lib/site";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale, t } = await loadLocale(params);
  return pageMetadata(
    locale,
    t,
    "/services/karmakand",
    "Karmakand — Ganga Aarti, Puja & Vedic Ceremonies",
    "Ganga Aarti booking, Rudrabhishek, Maha Mrityunjaya Jaap, Navratri, Ganesh Chaturthi, Chhath, Satyanarayan Katha, Griha Pravesh and wedding rituals with Acharya Prashant Jha.",
  );
}

const FIELDS: readonly FormField[] = [
  { name: "name", label: "Full Name", type: "text", required: true, half: true },
  { name: "phone", label: "WhatsApp Number", type: "tel", required: true, half: true, placeholder: "e.g. 98765 43210" },
  { name: "service", label: "Service / Puja", type: "select", required: true, options: KARMAKAND_SERVICES.map((s) => s.name), placeholder: "Select a service" },
  { name: "occasion", label: "Occasion / Event Name", type: "text", half: true, placeholder: "e.g. Wedding, Birthday, Housewarming" },
  { name: "date", label: "Preferred Date", type: "date", half: true, futureOnly: true },
  { name: "participants", label: "Number of Participants", type: "number", half: true },
  { name: "venue", label: "Location / Venue", type: "text", required: true, half: true },
  { name: "requirements", label: "Additional Requirements", type: "textarea" },
];

export default async function KarmakandPage({ params }: LocaleParams) {
  await loadLocale(params);
  const featured = KARMAKAND_SERVICES.filter((s) => "featured" in s && s.featured);
  const others = KARMAKAND_SERVICES.filter((s) => !("featured" in s && s.featured));

  return (
    <>
      <PageHero
        eyebrow="कर्मकांड"
        title="Karmakand Services"
        intro="Sacred pujas, Ganga Aarti and Vedic ceremonies, performed with traditional vidhi and personal guidance."
      />

      <section aria-labelledby="aarti-title" className="texture-bg py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="aarti-title"
            eyebrow="Ganga Aarti"
            title="Ganga Aarti Booking"
            intro="Private Aarti, wedding Aarti, festival Aarti and special occasion arrangements — customised to your ceremony."
          />
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {featured.map((s, i) => (
              <li key={s.name} className="reveal card-frame flex flex-col overflow-hidden">
                <div className="relative aspect-[4/3]">
                  <MediaSlot src={s.image} alt={s.name} sizes="(min-width: 768px) 33vw, 100vw" className={["object-[20%_center]", "object-[50%_center]", "object-[80%_center]"][i % 3]} />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-2xl font-semibold text-champagne">{s.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-sand">{s.text}</p>
                  <Link href="#enquiry" className="btn-gold mt-5 self-start">
                    <CalendarDays className="h-4 w-4" aria-hidden="true" />
                    Book Now
                  </Link>
                </div>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sand">
            Festival Ganga Aarti, special occasion arrangements and fully customised religious ceremonies are also available — share your plan and we will tailor it.{" "}
            <Link href="#enquiry" className="font-semibold text-champagne underline underline-offset-4">
              Enquire Now
            </Link>
          </p>
        </div>
      </section>

      <section aria-labelledby="cer-title" className="bg-ink py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading id="cer-title" eyebrow="Ceremonies" title="Pujas, Katha & Vedic Rituals" intro="Choose the ceremony you wish to arrange." />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((s) => (
              <li key={s.name} className="reveal card-frame group flex flex-col overflow-hidden transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-gold/70">
                <div className="relative aspect-[16/10]">
                  <MediaSlot src={s.image} alt={s.name} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-serif text-xl font-semibold text-champagne">{s.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-sand">{s.text}</p>
                  <Link href="#enquiry" className="mt-4 inline-flex min-h-11 items-center self-start text-sm font-semibold text-gold hover:text-champagne">
                    Enquire Now →
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="enquiry" aria-labelledby="enquiry-title" className="texture-bg scroll-mt-20 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading id="enquiry-title" eyebrow="Karmakand Enquiry" title="Book a Ceremony" intro="Share your details and your enquiry opens on WhatsApp, ready to send." />
          <div className="mt-10">
            <WhatsAppForm fields={FIELDS} category="Karmakand" />
          </div>
          <p className="mt-6 text-center">
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <WhatsAppIcon className="h-4 w-4" />
              Prefer to chat? WhatsApp us
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
