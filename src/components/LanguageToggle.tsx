"use client";

import { useLanguage } from "@/providers/LanguageProvider";

export default function LanguageToggle() {
  const { locale, setLocale, t } = useLanguage();

  return (
    <button
      onClick={() => setLocale(locale === "fr" ? "en" : "fr")}
      className="inline-flex items-center gap-1.5 h-9 px-2.5 rounded-lg border border-[var(--sj-line)] bg-[var(--sj-surface)] text-xs font-mono hover:border-[var(--sj-cyan)] transition-colors"
      title={locale === "fr" ? t("lang.switchEn") : t("lang.switchFr")}
      aria-label="Toggle language"
    >
      <span
        className={
          locale === "fr"
            ? "text-[var(--sj-emerald)] font-bold"
            : "text-[var(--sj-ink-2)]"
        }
      >
        FR
      </span>
      <span className="opacity-30">/</span>
      <span
        className={
          locale === "en"
            ? "text-[var(--sj-cyan)] font-bold"
            : "text-[var(--sj-ink-2)]"
        }
      >
        EN
      </span>
    </button>
  );
}
