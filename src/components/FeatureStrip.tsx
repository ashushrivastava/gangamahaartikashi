import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries/en";

const ICONS = ["/decorations/icons/temple.png", "/decorations/icons/lotus.png", "/decorations/icons/om.png", "/decorations/icons/diya.png"];

export function FeatureStrip({ t }: { t: Dictionary }) {
  return (
    <section aria-label={t.features.label} className="relative border-y border-gold/25 bg-night">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-gold/15 lg:grid-cols-4">
        {t.features.items.map((f, i) => (
          <li key={i} className="flex flex-col items-center gap-3 bg-night px-3 py-6 text-center sm:flex-row sm:px-6 sm:text-left">
            <Image src={ICONS[i]} alt="" width={44} height={44} className="h-10 w-10 shrink-0 object-contain sm:h-11 sm:w-11" />
            <div>
              <p className="font-serif text-base leading-tight font-semibold text-champagne sm:text-lg">{f.title}</p>
              <p className="mt-1 text-xs leading-snug text-sand sm:text-sm">{f.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
