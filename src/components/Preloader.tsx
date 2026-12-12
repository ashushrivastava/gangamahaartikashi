"use client";

import { useEffect, useState } from "react";

// Survives client-side remounts (e.g. switching language), so the preloader shows only on the first load.
let dismissed = false;

export function Preloader() {
  const [hidden, setHidden] = useState(() => dismissed);

  useEffect(() => {
    if (dismissed) return;
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      dismissed = true;
      setHidden(true);
      try {
        sessionStorage.setItem("bae-loaded", "1");
      } catch {}
    };
    const cap = window.setTimeout(finish, 700);
    document.fonts?.ready.then(finish, finish);
    return () => window.clearTimeout(cap);
  }, []);

  return (
    <div className="preloader" data-hidden={hidden} aria-hidden="true">
      <div className="flex flex-col items-center gap-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/media/preloader-diya.webp"
          alt=""
          width={160}
          height={160}
          className="preloader-diya h-28 w-28 sm:h-36 sm:w-36"
          fetchPriority="high"
        />
        <p className="brand-mark font-serif text-lg tracking-[0.2em] text-champagne/80 uppercase" lang="en">Acharya Prashant Jha</p>
      </div>
    </div>
  );
}
