"use client";

import { useEffect, useRef, useState } from "react";

export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (reduce.matches) video.pause();
      else video.play().catch(() => {});
    };
    sync();
    reduce.addEventListener("change", sync);
    return () => reduce.removeEventListener("change", sync);
  }, []);

  if (failed) return null;

  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full -scale-x-100 object-cover object-[28%_center] lg:object-[38%_center]"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster="/media/hero-poster.webp"
      aria-hidden="true"
      tabIndex={-1}
      onError={() => setFailed(true)}
    >
      <source src="/media/hero-854.mp4" type="video/mp4" media="(max-width: 767px)" />
      <source src="/media/hero-1280.mp4" type="video/mp4" onError={() => setFailed(true)} />
    </video>
  );
}
