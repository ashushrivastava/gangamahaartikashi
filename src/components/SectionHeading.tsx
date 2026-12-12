import Image from "next/image";

type Props = {
  eyebrow: string;
  title: string;
  intro?: string;
  id?: string;
  align?: "center" | "left";
  as?: "h1" | "h2";
};

export function SectionHeading({ eyebrow, title, intro, id, align = "center", as: Tag = "h2" }: Props) {
  const center = align === "center";
  return (
    <div className={`reveal ${center ? "mx-auto max-w-4xl text-center" : "max-w-2xl"}`}>
      <p className={`eyebrow ${center ? "" : "eyebrow-left"}`}>{eyebrow}</p>
      <Tag id={id} className="mt-4 font-serif text-3xl leading-tight font-semibold text-ivory sm:text-4xl lg:text-5xl">
        {title}
      </Tag>
      {center && (
        <Image src="/media/lotus-divider.webp" alt="" width={900} height={217} className="mx-auto mt-4 h-auto w-44 sm:w-52" />
      )}
      {intro && <p className="mt-4 text-base leading-relaxed text-sand sm:text-lg">{intro}</p>}
    </div>
  );
}
