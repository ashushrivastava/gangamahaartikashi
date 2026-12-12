import Image from "next/image";

type Props = { eyebrow: string; title: string; intro: string; image?: string };

export function PageHero({ eyebrow, title, intro, image = "/media/hero-poster.webp" }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-ink pt-32 pb-16 sm:pt-40 sm:pb-20">
      <Image src={image} alt="" fill priority sizes="100vw" className="-z-10 -scale-x-100 object-cover object-[38%_40%] opacity-45" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 via-ink/75 to-ink" />
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <p className="eyebrow hero-in">{eyebrow}</p>
        <h1 className="hero-in-2 mt-5 font-serif text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
          <span className="gold-text">{title}</span>
        </h1>
        <Image src="/media/lotus-divider.webp" alt="" width={900} height={217} className="mx-auto mt-5 h-auto w-48" />
        <p className="hero-in-3 mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ivory/85 sm:text-lg">{intro}</p>
      </div>
    </section>
  );
}
