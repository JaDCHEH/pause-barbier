"use client";

import Image from "next/image";
import { BookCta } from "@/components/BookCta";
import { Footer } from "@/components/Footer";
import { useLang } from "@/lib/i18n";

// Placeholder gallery: the two barber photos and the salon stand in until the client sends more work.
// Order matches lookbook.shots in i18n.tsx (alt text and captions).
const shots = [
  { src: "/images/coupe.jpg", tall: false },
  { src: "/images/barbe.jpg", tall: true },
  { src: "/images/salon.jpg", tall: false },
  { src: "/images/barbe.jpg", tall: false },
  { src: "/images/coupe.jpg", tall: true },
  { src: "/images/salon.jpg", tall: false },
];

export function LookbookView() {
  const { t } = useLang();
  const l = t.lookbook;
  return (
    <main className="pt-20">
      <section className="mx-auto max-w-7xl px-6 pb-12 pt-20 md:px-10">
        <p className="eyebrow">{l.eyebrow}</p>
        <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h1 className="font-serif text-6xl font-light uppercase leading-none md:text-8xl">{l.title}</h1>
          <p className="max-w-sm text-muted">{l.intro}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl columns-1 gap-5 px-6 pb-24 sm:columns-2 md:px-10 lg:columns-3">
        {shots.map((s, i) => (
          <figure key={i} className="group mb-5 break-inside-avoid">
            <div className={`relative overflow-hidden ${s.tall ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
              <Image
                src={s.src}
                alt={l.shots[i].alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <figcaption className="mt-3 flex justify-between text-xs uppercase tracking-[0.3em] text-muted">
              <span>{l.shots[i].label}</span>
              <span>0{i + 1}</span>
            </figcaption>
          </figure>
        ))}
      </section>

      <BookCta title={l.cta} />
      <Footer />
    </main>
  );
}
