"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink, Play, X } from "lucide-react";
import { VIDEOS, driveEmbedUrl, driveThumbUrl, driveViewUrl } from "@/lib/site";

function Thumb({ id, title }: { id: string; title: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="relative aspect-video w-full overflow-hidden bg-[radial-gradient(ellipse_at_50%_40%,rgb(201_162_76/0.22),transparent_65%),linear-gradient(180deg,#241a11,#120e0a)]">
      {!failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={driveThumbUrl(id)}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-ink/30" />
      <span className="absolute inset-0 grid place-items-center">
        <span className="grid h-16 w-16 place-items-center rounded-full border border-champagne/70 bg-ink/60 text-champagne transition-transform duration-300 group-hover:scale-110">
          <Play className="ml-0.5 h-7 w-7 fill-current" aria-hidden="true" />
        </span>
      </span>
      <span className="sr-only">Play {title}</span>
    </div>
  );
}

export function VideoGallery() {
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (active !== null && !d.open) d.showModal();
    if (active === null && d.open) d.close();
  }, [active]);

  const close = () => {
    setActive(null);
    opener.current?.focus();
  };
  const video = active !== null ? VIDEOS[active] : null;

  return (
    <>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {VIDEOS.map((v, i) => (
          <li key={v.id} className="reveal card-frame group overflow-hidden transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-gold/70">
            <button
              type="button"
              className="block w-full text-left"
              onClick={(e) => {
                opener.current = e.currentTarget;
                setActive(i);
              }}
              aria-label={`Play video: ${v.title}`}
            >
              <Thumb id={v.id} title={v.title} />
              <div className="p-5">
                <p className="text-xs font-semibold tracking-[0.2em] text-gold">VIDEO {String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-champagne">{v.title}</h3>
              </div>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setActive(null)}
        onClick={(e) => e.target === dialogRef.current && close()}
        aria-label={video?.title ?? "Video player"}
        className="m-auto w-[min(96vw,64rem)] max-w-none rounded-xl border border-gold/40 bg-ink p-0 text-ivory backdrop:bg-black/85"
      >
        {video && (
          <div className="p-3 sm:p-4">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="font-serif text-xl font-semibold text-champagne">{video.title}</h2>
              <button
                type="button"
                onClick={close}
                aria-label="Close video"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-gold/40 text-champagne hover:bg-gold/10"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-black">
              <iframe
                key={video.id}
                src={driveEmbedUrl(video.id)}
                title={video.title}
                allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
            <p className="mt-3 text-sm text-sand">
              Video not playing?{" "}
              <a href={driveViewUrl(video.id)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-champagne underline underline-offset-4">
                Open it in Google Drive <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </p>
          </div>
        )}
      </dialog>
    </>
  );
}
