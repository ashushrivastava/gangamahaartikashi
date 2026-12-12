import { HTML_LANG, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { isEnquiryService, SITE } from "./site";

export type EnquiryInput = {
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  guests: string;
  location: string;
  message: string;
};

export type EnquiryErrorKey = keyof Dictionary["form"]["errors"];
export type EnquiryErrors = Partial<Record<keyof EnquiryInput, EnquiryErrorKey>>;

export function normalisePhone(raw: string) {
  const digits = raw.replace(/[^\d+]/g, "");
  const indian = digits.replace(/^(\+91|0091|91(?=\d{10}$)|0(?=\d{10}$))/, "");
  if (/^[6-9]\d{9}$/.test(indian)) return `+91${indian}`;
  if (/^\+\d{8,15}$/.test(digits)) return digits;
  return null;
}

/** Returns the dictionary error key for each invalid field. */
export function validateEnquiry(v: EnquiryInput): EnquiryErrors {
  const e: EnquiryErrors = {};
  if (v.name.trim().length < 2) e.name = "name";
  if (!normalisePhone(v.phone)) e.phone = "phone";
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "email";
  if (!isEnquiryService(v.service)) e.service = "service";
  if (v.date) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (new Date(`${v.date}T00:00:00`) < today) e.date = "date";
  }
  if (v.guests && !(/^\d+$/.test(v.guests) && +v.guests >= 1 && +v.guests <= 10000)) e.guests = "guests";
  if (v.location.trim().length < 3) e.location = "location";
  if (v.message.length > 1000) e.message = "message";
  return e;
}

// Delivery currently happens through WhatsApp. To add email/CRM delivery, POST the same
// EnquiryInput to a server route (e.g. app/api/enquiry/route.ts) and only report success on a 2xx.
export function buildWhatsAppUrl(v: EnquiryInput, t: Dictionary, locale: Locale) {
  const w = t.form.whatsapp;
  const service = v.service;
  const date =
    v.date &&
    new Date(`${v.date}T00:00:00`).toLocaleDateString(HTML_LANG[locale], { day: "numeric", month: "long", year: "numeric" });
  const details = [
    `${w.name}: ${v.name.trim()}`,
    `${w.mobile}: ${normalisePhone(v.phone)}`,
    v.email.trim() && `${w.email}: ${v.email.trim()}`,
    `${w.service}: ${service}`,
    date && `${w.date}: ${date}`,
    v.guests && `${w.guests}: ${v.guests}`,
    `${w.location}: ${v.location.trim()}`,
    v.message.trim() && `${w.message}: ${v.message.trim()}`,
  ].filter(Boolean);
  const lines = [w.greeting, "", ...details];
  return `${SITE.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
}
