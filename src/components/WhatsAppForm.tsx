"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, ChevronDown } from "lucide-react";
import { SITE } from "@/lib/site";
import { WhatsAppIcon } from "./BrandIcons";

export type FormField = {
  name: string;
  label: string;
  type?: "text" | "tel" | "date" | "time" | "number" | "select" | "textarea";
  required?: boolean;
  options?: readonly string[];
  placeholder?: string;
  half?: boolean;
  /** date fields: reject past dates */
  futureOnly?: boolean;
};

const inputCls =
  "mt-2 block min-h-12 w-full rounded-md border border-gold/30 bg-ink/80 px-4 py-3 text-base text-ivory placeholder:text-sand/50 transition-colors focus:border-champagne focus:outline-none aria-[invalid=true]:border-red-400/80";

function phoneOk(raw: string) {
  const digits = raw.replace(/[^\d+]/g, "");
  const indian = digits.replace(/^(\+91|0091|91(?=\d{10}$)|0(?=\d{10}$))/, "");
  return /^[6-9]\d{9}$/.test(indian) ? `+91${indian}` : /^\+\d{8,15}$/.test(digits) ? digits : null;
}

/** Validates the entries, then opens WhatsApp (number set in lib/site.ts) with a formatted message. */
export function WhatsAppForm({ fields, category, submitLabel = "Send Enquiry via WhatsApp" }: { fields: readonly FormField[]; category: string; submitLabel?: string }) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"opened" | "blocked" | null>(null);
  const today = new Date().toISOString().slice(0, 10);

  const message = () => {
    const lines = fields
      .filter((f) => (values[f.name] ?? "").trim())
      .map((f) => `*${f.label}:* ${f.type === "tel" ? (phoneOk(values[f.name]) ?? values[f.name]) : values[f.name].trim()}`);
    return ["Namaste! I would like to make an enquiry.", "", `*Enquiry Type:* ${category}`, ...lines].join("\n");
  };
  const waUrl = `${SITE.whatsapp}?text=${encodeURIComponent(message())}`;

  const set = (name: string, v: string) => {
    setValues((p) => ({ ...p, [name]: v }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found: Record<string, string> = {};
    for (const f of fields) {
      const v = (values[f.name] ?? "").trim();
      if (!v) {
        if (f.required) found[f.name] = f.type === "select" ? "Please choose an option." : "This field is required.";
        continue;
      }
      if (f.type === "tel" && !phoneOk(v)) found[f.name] = "Enter a valid 10-digit mobile number (or include your country code).";
      if (f.type === "text" && f.name === "name" && v.length < 2) found[f.name] = "Please enter your full name.";
      if (f.type === "date" && f.futureOnly && v < today) found[f.name] = "Please choose today or a future date.";
      if (f.type === "number" && !(/^\d+$/.test(v) && +v >= 1 && +v <= 10000)) found[f.name] = "Enter a number between 1 and 10,000.";
    }
    setErrors(found);
    setStatus(null);
    const first = fields.find((f) => found[f.name]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first.name}"]`)?.focus();
      return;
    }
    const win = window.open(waUrl, "_blank");
    if (win) win.opener = null;
    setStatus(win ? "opened" : "blocked");
  };

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="card-frame p-5 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((f) => {
          const id = `${uid}-${f.name}`;
          const err = errors[f.name];
          const common = {
            id,
            name: f.name,
            value: values[f.name] ?? "",
            required: f.required,
            "aria-invalid": err ? true : undefined,
            "aria-describedby": err ? `${id}-err` : undefined,
          };
          return (
            <div key={f.name} className={f.half ? "" : "sm:col-span-2"}>
              <label htmlFor={id} className="text-sm font-medium text-champagne">
                {f.label}
                {f.required ? (
                  <span className="ml-0.5 text-gold" aria-hidden="true">
                    *
                  </span>
                ) : (
                  <span className="ml-1 font-normal text-sand/70">(optional)</span>
                )}
              </label>
              {f.type === "textarea" ? (
                <textarea {...common} rows={4} maxLength={1000} placeholder={f.placeholder} onChange={(e) => set(f.name, e.target.value)} className={inputCls} />
              ) : f.type === "select" ? (
                <div className="relative">
                  <select {...common} onChange={(e) => set(f.name, e.target.value)} className={`${inputCls} appearance-none pr-10`}>
                    <option value="" disabled>
                      {f.placeholder ?? "Select an option"}
                    </option>
                    {f.options?.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute top-1/2 right-3 mt-1 h-4 w-4 -translate-y-1/2 text-gold" aria-hidden="true" />
                </div>
              ) : (
                <input
                  {...common}
                  type={f.type ?? "text"}
                  inputMode={f.type === "tel" ? "tel" : f.type === "number" ? "numeric" : undefined}
                  autoComplete={f.type === "tel" ? "tel" : f.name === "name" ? "name" : "off"}
                  min={f.type === "date" && f.futureOnly ? today : f.type === "number" ? 1 : undefined}
                  max={f.type === "number" ? 10000 : undefined}
                  maxLength={f.type === "text" || f.type === "tel" ? 120 : undefined}
                  placeholder={f.placeholder}
                  onChange={(e) => set(f.name, e.target.value)}
                  className={`${inputCls} [color-scheme:dark]`}
                />
              )}
              {err && (
                <p id={`${id}-err`} className="mt-1.5 flex items-center gap-1.5 text-sm text-red-300">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {err}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <p className="mt-6 text-sm leading-relaxed text-sand">
        When you submit, WhatsApp opens with your enquiry pre-filled. Your enquiry reaches us only after you press <strong className="text-champagne">Send</strong> in WhatsApp.
      </p>
      <button type="submit" className="btn-gold mt-5 h-auto w-full py-3 text-center sm:w-auto">
        <WhatsAppIcon className="h-4 w-4 shrink-0" />
        {submitLabel}
      </button>

      <div aria-live="polite" className="mt-5">
        {status === "opened" && (
          <p className="flex items-start gap-2 rounded-md border border-gold/40 bg-gold/10 p-4 text-sm text-ivory">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
            <span>
              WhatsApp has opened in a new tab with your details. Please press Send there to deliver your enquiry. If it did not open,{" "}
              <a href={waUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-champagne underline">
                open WhatsApp manually
              </a>
              .
            </span>
          </p>
        )}
        {status === "blocked" && (
          <p className="flex items-start gap-2 rounded-md border border-red-400/50 bg-red-500/10 p-4 text-sm text-ivory">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" aria-hidden="true" />
            <span>
              Your browser blocked the new tab.{" "}
              <a href={waUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-champagne underline">
                Open WhatsApp with your enquiry
              </a>{" "}
              and press Send to deliver it.
            </span>
          </p>
        )}
      </div>
    </form>
  );
}
