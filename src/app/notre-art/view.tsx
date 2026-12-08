"use client";

import Image from "next/image";
import { BookCta } from "@/components/BookCta";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { useLang } from "@/lib/i18n";

export function NotreArtView() {
  const { t } = useLang();
  const a = t.art;
  return (
    <main>
      <PageHero eyebrow={a.eyebrow} title={a.title} image="/images/salon.jpg" />

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 md:grid-cols-2 md:px-10 md:py-28">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image src="/images/barbe.jpg" alt={a.imageAlt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
        <div>
          <p className="eyebrow">{a.kicker}</p>
          <h2 className="mt-6 font-serif text-5xl font-light leading-tight md:text-6xl">
            {a.heading} <em className="text-sand">{a.headingEm}</em>
          </h2>
          <div className="mt-8 space-y-5 leading-relaxed text-ink/70">
            {a.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-mist">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-3 md:px-10">
          {a.values.map((v) => (
            <div key={v.n}>
              <span className="font-sans text-xs tracking-[0.3em] text-sand">{v.n}</span>
              <h3 className="mt-4 font-serif text-3xl">{v.title}</h3>
              <p className="mt-4 leading-relaxed text-ink/65">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden">
        <Image src="/images/coupe.jpg" alt="" fill sizes="100vw" className="object-cover object-[center_25%] grayscale" />
        <div className="absolute inset-0 bg-paper/80" />
        <blockquote className="relative mx-auto max-w-4xl px-6 py-32 text-center">
          <p className="font-serif text-4xl font-light italic leading-snug md:text-5xl">{a.quote}</p>
          <footer className="eyebrow mt-8">{a.quoteBy}</footer>
        </blockquote>
      </section>

      <BookCta />
      <Footer />
    </main>
  );
}
