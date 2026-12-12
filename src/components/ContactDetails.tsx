import Image from "next/image";
import { Phone } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { SITE } from "@/lib/site";
import { InstagramIcon, WhatsAppIcon } from "./BrandIcons";

const iconWrap = "grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold/50 bg-ink text-gold";
const caption = "block text-xs tracking-[0.2em] text-sand uppercase";

export function ContactDetails({ t }: { t: Dictionary }) {
  return (
    <ul className="grid gap-4">
      <li>
        <a href={SITE.phoneHref} className="card-frame flex items-center gap-4 p-4 transition-colors hover:border-gold/70">
          <span className={iconWrap}>
            <Phone className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>
            <span className={caption}>{t.common.callNow}</span>
            <span className="font-serif text-xl text-champagne">{SITE.phoneDisplay}</span>
          </span>
        </a>
      </li>
      <li>
        <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="card-frame flex items-center gap-4 p-4 transition-colors hover:border-gold/70">
          <span className={iconWrap}>
            <WhatsAppIcon className="h-5 w-5" />
          </span>
          <span>
            <span className={caption}>{t.common.whatsapp}</span>
            <span className="font-serif text-xl text-champagne">{t.common.chatOnWhatsApp}</span>
            <span className="block text-sm text-sand">{SITE.whatsappDisplay}</span>
          </span>
        </a>
      </li>
      <li>
        <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="card-frame flex items-center gap-4 p-4 transition-colors hover:border-gold/70">
          <span className={iconWrap}>
            <InstagramIcon className="h-5 w-5" />
          </span>
          <span className="min-w-0">
            <span className={caption}>{t.common.instagram}</span>
            <span className="font-serif text-lg break-all text-champagne sm:text-xl" lang="en">
              {SITE.instagramHandle}
            </span>
          </span>
        </a>
      </li>
      <li>
        <a href={SITE.maps} target="_blank" rel="noopener noreferrer" className="card-frame flex items-center gap-4 p-4 transition-colors hover:border-gold/70">
          <span className={iconWrap}>
            <Image src="/decorations/icons/location.png" alt="" width={28} height={28} className="h-7 w-7 object-contain" />
          </span>
          <span>
            <span className={caption}>{t.contact.location}</span>
            <span className="font-serif text-xl text-champagne">{t.common.getDirections}</span>
            <span className="block text-sm text-sand">{t.contact.locationValue}</span>
          </span>
        </a>
      </li>
    </ul>
  );
}
