"use client";

import { ArrowRight, Github, Linkedin, Mail, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/providers/LanguageProvider";
import HeroField from "@/components/HeroField";
import type { AboutData, Settings } from "@/lib/content";

export type ModuleId =
  | "overview"
  | "systems"
  | "blueprint"
  | "seclab"
  | "credentials"
  | "dispatch";

interface OverviewModuleProps {
  settings: Settings;
  about: AboutData;
  projectsCount: number;
  credentialsCount: number;
  onNavigate: (id: ModuleId) => void;
}

export default function OverviewModule({
  settings,
  about,
  projectsCount,
  credentialsCount,
  onNavigate,
}: OverviewModuleProps) {
  const { locale } = useLanguage();

  const manifesto =
    locale === "fr"
      ? about.manifesto?.fr ||
        "La sécurité n'est pas une couche ajoutée après coup — c'est l'architecture."
      : about.manifesto?.en ||
        "Security isn't an afterthought — it's the architecture.";

  const reposCount = settings.githubReposCount || 51;

  return (
    <div className="relative min-h-full flex flex-col justify-between p-5 sm:p-8 lg:p-12 overflow-hidden">
      {/* Interactive Architectural Orthogonal Matrix */}
      <HeroField />

      {/* Top Meta Row */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--kx-line)]">
        <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
          <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-[4px] bg-[var(--kx-surface)]/90 border border-[var(--kx-line)] font-semibold text-[var(--kx-ink)]">
            <span className="w-2 h-2 rounded-full bg-[var(--kx-ok)] animate-pulse" />
            <span>SYSTEMS &amp; SECURITY ARCHITECT</span>
          </span>
          <span className="text-[var(--kx-ink-2)] hidden sm:inline">
            RUST · NEXT.JS 15 · DJANGO 5.2 · MCP
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[var(--kx-ok)]">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>ZERO-TRUST POSTURE</span>
        </span>
      </div>

      {/* Center / Main Architectural Identity */}
      <div className="relative z-10 my-auto py-8 lg:py-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
        <div className="lg:col-span-8 space-y-6">
          <div className="space-y-2">
            <span className="block font-mono text-xs uppercase tracking-[0.2em] text-[var(--kx-oxide)] font-bold">
              // WORKSPACE_00 · YAOUNDÉ, CM
            </span>
            <h1 className="kx-display text-[clamp(2.6rem,7.2vw,6.2rem)] text-[var(--kx-ink)]">
              <span className="kx-mask-line block overflow-hidden pb-1">
                <span>SINENG KENGNI</span>
              </span>
              <span className="kx-mask-line block overflow-hidden pb-2">
                <span
                  className="kx-serif-accent text-[var(--kx-oxide)] font-normal"
                  style={{ animationDelay: "0.12s" }}
                >
                  Juvenal.
                </span>
              </span>
            </h1>
          </div>

          <p className="text-lg sm:text-2xl font-bold tracking-tight text-[var(--kx-ink)] max-w-2xl">
            {manifesto}
          </p>

          <p className="text-sm sm:text-base text-[var(--kx-ink-2)] leading-relaxed max-w-[54ch] bg-[var(--kx-bg)]/75 backdrop-blur-[2px] rounded py-1">
            {locale === "fr"
              ? settings.heroDescription
              : settings.heroDescription_en || settings.heroDescription}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate("systems")}
              className="kx-btn kx-chamfer"
            >
              <span>
                {locale === "fr" ? "Ouvrir les Systèmes" : "Open Systems"}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate("seclab")}
              className="kx-btn kx-btn--outline"
            >
              <span>Security Lab</span>
            </button>

            <div className="flex items-center gap-1.5 sm:pl-2">
              <a
                href={settings.contactGithub || "https://github.com/SKJUV"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-grid place-items-center w-10 h-10 rounded-[6px] border border-[var(--kx-line)] bg-[var(--kx-surface)]/90 text-[var(--kx-ink)] hover:border-[var(--kx-oxide)] hover:text-[var(--kx-oxide)] transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={
                  settings.contactLinkedin ||
                  "https://cm.linkedin.com/in/juvenal-sineng-kengni"
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-grid place-items-center w-10 h-10 rounded-[6px] border border-[var(--kx-line)] bg-[var(--kx-surface)]/90 text-[var(--kx-ink)] hover:border-[var(--kx-indigo)] hover:text-[var(--kx-indigo)] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${settings.contactEmail}`}
                className="inline-grid place-items-center w-10 h-10 rounded-[6px] border border-[var(--kx-line)] bg-[var(--kx-surface)]/90 text-[var(--kx-ink)] hover:border-[var(--kx-oxide)] hover:text-[var(--kx-oxide)] transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Quick Production Highlights Strip (Hairline list) */}
        <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[var(--kx-line-strong)] pt-6 lg:pt-0 lg:pl-8 space-y-5">
          <span className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--kx-ink-2)]">
            // ACTIVE_PRODUCTION_NODES
          </span>

          <div className="divide-y divide-[var(--kx-line)] text-xs">
            <button
              type="button"
              onClick={() => onNavigate("systems")}
              className="w-full py-3 flex items-center justify-between text-left hover:text-[var(--kx-oxide)] transition-colors"
            >
              <div>
                <b className="block text-sm">Skipper 360</b>
                <span className="text-[var(--kx-ink-2)]">Rust PTY Security Daemon</span>
              </div>
              <span className="font-mono text-[var(--kx-oxide)]">01 →</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate("systems")}
              className="w-full py-3 flex items-center justify-between text-left hover:text-[var(--kx-oxide)] transition-colors"
            >
              <div>
                <b className="block text-sm">Papyrus (papyrus.tech)</b>
                <span className="text-[var(--kx-ink-2)]">Backend API · Production</span>
              </div>
              <span className="font-mono text-[var(--kx-oxide)]">02 →</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate("systems")}
              className="w-full py-3 flex items-center justify-between text-left hover:text-[var(--kx-oxide)] transition-colors"
            >
              <div>
                <b className="block text-sm">Modulis Profils &amp; Connect</b>
                <span className="text-[var(--kx-ink-2)]">Django 5.2 · NFC &amp; UI</span>
              </div>
              <span className="font-mono text-[var(--kx-oxide)]">03 →</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate("systems")}
              className="w-full py-3 flex items-center justify-between text-left hover:text-[var(--kx-oxide)] transition-colors"
            >
              <div>
                <b className="block text-sm">PawaSupply Score</b>
                <span className="text-[var(--kx-ink-2)]">FinTech Mobile Money</span>
              </div>
              <span className="font-mono text-[var(--kx-oxide)]">04 →</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom 4-Column Hairline Telemetry Metrics */}
      <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-4 pt-5 border-t border-[var(--kx-line-strong)]">
        <div>
          <b className="block text-2xl sm:text-3xl font-extrabold text-[var(--kx-oxide)] kx-tnum">
            {reposCount}+
          </b>
          <span className="text-xs text-[var(--kx-ink-2)]">
            {locale === "fr" ? "Dépôts GitHub publics" : "Public GitHub repos"}
          </span>
        </div>

        <div className="border-l border-[var(--kx-line)] pl-4">
          <b className="block text-2xl sm:text-3xl font-extrabold text-[var(--kx-ink)] kx-tnum">
            {credentialsCount}
          </b>
          <span className="text-xs text-[var(--kx-ink-2)]">
            {locale === "fr"
              ? "Titres Google Cloud, IBM & AWS"
              : "Google Cloud, IBM & AWS certs"}
          </span>
        </div>

        <div className="lg:border-l border-[var(--kx-line)] lg:pl-4">
          <b className="block text-2xl sm:text-3xl font-extrabold text-[var(--kx-ink)] kx-tnum">
            {projectsCount}
          </b>
          <span className="text-xs text-[var(--kx-ink-2)]">
            {locale === "fr" ? "Systèmes documentés" : "Documented systems"}
          </span>
        </div>

        <div className="border-l border-[var(--kx-line)] pl-4">
          <b className="block text-2xl sm:text-3xl font-extrabold text-[var(--kx-indigo)] kx-tnum">
            &lt;10ms
          </b>
          <span className="text-xs text-[var(--kx-ink-2)]">
            {locale === "fr" ? "Latence CLI & moteurs" : "CLI & core latency"}
          </span>
        </div>
      </div>
    </div>
  );
}
