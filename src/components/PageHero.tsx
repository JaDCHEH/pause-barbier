import Image from "next/image";

export function PageHero({
  eyebrow,
  title,
  image,
  position = "center",
}: {
  eyebrow: string;
  title: string;
  image: string;
  position?: string;
}) {
  return (
    <section className="relative flex h-[62svh] min-h-[420px] items-end overflow-hidden">
      <Image
        src={image}
        alt=""
        fill
        preload
        sizes="100vw"
        className="slow-zoom object-cover"
        style={{ objectPosition: position }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-paper via-paper/60 to-paper/10" />
      <div className="relative mx-auto w-full max-w-7xl px-6 pb-14 md:px-10">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 font-serif text-6xl font-light uppercase leading-none tracking-wide md:text-8xl">
          {title}
        </h1>
      </div>
    </section>
  );
}
