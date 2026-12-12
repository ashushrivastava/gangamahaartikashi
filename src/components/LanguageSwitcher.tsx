"use client";

import { usePathname, useRouter } from "next/navigation";
import { useTransition } from "react";
import { Globe } from "lucide-react";
import { LOCALE_COOKIE, LOCALE_NAMES, LOCALES, isLocale, type Locale } from "@/i18n/config";
import { useI18n } from "@/i18n/I18nProvider";

export function LanguageSwitcher({ className = "", id }: { className?: string; id: string }) {
  const { locale, t } = useI18n();
  const pathname = usePathname();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const change = (next: Locale) => {
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    const parts = pathname.split("/");
    if (isLocale(parts[1])) parts[1] = next;
    else parts.splice(1, 0, next);
    const target = (parts.join("/") || `/${next}`) + window.location.search + window.location.hash;
    startTransition(() => router.replace(target, { scroll: false }));
  };

  return (
    <div className={`relative flex items-center ${className}`}>
      <label htmlFor={id} className="sr-only">
        {t.common.selectLanguage}
      </label>
      <Globe className="pointer-events-none absolute left-3 h-4 w-4 text-gold" aria-hidden="true" />
      <select
        id={id}
        value={locale}
        disabled={pending}
        onChange={(e) => isLocale(e.target.value) && change(e.target.value)}
        className="min-h-11 w-full cursor-pointer appearance-none rounded-md border border-gold/40 bg-ink/70 py-2 pr-4 pl-9 text-sm text-champagne transition-colors hover:border-champagne focus:border-champagne focus:outline-none disabled:opacity-60"
      >
        {LOCALES.map((l) => (
          <option key={l} value={l} lang={l}>
            {LOCALE_NAMES[l]}
          </option>
        ))}
      </select>
    </div>
  );
}
