"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useLang } from "@/lib/i18n";

export function Header() {
  const pathname = usePathname();
  const { t } = useLang();
  // The home page and the full-screen menu carry their own navigation.
  if (pathname === "/" || pathname === "/menu") return null;

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-10">
        <Link href="/" aria-label={`Pause Barbier, ${t.nav.home}`} className="block">
          <Image src="/images/logo-dark.png" alt="Pause Barbier" width={530} height={172} className="h-7 w-auto md:h-9" />
        </Link>
        <div className="flex items-center gap-4 md:gap-10">
          <nav className="flex items-center gap-4 text-[0.68rem] uppercase tracking-[0.24em] md:gap-6 md:text-[0.72rem] md:tracking-[0.32em]">
            <Link href="/menu" className="link-underline pb-1">{t.nav.menu}</Link>
            <span className="hidden text-sand/60 md:inline">—</span>
            <Link
              href="/reserver"
              aria-current={pathname === "/reserver" ? "page" : undefined}
              className="link-underline pb-1"
            >
              {t.nav.book}
            </Link>
          </nav>
          <LanguageToggle className="border-l border-line pl-4 md:pl-10" />
        </div>
      </div>
    </header>
  );
}
