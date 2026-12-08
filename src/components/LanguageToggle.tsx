"use client";

import { useLang, type Lang } from "@/lib/i18n";

export function LanguageToggle({ className = "", onPhoto = false }: { className?: string; onPhoto?: boolean }) {
  const { lang, setLang } = useLang();
  // onPhoto: white text for use directly over the home photo.
  const active = onPhoto ? "border-b border-white text-white" : "border-b border-ink text-ink";
  const idle = onPhoto ? "text-white/70 hover:text-white" : "text-muted hover:text-ink";
  return (
    <div className={`flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.32em] ${className}`}>
      {(["fr", "en"] as Lang[]).map((l, i) => (
        <span key={l} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden className={onPhoto ? "text-white/60" : "text-muted/60"}>/</span>}
          <button
            type="button"
            onClick={() => setLang(l)}
            aria-pressed={lang === l}
            lang={l}
            className={`pb-0.5 uppercase tracking-[inherit] transition ${lang === l ? active : idle}`}
          >
            {l}
          </button>
        </span>
      ))}
    </div>
  );
}
