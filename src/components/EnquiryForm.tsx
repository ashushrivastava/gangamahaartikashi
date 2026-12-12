"use client";

import { useSearchParams } from "next/navigation";
import { useId, useRef, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, ChevronDown } from "lucide-react";
import { rich } from "@/i18n/format";
import { useI18n } from "@/i18n/I18nProvider";
import { buildWhatsAppUrl, validateEnquiry, type EnquiryErrors, type EnquiryInput } from "@/lib/enquiry";
import { ENQUIRY_SERVICES, isEnquiryService } from "@/lib/site";
import { WhatsAppIcon } from "./BrandIcons";

const EMPTY: EnquiryInput = { name: "", phone: "", email: "", service: "", date: "", guests: "", location: "", message: "" };

const inputCls =
  "mt-2 block min-h-12 w-full rounded-md border border-gold/30 bg-ink/80 px-4 py-3 text-base text-ivory placeholder:text-sand/50 transition-colors focus:border-champagne focus:outline-none aria-[invalid=true]:border-red-400/80";

export function EnquiryForm() {
  const { locale, t } = useI18n();
  const params = useSearchParams();
  const preset = params.get("service");
  const [values, setValues] = useState<EnquiryInput>({ ...EMPTY, service: isEnquiryService(preset) ? preset : "" });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<"opened" | "blocked" | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const uid = useId();
  const today = new Date().toISOString().slice(0, 10);
  // Built from current values so the fallback link follows a language switch.
  const waUrl = buildWhatsAppUrl(values, t, locale);

  const set = (key: keyof EnquiryInput) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((err) => ({ ...err, [key]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validateEnquiry(values);
    setErrors(found);
    setStatus(null);
    const first = Object.keys(found)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const win = window.open(waUrl, "_blank");
    if (win) win.opener = null;
    setStatus(win ? "opened" : "blocked");
  };

  const field = (key: keyof EnquiryInput) => ({
    id: `${uid}-${key}`,
    name: key,
    value: values[key],
    onChange: set(key),
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${uid}-${key}-err` : undefined,
  });

  const label = (key: keyof EnquiryInput, optional = false) => (
    <label htmlFor={`${uid}-${key}`} className="text-sm font-medium text-champagne">
      {t.form.labels[key]}
      {optional ? (
        <span className="ml-1 font-normal text-sand/70">{t.form.optional}</span>
      ) : (
        <>
          <span className="ml-0.5 text-gold" aria-hidden="true">
            *
          </span>
          <span className="sr-only"> ({t.form.required})</span>
        </>
      )}
    </label>
  );

  const error = (key: keyof EnquiryInput) => {
    const code = errors[key];
    return code ? (
      <p id={`${uid}-${key}-err`} className="mt-1.5 flex items-center gap-1.5 text-sm text-red-300">
        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        {t.form.errors[code]}
      </p>
    ) : null;
  };

  const waLink = (text: string) => (
    <a href={waUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-champagne underline">
      {text}
    </a>
  );

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="card-frame p-5 sm:p-8" aria-describedby={`${uid}-note`}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          {label("name")}
          <input {...field("name")} type="text" autoComplete="name" required className={inputCls} />
          {error("name")}
        </div>
        <div>
          {label("phone")}
          <input {...field("phone")} type="tel" inputMode="tel" autoComplete="tel" required placeholder={t.form.phonePlaceholder} className={inputCls} />
          {error("phone")}
        </div>
        <div>
          {label("email", true)}
          <input {...field("email")} type="email" autoComplete="email" className={inputCls} />
          {error("email")}
        </div>
        <div>
          {label("service")}
          <div className="relative">
            <select {...field("service")} required className={`${inputCls} appearance-none pr-10`}>
              <option value="" disabled>
                {t.form.selectService}
              </option>
              {ENQUIRY_SERVICES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3 mt-1 h-4 w-4 -translate-y-1/2 text-gold" aria-hidden="true" />
          </div>
          {error("service")}
        </div>
        <div>
          {label("date", true)}
          <input {...field("date")} type="date" min={today} lang={locale} className={`${inputCls} [color-scheme:dark]`} />
          {error("date")}
        </div>
        <div>
          {label("guests", true)}
          <input {...field("guests")} type="number" inputMode="numeric" min={1} max={10000} className={inputCls} />
          {error("guests")}
        </div>
        <div className="sm:col-span-2">
          {label("location")}
          <input {...field("location")} type="text" required placeholder={t.form.locationPlaceholder} className={inputCls} />
          {error("location")}
        </div>
        <div className="sm:col-span-2">
          {label("message", true)}
          <textarea {...field("message")} rows={4} maxLength={1000} className={inputCls} />
          {error("message")}
        </div>
      </div>

      <p id={`${uid}-note`} className="mt-6 text-sm leading-relaxed text-sand">
        {rich(t.form.note, { send: <strong className="text-champagne">{t.form.send}</strong> })}
      </p>

      <button type="submit" className="btn-gold mt-5 h-auto w-full py-3 text-center sm:w-auto">
        <WhatsAppIcon className="h-4 w-4 shrink-0" />
        {t.form.submit}
      </button>

      <div aria-live="polite" className="mt-5">
        {status === "opened" && (
          <p className="flex items-start gap-2 rounded-md border border-gold/40 bg-gold/10 p-4 text-sm text-ivory">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
            <span>{rich(t.form.opened, { link: waLink(t.form.openedLink) })}</span>
          </p>
        )}
        {status === "blocked" && (
          <p className="flex items-start gap-2 rounded-md border border-red-400/50 bg-red-500/10 p-4 text-sm text-ivory">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" aria-hidden="true" />
            <span>{rich(t.form.blocked, { link: waLink(t.form.blockedLink) })}</span>
          </p>
        )}
      </div>
    </form>
  );
}
