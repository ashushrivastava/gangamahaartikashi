import Image from "next/image";

/** Attractive placeholder shown wherever a client photograph has not been supplied yet. */
export function ImageSoon({ className = "", icon = "/decorations/icons/diya.png" }: { className?: string; icon?: string }) {
  return (
    <div
      role="img"
      aria-label="Image coming soon"
      className={`relative grid place-items-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_35%,rgb(201_162_76/0.2),transparent_65%),linear-gradient(180deg,#241a11,#120e0a)] ${className}`}
    >
      <div aria-hidden="true" className="absolute inset-3 rounded-lg border border-dashed border-gold/30" />
      <div className="relative flex flex-col items-center gap-3 px-4 text-center">
        <Image src={icon} alt="" width={48} height={48} className="h-10 w-10 object-contain opacity-80" />
        <span className="text-[0.65rem] font-semibold tracking-[0.3em] text-gold sm:text-xs">IMAGE COMING SOON</span>
      </div>
    </div>
  );
}

/** Shows the photo when a path is configured in lib/site.ts, otherwise the placeholder. */
export function MediaSlot({
  src,
  alt,
  sizes,
  className = "",
  icon,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  icon?: string;
}) {
  if (!src) return <ImageSoon className={`h-full w-full ${className}`} icon={icon} />;
  return <Image src={src} alt={alt} fill sizes={sizes} className={`object-cover ${className}`} />;
}
