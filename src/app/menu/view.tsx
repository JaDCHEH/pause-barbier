"use client";

import Image from "next/image";
import Link from "next/link";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useLang } from "@/lib/i18n";
import { site } from "@/lib/site";

function Card({
  href,
  label,
  src,
  className = "",
  imgClass = "",
  sizes,
}: {
  href: string;
  label: string;
  src: string;
  className?: string;
  imgClass?: string;
  sizes: string;
}) {
  return (
    <Link href={href} className={`group relative block h-[38svh] overflow-hidden ${className}`}>
      <Image
        src={src}
        alt=""
        fill
        sizes={sizes}
        className={`object-cover transition duration-1000 ease-out group-hover:scale-105 ${imgClass}`}
      />
      <div className="absolute inset-0 bg-black/25 bg-gradient-to-t from-black/40 to-transparent transition group-hover:bg-black/35" />
      <span className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm font-medium uppercase tracking-[0.5em] text-white md:text-base">
        {label}
      </span>
    </Link>
  );
}

export function MenuView() {
  const { t } = useLang();
  const m = t.menu;
  return (
    <main className="min-h-svh bg-mist">
      <div className="flex h-20 items-center justify-between px-6 md:px-10">
        <Link href="/" aria-label={t.nav.home}>
          <Image src="/images/logo-dark.png" alt="Pause Barbier" width={530} height={172} className="h-9 w-auto" />
        </Link>
        <div className="flex items-center gap-6 md:gap-10">
          <LanguageToggle />
          <Link href="/" className="group flex items-center gap-3 border-l border-line pl-6 text-[0.72rem] uppercase tracking-[0.32em] md:pl-10">
            {t.nav.close}
            <span aria-hidden className="relative block h-5 w-5">
              <span className="absolute left-0 top-1/2 h-px w-5 rotate-45 bg-ink transition group-hover:rotate-[135deg]" />
              <span className="absolute left-0 top-1/2 h-px w-5 -rotate-45 bg-ink transition group-hover:rotate-45" />
            </span>
          </Link>
        </div>
      </div>

      <nav className="mx-auto grid w-full max-w-7xl gap-2 px-6 md:px-10">
        <div className="grid gap-2 md:h-[68svh] md:max-h-[680px] md:grid-cols-2 md:grid-rows-2">
          <Card href="/reserver" label={m.book} src="/images/salon.jpg" sizes="(min-width: 768px) 640px, 100vw" className="md:row-span-2 md:h-auto" />
          <Card href="/services" label={m.services} src="/images/coupe.jpg" sizes="(min-width: 768px) 640px, 100vw" className="md:h-auto" imgClass="object-[center_30%]" />
          <Card href="/notre-art" label={m.craft} src="/images/barbe.jpg" sizes="(min-width: 768px) 640px, 100vw" className="md:h-auto" />
        </div>
        <Card href="/lookbook" label={m.lookbook} src="/images/coupe.jpg" sizes="(min-width: 768px) 1280px, 100vw" className="md:h-[40svh] md:max-h-[400px]" imgClass="object-[center_30%] grayscale" />
        <Card href="/contact" label={m.contact} src="/images/salon.jpg" sizes="(min-width: 768px) 1280px, 100vw" className="md:h-[40svh] md:max-h-[400px]" imgClass="object-[center_65%] grayscale" />
      </nav>

      <div className="grid gap-1 px-6 py-8 text-center text-sm text-muted md:px-10">
        <p>{site.address.join(" · ")}</p>
        <p>{site.phone}</p>
      </div>
    </main>
  );
}
