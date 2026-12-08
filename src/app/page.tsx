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
        {/* White text with a soft dark shadow reads over the black chairs without any box or overlay. */}
        <div className="mt-12 flex flex-col items-center gap-5 text-white [text-shadow:0_0_3px_rgba(0,0,0,0.85),0_1px_12px_rgba(0,0,0,0.55)]">
          <nav className="flex items-center gap-6 text-xs font-medium uppercase tracking-[0.42em] md:text-sm">
            <Link href="/menu" className="link-underline pb-1">{t.nav.menu}</Link>
            <span className="text-white/70">—</span>
            <Link href="/reserver" className="link-underline pb-1">{t.nav.book}</Link>
          </nav>
          <LanguageToggle onPhoto />
        </div>
      </div>

      <div className="relative flex items-center justify-between px-6 pb-8 text-[0.68rem] font-medium uppercase tracking-[0.36em] text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.7)] md:px-10">
        <span>{t.home.tagline}</span>
        <span>{site.address[0]}</span>
      </div>
    </main>
  );
}
