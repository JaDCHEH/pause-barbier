"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";

export function BookCta({ title }: { title?: string }) {
  const { t } = useLang();
  return (
    <section className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-20 md:flex-row md:items-center md:px-10">
        <h2 className="font-serif text-4xl font-light md:text-5xl">{title ?? t.cta.title}</h2>
        <Link
          href="/reserver"
          className="border border-ink px-10 py-4 text-xs uppercase tracking-[0.36em] transition hover:bg-ink hover:text-paper"
        >
          {t.cta.button}
        </Link>
      </div>
    </section>
  );
}
