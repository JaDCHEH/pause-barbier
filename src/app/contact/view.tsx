"use client";

import Image from "next/image";
import { Footer } from "@/components/Footer";
import { useLang } from "@/lib/i18n";
import { site } from "@/lib/site";

export function ContactView() {
  const { t } = useLang();
  const c = t.contact;
  return (
    <main className="pt-20">
      <section className="mx-auto max-w-7xl px-6 pt-20 md:px-10">
        <p className="eyebrow">{c.eyebrow}</p>
        <h1 className="mt-4 font-serif text-6xl font-light uppercase leading-none md:text-8xl">{c.title}</h1>
      </section>

      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-16 md:px-10 lg:grid-cols-3">
        <div className="space-y-10">
          <div>
            <p className="eyebrow mb-4">{c.address}</p>
            {site.address.map((l) => <p key={l} className="font-serif text-2xl">{l}</p>)}
          </div>
          <div>
            <p className="eyebrow mb-4">{c.phoneEmail}</p>
            <p className="font-serif text-2xl">{site.phone}</p>
            <p className="font-serif text-2xl">{site.email}</p>
          </div>
          <div>
            <p className="eyebrow mb-4">Instagram</p>
            <p className="font-serif text-2xl">{site.instagram}</p>
          </div>
        </div>

        <div>
          <p className="eyebrow mb-4">{c.hours}</p>
          <ul className="divide-y divide-line border-y border-line">
            {c.days.map((day, i) => (
              <li key={day} className="flex justify-between py-3.5">
                <span>{day}</span>
                <span className={site.hours[i] ? "text-ink/80" : "text-muted"}>{site.hours[i] ?? c.closed}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted">{c.walkIn}</p>
        </div>

        <div className="relative min-h-[360px] overflow-hidden border border-line bg-mist">
          <Image src="/images/salon.jpg" alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover opacity-30 grayscale" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center">
            <span className="block h-3 w-3 rounded-full bg-ink ring-8 ring-ink/15" />
            <p className="eyebrow text-ink">{c.map}</p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
