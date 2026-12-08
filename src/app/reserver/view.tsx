"use client";

import Image from "next/image";
import { BookingPreview } from "@/components/BookingPreview";
import { Footer } from "@/components/Footer";
import { useLang } from "@/lib/i18n";
import { site } from "@/lib/site";

export function ReserverView() {
  const { t } = useLang();
  return (
    <main className="pt-20">
      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-20 md:px-10 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="eyebrow">{t.book.eyebrow}</p>
          <h1 className="mt-4 font-serif text-6xl font-light uppercase leading-none md:text-7xl">{t.book.title}</h1>
          <p className="mt-8 max-w-md leading-relaxed text-ink/65">{t.book.intro}</p>
          <p className="mt-6 font-serif text-3xl">{site.phone}</p>
          <div className="relative mt-12 hidden aspect-[4/3] overflow-hidden lg:block">
            <Image src="/images/salon.jpg" alt="" fill sizes="40vw" className="object-cover" />
          </div>
        </div>
        <BookingPreview />
      </section>
      <Footer />
    </main>
  );
}
