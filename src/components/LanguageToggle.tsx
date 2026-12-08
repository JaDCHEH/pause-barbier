"use client";

import { useLang, type Lang } from "@/lib/i18n";

export function LanguageToggle({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div className={`flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.32em] ${className}`}>
      {(["fr", "en"] as Lang[]).map((l, i) => (
        <span key={l} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden className="text-muted/60">/</span>}
          <button
            type="button"
            onClick={() => setLang(l)}
            aria-pressed={lang === l}
            lang={l}
            className={`pb-0.5 uppercase tracking-[inherit] transition ${lang === l ? "border-b border-ink text-ink" : "text-muted hover:text-ink"}`}
          >
            {l}
          </button>
        </span>
      ))}
    </div>
  );
}
