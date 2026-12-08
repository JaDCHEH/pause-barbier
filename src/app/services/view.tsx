"use client";

import { BookCta } from "@/components/BookCta";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { useLang } from "@/lib/i18n";

export function ServicesView() {
  const { t } = useLang();
  const s = t.services;
  return (
    <main>
      <PageHero eyebrow={s.eyebrow} title={s.title} image="/images/coupe.jpg" position="center 30%" />

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <p className="max-w-2xl font-serif text-2xl font-light leading-relaxed text-ink/80 md:text-3xl">{s.intro}</p>

        <div className="mt-20 grid gap-16 lg:grid-cols-3 lg:gap-12">
          {s.groups.map((group) => (
            <div key={group.category}>
              <h2 className="eyebrow border-b border-line pb-4">{group.category}</h2>
              <ul className="divide-y divide-line">
                {group.items.map((item) => (
                  <li key={item.name} className="py-6">
                    <div className="flex items-baseline gap-3">
                      <h3 className="font-serif text-2xl">{item.name}</h3>
                      <span className="flex-1 border-b border-dotted border-ink/20" />
                      <span className="font-serif text-2xl">{item.price} $</span>
                    </div>
                    <p className="mt-2 text-sm text-muted">
                      {item.detail} · {item.time}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-12 text-xs uppercase tracking-[0.3em] text-muted">{s.taxes}</p>
      </section>

      <BookCta />
      <Footer />
    </main>
  );
}
