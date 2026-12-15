"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CalendarDays, ChevronDown, Menu, Phone, X } from "lucide-react";
import { localizePath } from "@/i18n/config";
import { useI18n } from "@/i18n/I18nProvider";
import { NAV_LINKS, SERVICE_CATEGORIES, SITE } from "@/lib/site";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Navbar() {
  const { locale, t } = useI18n();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    // Hides the floating booking/contact buttons while the full-screen mobile menu is open —
    // both sit at the same z-index, so without this they visibly float on top of the menu.
    document.body.dataset.navOpen = "true";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      delete document.body.dataset.navOpen;
    };
  }, [open]);

  const solid = scrolled || open;
  const links = NAV_LINKS.map((l) => {
    const href = localizePath(locale, l.href);
    return { href, label: t.nav[l.key], active: l.href === "/" ? pathname === href : pathname.startsWith(href), isServices: l.href === "/services" };
  });
  const subLinks = SERVICE_CATEGORIES.map((c) => ({ href: localizePath(locale, c.href), label: t.nav[c.key], hindi: c.hindi }));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "border-b border-gold/25 bg-navy/95 backdrop-blur-sm" : "bg-gradient-to-b from-navy/85 to-transparent"
      }`}
    >
      <nav aria-label={t.nav.mainLabel} className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:h-20 lg:px-8">
        <Link href={localizePath(locale, "/")} className="flex shrink-0 items-center gap-3" aria-label={t.common.homeLinkLabel}>
          <Image src={SITE.logo} alt="" width={64} height={64} priority sizes="(min-width: 1024px) 56px, 44px" className="h-11 w-11 lg:h-14 lg:w-14" />
          <span className="font-serif leading-tight font-semibold text-champagne" lang="en">
            <span className="block text-[0.95rem] tracking-wide sm:text-lg lg:text-xl">{SITE.name}</span>
            <span lang="hi" className="brand-mark block font-serif text-[0.65rem] font-medium text-gold sm:text-xs">
              {SITE.nameHindi}
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-5 xl:gap-8 lg:flex">
          {links.map((link) => (
            <li key={link.href} className={link.isServices ? "group relative" : undefined}>
              <Link
                href={link.href}
                aria-current={link.active ? "page" : undefined}
                aria-haspopup={link.isServices ? "true" : undefined}
                className={`relative inline-flex items-center gap-1 py-2 text-sm font-medium whitespace-nowrap transition-colors hover:text-champagne ${
                  link.active ? "text-champagne after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-gold" : "text-ivory/80"
                }`}
              >
                {link.label}
                {link.isServices && (
                  <ChevronDown className="h-3.5 w-3.5 transition-transform group-focus-within:rotate-180 group-hover:rotate-180" aria-hidden="true" />
                )}
              </Link>
              {link.isServices && (
                <div className="invisible absolute top-full left-1/2 w-60 -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <ul className="card-frame bg-navy p-2">
                    {subLinks.map((s) => (
                      <li key={s.href}>
                        <Link href={s.href} className="flex items-center justify-between gap-3 rounded-md px-4 py-3 text-sm text-ivory/90 transition-colors hover:bg-gold/10 hover:text-champagne">
                          {s.label}
                          <span lang="hi" className="font-serif text-gold/80">
                            {s.hindi}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <LanguageSwitcher id="lang-desktop" className="hidden w-32 lg:flex" />
          <Link href={localizePath(locale, "/contact#enquiry")} className="btn-gold hidden min-h-11 px-4 whitespace-nowrap sm:inline-flex lg:hidden xl:inline-flex">
            <CalendarDays className="h-4 w-4" aria-hidden="true" />
            {t.common.enquireNow}
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-gold/40 text-champagne lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-gold/20 bg-navy px-6 pt-4 pb-10 lg:hidden"
      >
        <LanguageSwitcher id="lang-mobile" className="mb-2" />
        <ul className="divide-y divide-gold/15">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={link.active ? "page" : undefined}
                className="block py-4 font-serif text-2xl text-ivory aria-[current=page]:text-champagne"
              >
                {link.label}
              </Link>
              {link.isServices && (
                <ul className="mb-3 grid grid-cols-2 gap-2 pl-1">
                  {subLinks.map((s) => (
                    <li key={s.href}>
                      <Link href={s.href} className="block rounded-md border border-gold/25 px-3 py-3 text-center text-sm text-champagne hover:bg-gold/10">
                        {s.label} · <span lang="hi">{s.hindi}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <div className="mt-8 grid gap-3">
          <Link href={localizePath(locale, "/contact#enquiry")} className="btn-gold w-full">
            <CalendarDays className="h-4 w-4" aria-hidden="true" />
            {t.common.enquireNow}
          </Link>
          <a href={SITE.phoneHref} className="btn-ghost w-full">
            <Phone className="h-4 w-4" aria-hidden="true" />
            {t.common.callNow}
          </a>
        </div>
      </div>
    </header>
  );
}
