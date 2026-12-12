import Image from "next/image";
import { ImageIcon } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { fmt } from "@/i18n/format";
import type { GalleryImage } from "@/lib/gallery";
import { SITE } from "@/lib/site";
import { InstagramIcon } from "./BrandIcons";

type Props = { images: GalleryImage[]; t: Dictionary; variant?: "strip" | "grid" };

export function GalleryGrid({ images, t, variant = "grid" }: Props) {
  if (images.length === 0) {
    return (
      <div className="card-frame mx-auto flex max-w-2xl flex-col items-center px-6 py-12 text-center">
        <ImageIcon className="h-8 w-8 text-gold" aria-hidden="true" />
        <p className="mt-4 font-serif text-2xl text-champagne">{t.gallery.emptyTitle}</p>
        <p className="mt-2 text-sm leading-relaxed text-sand">{t.gallery.emptyText}</p>
        <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-6">
          <InstagramIcon className="h-4 w-4" />
          {t.common.followOnInstagram}
        </a>
      </div>
    );
  }

  const alt = (i: number) => fmt(t.gallery.imageAlt, { n: i + 1 });

  if (variant === "strip") {
    return (
      <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-5">
        {images.slice(0, 5).map((img, i) => (
          <li key={img.src} className="reveal relative aspect-[4/3] w-[72%] shrink-0 snap-start overflow-hidden rounded-lg border border-gold/30 sm:w-auto">
            <Image src={img.src} alt={alt(i)} fill sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 72vw" className="object-cover transition-transform duration-500 hover:scale-[1.04]" />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
      {images.map((img, i) => (
        <li
          key={img.src}
          className={`reveal relative overflow-hidden rounded-lg border border-gold/30 ${
            i % 7 === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"
          }`}
        >
          <a href={img.src} target="_blank" rel="noopener" className="block h-full w-full" aria-label={fmt(t.gallery.openImage, { alt: alt(i) })}>
            <Image
              src={img.src}
              alt={alt(i)}
              fill
              sizes={i % 7 === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"}
              className="object-cover transition-transform duration-500 hover:scale-[1.04]"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
