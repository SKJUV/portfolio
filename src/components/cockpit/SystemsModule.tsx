"use client";

import { useState, useRef } from "react";
import { Github, ArrowUpRight, ShieldCheck, Layers } from "lucide-react";
import { useLanguage } from "@/providers/LanguageProvider";
import type { Project, ProjectCategory } from "@/lib/content";

interface SystemsModuleProps {
  projects: Project[];
}

type FilterValue = "all" | ProjectCategory;

export default function SystemsModule({ projects }: SystemsModuleProps) {
  const { locale, td } = useLanguage();
  const [filter, setFilter] = useState<FilterValue>("all");
  const [activeId, setActiveId] = useState<string>(projects[0]?.id || "");
  const stageRef = useRef<HTMLDivElement>(null);

  const filters: { id: FilterValue; labelFr: string; labelEn: string }[] = [
    { id: "all", labelFr: "Tous", labelEn: "All" },
    { id: "production", labelFr: "Production", labelEn: "Production" },
    { id: "systems", labelFr: "Systèmes", labelEn: "Systems" },
    { id: "ai-tools", labelFr: "IA & Outils", labelEn: "AI & Tools" },
    { id: "mobile-desktop", labelFr: "Mobile & Desktop", labelEn: "Mobile & Desktop" },
  ];

  const visibleProjects =
    filter === "all"
      ? projects
      : projects.filter((p) => p.category === filter);

  const currentProject =
    visibleProjects.find((p) => p.id === activeId) ||
    visibleProjects[0] ||
    projects[0];

  const handleFilterChange = (next: FilterValue) => {
    setFilter(next);
    const list =
      next === "all" ? projects : projects.filter((p) => p.category === next);
    if (list.length > 0 && !list.some((p) => p.id === activeId)) {
      setActiveId(list[0].id);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const secPoints = currentProject
    ? locale === "fr"
      ? currentProject.securityPoints
      : currentProject.securityPoints_en || currentProject.securityPoints
    : [];

  return (
    <div className="p-5 sm:p-8 lg:p-10 space-y-8">
      {/* Header + Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-5 border-b border-[var(--kx-line)]">
        <div className="space-y-1.5">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[var(--kx-oxide)]">
            MODULE_01 // SYSTEMS_DOSSIER
          </span>
          <h2 className="kx-h2 text-2xl sm:text-4xl text-[var(--kx-ink)]">
            {locale === "fr" ? "Systèmes livrés, " : "Systems shipped, "}
            <span className="kx-serif-accent text-[var(--kx-indigo)] font-normal">
              {locale === "fr" ? "vue architecturale." : "architectural view."}
            </span>
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {filters.map((f) => {
            const count =
              f.id === "all"
                ? projects.length
                : projects.filter((p) => p.category === f.id).length;
            if (f.id !== "all" && count === 0) return null;
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => handleFilterChange(f.id)}
                className={`min-h-[36px] px-3 py-1 rounded-[6px] text-xs font-mono font-bold transition-all border ${
                  active
                    ? "bg-[var(--kx-oxide)] text-[var(--kx-on-accent)] border-transparent"
                    : "bg-[var(--kx-surface)] text-[var(--kx-ink)] border-[var(--kx-line)] hover:border-[var(--kx-oxide)]"
                }`}
              >
                {locale === "fr" ? f.labelFr : f.labelEn} [{count}]
              </button>
            );
          })}
        </div>
      </div>

      {/* Split-Pane Index (Left) + Live Dossier (Right) */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 divide-y divide-[var(--kx-line)] border-t border-b border-[var(--kx-line-strong)]">
          {visibleProjects.map((project, idx) => {
            const isSelected = currentProject?.id === project.id;
            const num = idx < 9 ? `0${idx + 1}` : `${idx + 1}`;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setActiveId(project.id)}
                className={`w-full text-left py-3.5 px-3 rounded-[6px] transition-all duration-200 flex items-center justify-between gap-4 group ${
                  isSelected
                    ? "bg-[var(--kx-surface-2)] border-l-[3px] border-l-[var(--kx-oxide)] pl-4"
                    : "hover:bg-[var(--kx-surface-2)]/50"
                }`}
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`font-mono text-xs font-bold kx-tnum ${
                        isSelected
                          ? "text-[var(--kx-oxide)]"
                          : "text-[var(--kx-ink-2)]"
                      }`}
                    >
                      {num}
                    </span>
                    <span className="text-sm sm:text-base font-bold tracking-tight text-[var(--kx-ink)] truncate">
                      {td(project.title, project.title_en)}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--kx-ink-2)] truncate pl-7">
                    {td(project.badge, project.badge_en)}
                  </p>
                </div>

                <span
                  className={`font-mono text-xs shrink-0 transition-transform duration-200 ${
                    isSelected
                      ? "text-[var(--kx-oxide)] translate-x-0"
                      : "text-[var(--kx-ink-2)] opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0"
                  }`}
                >
                  →
                </span>
              </button>
            );
          })}
        </div>

        {/* Live Dossier Stage */}
        {currentProject && (
          <div className="lg:col-span-7">
            <div
              key={currentProject.id}
              ref={stageRef}
              onPointerMove={handlePointerMove}
              className="kx-stage-enter kx-halo-stage rounded-xl border border-[var(--kx-line-strong)] bg-[var(--kx-surface)] p-6 sm:p-7 space-y-5"
              style={{ boxShadow: "var(--kx-shadow)" }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--kx-line)]">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="px-2.5 py-0.5 rounded-[4px] bg-[var(--kx-oxide-soft)] text-[var(--kx-oxide)] font-bold">
                    {td(currentProject.badge, currentProject.badge_en)}
                  </span>
                  <span className="text-[var(--kx-ink-2)]">
                    · {currentProject.year || "2026"}
                  </span>
                  {currentProject.role && (
                    <span className="text-[var(--kx-ink-2)]">
                      · {td(currentProject.role, currentProject.role_en)}
                    </span>
                  )}
                </div>

                {currentProject.liveUrl && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[4px] bg-[var(--kx-ok-soft)] text-[var(--kx-ok)] text-[11px] font-mono font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-current" />
                    {currentProject.liveUrl.includes("crates.io")
                      ? "CRATES.IO"
                      : "PRODUCTION"}
                  </span>
                )}
              </div>

              <div className="space-y-2.5">
                <h3 className="kx-h2 text-2xl sm:text-3xl text-[var(--kx-ink)]">
                  {td(currentProject.title, currentProject.title_en)}
                </h3>
                <p className="text-sm font-semibold text-[var(--kx-indigo)]">
                  {td(currentProject.subtitle, currentProject.subtitle_en)}
                </p>
                <p className="text-sm text-[var(--kx-ink-2)] leading-relaxed">
                  {td(
                    currentProject.description,
                    currentProject.description_en
                  )}
                </p>
              </div>

              {(currentProject.architecture ||
                currentProject.architecture_en) && (
                <div className="p-4 rounded-[8px] bg-[var(--kx-surface-2)] border border-[var(--kx-line)] space-y-1.5">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase text-[var(--kx-indigo)]">
                    <Layers className="w-3.5 h-3.5" />
                    <span>
                      {locale === "fr"
                        ? "Architecture Technique"
                        : "System Architecture"}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--kx-ink-2)] leading-relaxed">
                    {td(
                      currentProject.architecture || "",
                      currentProject.architecture_en
                    )}
                  </p>
                </div>
              )}

              {secPoints && secPoints.length > 0 && (
                <div className="p-4 rounded-[8px] bg-[var(--kx-surface-2)] border border-[var(--kx-oxide-border)] space-y-2">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase text-[var(--kx-oxide)]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>
                      {locale === "fr"
                        ? "Contrôles Sécurité & Threat Model"
                        : "Security Posture & Threat Model"}
                    </span>
                  </div>
                  <ul className="space-y-1.5 text-xs font-mono text-[var(--kx-ink)]">
                    {secPoints.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[var(--kx-oxide)] font-bold">
                          →
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--kx-line)]">
                <div className="flex flex-wrap gap-1.5">
                  {currentProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono px-2.5 py-0.5 rounded-[4px] border border-[var(--kx-line)] bg-[var(--kx-bg)] text-[var(--kx-ink-2)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {currentProject.liveUrl && (
                    <a
                      href={currentProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="kx-btn kx-btn--sm kx-chamfer font-mono"
                    >
                      <span>
                        {currentProject.liveUrl.includes("crates.io")
                          ? "CRATES.IO"
                          : locale === "fr"
                          ? "VOIR EN LIGNE"
                          : "LIVE LINK"}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {currentProject.githubUrl && (
                    <a
                      href={currentProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="kx-btn kx-btn--outline kx-btn--sm font-mono"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>SOURCE</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
