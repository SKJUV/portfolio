"use client";

import { useLanguage } from "@/providers/LanguageProvider";

export default function LanguageToggle() {
  const { locale, setLocale, t } = useLanguage();

  return (
    <button
      onClick={() => setLocale(locale === "fr" ? "en" : "fr")}
      className="inline-flex items-center gap-1.5 h-9 px-2.5 rounded-[6px] border border-[var(--kx-line)] bg-[var(--kx-surface)] text-xs font-mono hover:border-[var(--kx-oxide)] transition-colors"
      title={locale === "fr" ? t("lang.switchEn") : t("lang.switchFr")}
      aria-label="Toggle language"
    >
      <span
        className={
          locale === "fr"
            ? "text-[var(--kx-oxide)] font-bold"
            : "text-[var(--kx-ink-2)]"
        }
      >
        FR
      </span>
      <span className="opacity-30">/</span>
      <span
        className={
          locale === "en"
            ? "text-[var(--kx-oxide)] font-bold"
            : "text-[var(--kx-ink-2)]"
        }
      >
        EN
      </span>
    </button>
  );
}
