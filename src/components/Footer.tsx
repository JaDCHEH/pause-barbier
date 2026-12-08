"use client";

import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { site } from "@/lib/site";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="border-t border-line bg-mist">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-4 md:px-10">
        <div className="md:col-span-2">
          <Image src="/images/logo-dark.png" alt="Pause Barbier" width={530} height={172} className="h-12 w-auto" />
          <p className="mt-6 max-w-sm font-serif text-xl italic text-ink/70">{t.footer.tagline}</p>
        </div>
        <div className="space-y-2 text-sm text-ink/70">
          <p className="eyebrow mb-4">{t.footer.find}</p>
          {site.address.map((l) => <p key={l}>{l}</p>)}
          <p className="pt-2">{site.phone}</p>
          <p>{site.email}</p>
        </div>
        <nav className="flex flex-col gap-2 text-sm text-ink/70">
          <p className="eyebrow mb-4">{t.footer.explore}</p>
          {t.nav.links.map((n) => (
            <Link key={n.href} href={n.href} className="link-underline w-fit hover:text-ink">{n.label}</Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-xs text-muted md:flex-row md:justify-between md:px-10">
          <p>© 2026 Pause Barbier. {t.footer.demo}</p>
          <p>{site.instagram}</p>
        </div>
      </div>
    </footer>
  );
}
