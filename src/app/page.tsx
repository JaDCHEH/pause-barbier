"use client";

import Image from "next/image";
import Link from "next/link";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useLang } from "@/lib/i18n";
import { site } from "@/lib/site";

export default function Home() {
  const { t } = useLang();
  return (
    <main className="relative flex h-svh min-h-[560px] flex-col overflow-hidden">
      <Image src="/images/salon.jpg" alt={t.home.heroAlt} fill preload sizes="100vw" className="slow-zoom object-cover" />
      {/* Soft glow only behind the logo block; the rest of the photo keeps its natural colors. */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_38%_28%_at_center,rgba(250,250,248,0.25)_0%,rgba(250,250,248,0)_100%)]" />

      <div className="relative flex flex-1 flex-col items-center justify-center px-6 text-center">
        <h1 className="sr-only">{t.home.title}</h1>
        <Image
          src="/images/logo-dark.png"
          alt="Pause Barbier"
          width={530}
          height={172}
          preload
          className="h-auto w-[min(78vw,560px)] drop-shadow-[0_2px_24px_rgba(250,250,248,0.8)]"
        />
        {/* Small frosted panel: keeps the links legible over the dark chairs without washing the photo. */}
        <div className="mt-10 flex flex-col items-center gap-4 bg-paper/80 px-8 py-5 backdrop-blur-sm">
          <nav className="flex items-center gap-6 text-xs font-medium uppercase tracking-[0.42em] md:text-sm">
            <Link href="/menu" className="link-underline pb-1">{t.nav.menu}</Link>
            <span className="text-ink/50">—</span>
            <Link href="/reserver" className="link-underline pb-1">{t.nav.book}</Link>
          </nav>
          <LanguageToggle />
        </div>
      </div>

      <div className="relative flex items-center justify-between px-6 pb-8 text-[0.68rem] font-medium uppercase tracking-[0.36em] text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.7)] md:px-10">
        <span>{t.home.tagline}</span>
        <span>{site.address[0]}</span>
      </div>
    </main>
  );
}
