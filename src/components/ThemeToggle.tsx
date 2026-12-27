"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/providers/LanguageProvider";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-9 h-9 rounded-[6px] border border-[var(--kx-line)] bg-transparent" />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="inline-grid place-items-center w-9 h-9 rounded-[6px] border border-[var(--kx-line)] bg-[var(--kx-surface)] text-[var(--kx-ink)] hover:border-[var(--kx-oxide)] hover:text-[var(--kx-oxide)] transition-colors"
      aria-label={t("theme.toggle")}
      title={isDark ? "Switch to Limestone (Light)" : "Switch to Carbon Obsidian (Dark)"}
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
