"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Flame, Heart, Landmark, Phone, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { useI18n } from "@/i18n/I18nProvider";
import { BOOKING_OPTIONS, GENERAL_WHATSAPP_MESSAGE, SITE, whatsappLink } from "@/lib/site";

type Side = "left" | "right";

/**
 * Shared behaviour: outside click/tap and Escape close the menu.
 * Uses "click" (fires after pointerdown+pointerup) rather than "pointerdown", so a touch that
 * starts as a scroll or drag near the button can never be misread as a dismiss-tap, and the same
 * tap that opens the menu can never also be read as the "outside" click that closes it.
 */
function useDismiss(open: boolean, close: () => void) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    // Capture phase, so this still runs even if a menu item's own handler stops propagation.
    document.addEventListener("click", onClick, true);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return ref;
}

function Panel({ side, open, labelledBy, menuLabel, children }: {
  side: Side;
  open: boolean;
  labelledBy: string;
  menuLabel: string;
  children: React.ReactNode;
}) {
  return (
    <div
      id={labelledBy + "-panel"}
      role="menu"
      aria-label={menuLabel}
      aria-hidden={!open}
      className={[
        "absolute bottom-full mb-3 flex w-[min(17rem,calc(100vw-2.5rem))] flex-col gap-2 rounded-2xl border border-gold/45 bg-navy/95 p-2.5 shadow-[0_18px_44px_-18px_rgb(0_0_0/0.75)] backdrop-blur-sm",
        "origin-bottom transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none",
        side === "left" ? "left-0 origin-bottom-left" : "right-0 origin-bottom-right",
        open ? "pointer-events-auto scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0",
      ].join(" ")}
    >
      {children}
    </div>
  );
}

const itemClass =
  "flex min-h-12 items-center gap-3 rounded-xl border border-gold/25 bg-ivory/[0.06] px-3 py-2.5 text-left text-[0.85rem] font-medium leading-snug text-ivory transition-colors duration-200 hover:border-gold/60 hover:bg-gold/15 focus-visible:border-gold";

const triggerClass =
  "relative flex min-h-13 items-center gap-2 rounded-full border border-gold/55 px-4 py-3 text-[0.8rem] font-semibold tracking-wide text-ivory shadow-[0_12px_30px_-12px_rgb(0_0_0/0.8)] transition-[filter,transform] duration-200 hover:brightness-110 active:translate-y-px";

const BOOKING_ICONS = { rings: Heart, diya: Flame, temple: Landmark } as const;

export function FloatingDock() {
  const { t } = useI18n();
  const [bookingOpen, setBookingOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  /** The attention animation pauses while the menu is open and resumes one interval after it closes. */
  const [attention, setAttention] = useState(true);

  const closeBooking = useCallback(() => setBookingOpen(false), []);
  const closeContact = useCallback(() => setContactOpen(false), []);
  const bookingRef = useDismiss(bookingOpen, closeBooking);
  const contactRef = useDismiss(contactOpen, closeContact);

  const openBooking = () => {
    setAttention(false);
    setContactOpen(false);
    setBookingOpen((v) => !v);
  };

  // Resume the attention animation a full interval after the menu closes, never immediately.
  useEffect(() => {
    if (bookingOpen || attention) return;
    const id = window.setTimeout(() => setAttention(true), 6000);
    return () => window.clearTimeout(id);
  }, [bookingOpen, attention]);

  const labels: Record<string, string> = {
    wedding: t.floating.weddingPackage,
    seat: t.floating.seatBooking,
    darshan: t.floating.kashiDarshan,
  };

  return (
    <>
      {/* LEFT — booking */}
      <div
        ref={bookingRef}
        className="floating-dock fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-[max(0.75rem,env(safe-area-inset-left))] z-50"
      >
        <Panel side="left" open={bookingOpen} labelledBy="booking-fab" menuLabel={t.floating.bookingMenuLabel}>
          {BOOKING_OPTIONS.map((opt) => {
            const Icon = BOOKING_ICONS[opt.icon];
            return (
              <a
                key={opt.key}
                role="menuitem"
                href={whatsappLink(opt.message)}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={bookingOpen ? 0 : -1}
                className={itemClass}
                onClick={closeBooking}
              >
                <Icon className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                <span>{labels[opt.key]}</span>
              </a>
            );
          })}
        </Panel>

        <button
          id="booking-fab"
          type="button"
          onClick={openBooking}
          aria-expanded={bookingOpen}
          aria-controls="booking-fab-panel"
          aria-label={t.floating.bookNow}
          className={[
            triggerClass,
            "bg-[linear-gradient(180deg,#1b3a5e_0%,#10243C_100%)]",
            !bookingOpen && attention ? "fab-attention" : "",
          ].join(" ")}
        >
          <Flame className="h-5 w-5 text-gold" aria-hidden="true" />
          <span>{bookingOpen ? t.floating.close : t.floating.bookNow}</span>
        </button>
      </div>

      {/* RIGHT — contact */}
      <div
        ref={contactRef}
        className="floating-dock fixed right-[max(0.75rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-50"
      >
        <Panel side="right" open={contactOpen} labelledBy="contact-fab" menuLabel={t.floating.contactMenuLabel}>
          <a
            role="menuitem"
            href={whatsappLink(GENERAL_WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={contactOpen ? 0 : -1}
            className={itemClass}
            onClick={closeContact}
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0 text-gold" />
            <span>{t.floating.chatOnWhatsApp}</span>
          </a>
          <a
            role="menuitem"
            href={SITE.phoneHref}
            tabIndex={contactOpen ? 0 : -1}
            className={itemClass}
            onClick={closeContact}
          >
            <Phone className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
            <span>{t.floating.directCall}</span>
          </a>
        </Panel>

        <button
          type="button"
          id="contact-fab"
          onClick={() => {
            setBookingOpen(false);
            setContactOpen((v) => !v);
          }}
          aria-expanded={contactOpen}
          aria-controls="contact-fab-panel"
          aria-label={t.floating.contactUs}
          className={[triggerClass, "bg-[linear-gradient(180deg,#1b3a5e_0%,#10243C_100%)]"].join(" ")}
        >
          {contactOpen ? (
            <X className="h-5 w-5 text-gold" aria-hidden="true" />
          ) : (
            <WhatsAppIcon className="h-5 w-5 text-gold" />
          )}
          <span>{contactOpen ? t.floating.close : t.floating.contactUs}</span>
        </button>
      </div>
    </>
  );
}
