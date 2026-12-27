"use client";

import { useState, useEffect, useRef } from "react";
import {
  Compass,
  FolderGit2,
  Layers,
  ShieldCheck,
  Award,
  Send,
} from "lucide-react";
import { useLanguage } from "@/providers/LanguageProvider";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageToggle from "@/components/LanguageToggle";
import OverviewModule, { type ModuleId } from "./cockpit/OverviewModule";
import SystemsModule from "./cockpit/SystemsModule";
import BlueprintModule from "./cockpit/BlueprintModule";
import SecurityModule from "./cockpit/SecurityModule";
import CredentialsModule from "./cockpit/CredentialsModule";
import DispatchModule from "./cockpit/DispatchModule";
import type {
  AboutData,
  Certification,
  CredlyBadge,
  Project,
  SecuritySkill,
  Settings,
  SkillCategory,
} from "@/lib/content";

interface CockpitShellProps {
  settings: Settings;
  about: AboutData;
  projects: Project[];
  skills: SkillCategory[];
  securitySkills: SecuritySkill[];
  certifications: Certification[];
  credlyBadges: CredlyBadge[];
}

export default function CockpitShell({
  settings,
  about,
  projects,
  skills,
  securitySkills,
  certifications,
  credlyBadges,
}: CockpitShellProps) {
  const { locale } = useLanguage();
  const [active, setActive] = useState<ModuleId>("overview");
  const stageScrollRef = useRef<HTMLDivElement>(null);

  const modules: {
    id: ModuleId;
    num: string;
    keyHint: string;
    labelFr: string;
    labelEn: string;
    shortFr: string;
    shortEn: string;
    icon: typeof Compass;
  }[] = [
    {
      id: "overview",
      num: "00",
      keyHint: "1",
      labelFr: "Identité",
      labelEn: "Overview",
      shortFr: "Accueil",
      shortEn: "Home",
      icon: Compass,
    },
    {
      id: "systems",
      num: "01",
      keyHint: "2",
      labelFr: "Systèmes",
      labelEn: "Systems",
      shortFr: "Projets",
      shortEn: "Work",
      icon: FolderGit2,
    },
    {
      id: "blueprint",
      num: "02",
      keyHint: "3",
      labelFr: "Méthode",
      labelEn: "Blueprint",
      shortFr: "Parcours",
      shortEn: "Method",
      icon: Layers,
    },
    {
      id: "seclab",
      num: "03",
      keyHint: "4",
      labelFr: "Security Lab",
      labelEn: "SecLab",
      shortFr: "Sécurité",
      shortEn: "SecLab",
      icon: ShieldCheck,
    },
    {
      id: "credentials",
      num: "04",
      keyHint: "5",
      labelFr: "Stack & Titres",
      labelEn: "Stack & Creds",
      shortFr: "Titres",
      shortEn: "Creds",
      icon: Award,
    },
    {
      id: "dispatch",
      num: "05",
      keyHint: "6",
      labelFr: "Contact",
      labelEn: "Dispatch",
      shortFr: "Contact",
      shortEn: "Contact",
      icon: Send,
    },
  ];

  const navigateTo = (id: ModuleId) => {
    setActive(id);
    if (stageScrollRef.current) {
      stageScrollRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Support keyboard shortcuts 1-6 when not typing in an input/textarea
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const idx = Number(e.key) - 1;
      if (idx >= 0 && idx < modules.length) {
        navigateTo(modules[idx].id);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Support URL hash navigation (#projects, #security-lab, #about, #skills, #certifications, #contact)
  useEffect(() => {
    const syncHash = () => {
      const h = window.location.hash.replace("#", "");
      if (h === "projects") setActive("systems");
      else if (h === "about") setActive("blueprint");
      else if (h === "security-lab") setActive("seclab");
      else if (h === "skills" || h === "certifications") setActive("credentials");
      else if (h === "contact") setActive("dispatch");
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const credentialsCount = certifications.length + credlyBadges.length;
  const currentMeta = modules.find((m) => m.id === active) || modules[0];

  return (
    <div className="min-h-screen lg:h-[100svh] lg:overflow-hidden flex flex-col bg-[var(--kx-bg)] text-[var(--kx-ink)] transition-colors duration-300">
      {/* Top Telemetry Bar */}
      <header className="h-14 shrink-0 border-b border-[var(--kx-line)] bg-[var(--kx-nav-bg)] backdrop-blur-md px-4 lg:px-6 flex items-center justify-between gap-4 z-40">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => navigateTo("overview")}
            className="inline-flex items-center gap-2.5 text-left group"
          >
            <span className="kx-chamfer w-8 h-8 bg-[var(--kx-ink)] text-[var(--kx-bg)] grid place-items-center font-mono text-xs font-extrabold shrink-0 group-hover:bg-[var(--kx-oxide)] group-hover:text-[var(--kx-on-accent)] transition-colors">
              SKJ
            </span>
            <span className="font-bold text-xs sm:text-sm tracking-tight truncate">
              SINENG KENGNI
            </span>
          </button>

          <span className="hidden md:inline-block h-4 w-px bg-[var(--kx-line)]" />

          <span className="hidden md:inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--kx-ink-2)]">
            <span className="text-[var(--kx-oxide)] font-bold">
              MOD_{currentMeta.num}
            </span>
            <span>//</span>
            <span className="uppercase">
              {locale === "fr" ? currentMeta.labelFr : currentMeta.labelEn}
            </span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] border border-[var(--kx-line)] bg-[var(--kx-surface)] font-mono text-[10px] text-[var(--kx-ink-2)]">
            KEYS [1–6]
          </span>

          <LanguageToggle />
          <ThemeToggle />

          <button
            type="button"
            onClick={() => navigateTo("dispatch")}
            className="kx-btn kx-btn--sm kx-chamfer hidden sm:inline-flex font-mono"
          >
            <span>CONTACT</span>
            <span>[↗]</span>
          </button>
        </div>
      </header>

      {/* Main Spatial Cockpit Grid */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row">
        {/* Desktop Left Architectural Rail */}
        <aside
          aria-label="Navigation modules"
          className="hidden lg:flex w-56 shrink-0 border-r border-[var(--kx-line)] bg-[var(--kx-surface-2)]/40 flex-col justify-between p-4"
        >
          <nav className="space-y-1.5">
            {modules.map((mod) => {
              const Icon = mod.icon;
              const isActive = active === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => navigateTo(mod.id)}
                  className={`w-full px-3 py-2.5 rounded-[8px] flex items-center justify-between gap-2 text-left transition-all border ${
                    isActive
                      ? "bg-[var(--kx-surface)] border-[var(--kx-oxide-border)] text-[var(--kx-ink)] shadow-sm"
                      : "border-transparent text-[var(--kx-ink-2)] hover:bg-[var(--kx-surface)]/60 hover:text-[var(--kx-ink)]"
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? "text-[var(--kx-oxide)]" : ""
                      }`}
                    />
                    <span className="text-xs font-bold truncate">
                      {locale === "fr" ? mod.labelFr : mod.labelEn}
                    </span>
                  </span>
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.5 rounded ${
                      isActive
                        ? "bg-[var(--kx-oxide)] text-[var(--kx-on-accent)] font-bold"
                        : "text-[var(--kx-ink-2)]"
                    }`}
                  >
                    {mod.keyHint}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Rail Bottom Status Block */}
          <div className="pt-4 border-t border-[var(--kx-line)] space-y-2 text-[11px] font-mono text-[var(--kx-ink-2)]">
            <div className="flex items-center gap-2 text-[var(--kx-ink)] font-semibold">
              <span className="w-2 h-2 rounded-full bg-[var(--kx-ok)] animate-pulse" />
              <span>YAOUNDÉ · UTC+1</span>
            </div>
            <p className="leading-relaxed">
              {locale === "fr"
                ? "Disponible pour missions & rôles systèmes."
                : "Open for systems & security roles."}
            </p>
          </div>
        </aside>

        {/* Central Dynamic Workspace Stage */}
        <main
          ref={stageScrollRef}
          className="flex-1 min-w-0 lg:overflow-y-auto pb-20 lg:pb-0"
        >
          <div key={active} className="kx-stage-enter min-h-full">
            {active === "overview" && (
              <OverviewModule
                settings={settings}
                about={about}
                projectsCount={projects.length}
                credentialsCount={credentialsCount}
                onNavigate={navigateTo}
              />
            )}
            {active === "systems" && <SystemsModule projects={projects} />}
            {active === "blueprint" && <BlueprintModule data={about} />}
            {active === "seclab" && (
              <SecurityModule
                securitySkills={securitySkills}
                settings={settings}
                credentialsCount={credentialsCount}
              />
            )}
            {active === "credentials" && (
              <CredentialsModule
                skills={skills}
                certifications={certifications}
                credlyBadges={credlyBadges}
                credlyProfileUrl={settings.credlyUrl}
              />
            )}
            {active === "dispatch" && <DispatchModule settings={settings} />}
          </div>
        </main>
      </div>

      {/* Mobile Fixed Bottom App Dock (< 1024px) */}
      <nav
        aria-label="Navigation mobile"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-[var(--kx-line-strong)] bg-[var(--kx-nav-bg)] backdrop-blur-md px-1 py-1.5 grid grid-cols-6 gap-0.5"
      >
        {modules.map((mod) => {
          const Icon = mod.icon;
          const isActive = active === mod.id;
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => navigateTo(mod.id)}
              className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-[6px] transition-colors ${
                isActive
                  ? "bg-[var(--kx-oxide-soft)] text-[var(--kx-oxide)] font-bold"
                  : "text-[var(--kx-ink-2)]"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-[10px] font-mono truncate max-w-full px-0.5">
                {locale === "fr" ? mod.shortFr : mod.shortEn}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
