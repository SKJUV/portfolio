"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Check,
  ChevronDown,
  Code2,
  Copy,
  ExternalLink,
  FolderGit2,
  Github,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import { useLanguage } from "@/providers/LanguageProvider";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageToggle from "@/components/LanguageToggle";
import type {
  AboutData,
  Certification,
  CredlyBadge,
  Project,
  ProjectCategory,
  SecuritySkill,
  Settings,
  SkillCategory,
} from "@/lib/content";

interface ScrollPortfolioProps {
  settings: Settings;
  about: AboutData;
  projects: Project[];
  skills: SkillCategory[];
  securitySkills: SecuritySkill[];
  certifications: Certification[];
  credlyBadges: CredlyBadge[];
}

const CHAPTERS = [
  { id: "hero", num: "00", fr: "Intro", en: "Intro" },
  { id: "identity", num: "01", fr: "Identité", en: "Identity" },
  { id: "systems", num: "02", fr: "Systèmes & CLI", en: "Systems & CLI" },
  { id: "journey", num: "03", fr: "Parcours", en: "Journey" },
  { id: "security", num: "04", fr: "Sécurité & Stack", en: "Security & Stack" },
  { id: "contact", num: "05", fr: "Contact", en: "Contact" },
] as const;

export default function ScrollPortfolio({
  settings,
  about,
  projects,
  skills,
  securitySkills,
  certifications,
  credlyBadges,
}: ScrollPortfolioProps) {
  const { locale } = useLanguage();
  const isFr = locale === "fr";

  const [scrollProgress, setScrollProgress] = useState(0);
  const [heroOffset, setHeroOffset] = useState(0);
  const [activeChapter, setActiveChapter] = useState<string>("hero");
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | ProjectCategory
  >("all");
  const [expandedProject, setExpandedProject] = useState<string | null>(
    "skipper-360"
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);

  // Smooth rAF scroll progress + hero parallax + active chapter tracking
  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      const y = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
      setScrollProgress(progress);
      setHeroOffset(Math.min(y, 900));

      const sections = CHAPTERS.map((c) => document.getElementById(c.id));
      let current = "hero";
      const pivot = window.innerHeight * 0.35;
      for (let i = 0; i < sections.length; i++) {
        const el = sections[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= pivot) {
          current = CHAPTERS[i].id;
        }
      }
      setActiveChapter(current);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Scroll-reveal IntersectionObserver
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -10px 0px" }
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, [selectedCategory]);

  const copyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard blocked in non-HTTPS fallback
    }
  };

  const filteredProjects =
    selectedCategory === "all"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const cliToolsCount = projects.filter((p) => Boolean(p.releaseTag)).length;

  const categories: { id: "all" | ProjectCategory; fr: string; en: string }[] = [
    { id: "all", fr: `Tous (${projects.length})`, en: `All (${projects.length})` },
    { id: "systems", fr: "CLI & Systèmes", en: "CLI & Systems" },
    { id: "ai-tools", fr: "IA & Outils", en: "AI & Tools" },
    { id: "production", fr: "Production", en: "Production" },
    { id: "mobile-desktop", fr: "Mobile & Desktop", en: "Mobile & Desktop" },
  ];

  const pillarIcons: Record<string, typeof ShieldCheck> = {
    ShieldCheck,
    Code2,
    Server,
  };

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[var(--kx-bg)] text-[var(--kx-ink)]">
      {/* Top Scroll Progress Hairline */}
      <div className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[var(--kx-oxide)] via-[#ff9268] to-[var(--kx-indigo)] transition-[width] duration-75"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>

      {/* Floating Glass Header */}
      <header className="fixed top-3 left-1/2 -translate-x-1/2 z-40 w-[min(94vw,1160px)] rounded-2xl border border-[var(--kx-line)] bg-[var(--kx-nav-bg)] backdrop-blur-xl px-4 sm:px-6 py-2.5 shadow-[var(--kx-shadow)] transition-all">
        <div className="flex items-center justify-between gap-4">
          <a
            href="#hero"
            className="flex items-center gap-2.5 font-mono text-xs sm:text-sm font-semibold tracking-tight group"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--kx-oxide)] text-[var(--kx-on-accent)] font-bold text-xs shadow-sm group-hover:scale-105 transition-transform">
              SK
            </span>
            <span className="hidden sm:inline">SKJUV</span>
            <span className="text-[var(--kx-ink-2)] hidden md:inline">
              / {isFr ? "Architecte Systèmes" : "Systems Architect"}
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {CHAPTERS.slice(1).map((ch) => {
              const isActive = activeChapter === ch.id;
              return (
                <a
                  key={ch.id}
                  href={`#${ch.id}`}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    isActive
                      ? "bg-[var(--kx-oxide-soft)] text-[var(--kx-oxide)] border border-[var(--kx-oxide-border)]"
                      : "text-[var(--kx-ink-2)] hover:text-[var(--kx-ink)] hover:bg-[var(--kx-surface-2)] border border-transparent"
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-60 mr-1.5">
                    {ch.num}
                  </span>
                  {isFr ? ch.fr : ch.en}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
            <a
              href={settings.contactGithub || "https://github.com/SKJUV"}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub SKJUV"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--kx-line)] bg-[var(--kx-surface)] hover:border-[var(--kx-oxide)] hover:text-[var(--kx-oxide)] transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Mobile/Tablet Chapter Rail */}
        <nav
          aria-label="Chapter navigation"
          className="flex lg:hidden items-center gap-1 overflow-x-auto pt-2 mt-2 border-t border-[var(--kx-line)] no-scrollbar"
        >
          {CHAPTERS.slice(1).map((ch) => {
            const isActive = activeChapter === ch.id;
            return (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                className={`shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all ${
                  isActive
                    ? "bg-[var(--kx-oxide-soft)] text-[var(--kx-oxide)] border border-[var(--kx-oxide-border)]"
                    : "text-[var(--kx-ink-2)] hover:text-[var(--kx-ink)] border border-transparent"
                }`}
              >
                <span className="font-mono text-[10px] opacity-60 mr-1">
                  {ch.num}
                </span>
                {isFr ? ch.fr : ch.en}
              </a>
            );
          })}
        </nav>
      </header>

      {/* =========================================================
          CHAPTER 00 — FULL-VIEWPORT PARALLAX CINEMATIC HERO
      ========================================================= */}
      <section
        id="hero"
        className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden bg-[#08090c] text-[#f2efe9]"
      >
        {/* Parallax Editorial Artwork */}
        <div
          className="absolute inset-0 will-change-transform"
          style={{
            transform: `translate3d(0, ${heroOffset * 0.28}px, 0) scale(${
              1 + heroOffset * 0.00025
            })`,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/hero-architect.jpg"
            alt="Obsidian monolith with molten oxide prism light — SKJUV Systems Architecture"
            className="h-full w-full object-cover object-center opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08090c] via-[#08090c]/55 to-[#08090c]/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#08090c]/85 via-transparent to-[#08090c]/40" />
        </div>

        {/* Hero Editorial Content */}
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 pt-32 sm:pb-24">
          {/* Status & Coordinates Row */}
          <div className="flex flex-wrap items-center gap-3 mb-8 font-mono text-xs tracking-wider uppercase">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1.5 text-emerald-300 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              {isFr ? "Disponible · Projets & Missions" : "Available · Projects & Roles"}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-white/75 backdrop-blur-md">
              <MapPin className="w-3.5 h-3.5 text-[#ff6338]" />
              Yaoundé, CM · 3.8480° N, 11.5021° E
            </span>
          </div>

          {/* Monumental Display Identity */}
          <h1 className="kx-display text-[clamp(2.75rem,8vw,6.75rem)] tracking-[-0.045em] leading-[0.92] text-white">
            SINENG KENGNI
            <span className="block font-serif italic font-normal text-[#ff6338] text-[clamp(3rem,8.6vw,7.25rem)] leading-[0.95] mt-1">
              Juvenal <span className="text-white/35 not-italic font-mono text-[0.3em] align-middle ml-2">// SKJUV</span>
            </span>
          </h1>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <p className="text-lg sm:text-xl text-white/85 leading-relaxed max-w-2xl">
                {isFr
                  ? settings.heroDescription
                  : settings.heroDescription_en || settings.heroDescription}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#systems"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#ff6338] px-6 py-3.5 text-sm font-semibold text-[#0b0d11] hover:bg-[#ff7751] transition-all shadow-lg shadow-[#ff6338]/20"
                >
                  {isFr ? "Explorer mes outils & systèmes" : "Explore my tools & systems"}
                  <ArrowDown className="w-4 h-4" />
                </a>
                <a
                  href={settings.contactGithub || "https://github.com/SKJUV"}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 backdrop-blur-md px-5 py-3.5 text-sm font-medium text-white hover:border-[#ff6338] hover:text-[#ff6338] transition-all"
                >
                  <Github className="w-4 h-4" />
                  github.com/SKJUV
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Quick Telemetry Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-black/50 backdrop-blur-xl p-5 font-mono text-xs space-y-3">
                <div className="flex items-center justify-between text-white/50 pb-2 border-b border-white/10">
                  <span className="flex items-center gap-2">
                    <Terminal className="w-3.5 h-3.5 text-[#ff6338]" />
                    skjuv@yaounde ~ latest-releases
                  </span>
                  <span className="text-emerald-400">ONLINE</span>
                </div>
                <div className="space-y-1.5 text-white/85">
                  <div className="flex items-center justify-between">
                    <span>skipper-360</span>
                    <span className="text-[#ff6338]">v0.3.0 · Rust PTY</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>api-quick</span>
                    <span className="text-[#7b96ff]">v1.2.0 · TS CLI</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>glyph-animator</span>
                    <span className="text-emerald-400">v1.0.0 · GPU/AI</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>proc-local & egova-cli</span>
                    <span className="text-white/60">v1.0.0 · Python</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          CHAPTER 01 — STICKY SPLIT-SCREEN IDENTITY & MANIFESTO
      ========================================================= */}
      <section
        id="identity"
        className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Editorial Frame */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--kx-oxide)]">
              01 — {isFr ? "Identité & Posture" : "Identity & Posture"}
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-[var(--kx-line)] bg-[#0b0d11] shadow-[var(--kx-shadow)] group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/systems-rust.jpg"
                alt="Precision titanium mechanical core representing Rust systems architecture"
                className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <div className="font-mono text-[11px] uppercase tracking-widest text-[#ff6338] mb-1">
                  ICT4D · Université de Yaoundé 1
                </div>
                <div className="text-lg font-bold">
                  {isFr
                    ? "Ingénierie Systèmes, Sécurité & Impact Terrain"
                    : "Systems Engineering, Security & Field Impact"}
                </div>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl border border-[var(--kx-line)] bg-[var(--kx-surface)] p-4">
                <div className="text-2xl font-extrabold text-[var(--kx-oxide)]">
                  {cliToolsCount}+
                </div>
                <div className="text-xs text-[var(--kx-ink-2)] mt-1">
                  {isFr ? "Outils CLI" : "CLI Tools"}
                </div>
              </div>
              <div className="rounded-2xl border border-[var(--kx-line)] bg-[var(--kx-surface)] p-4">
                <div className="text-2xl font-extrabold">
                  {settings.githubReposCount || 56}+
                </div>
                <div className="text-xs text-[var(--kx-ink-2)] mt-1">
                  {isFr ? "Dépôts Git" : "Git Repos"}
                </div>
              </div>
              <div className="rounded-2xl border border-[var(--kx-line)] bg-[var(--kx-surface)] p-4">
                <div className="text-2xl font-extrabold text-[var(--kx-indigo)]">
                  0-Trust
                </div>
                <div className="text-xs text-[var(--kx-ink-2)] mt-1">
                  {isFr ? "Posture" : "Posture"}
                </div>
              </div>
            </div>

            {/* Communities */}
            {about.communities && (
              <div className="flex flex-wrap gap-2">
                {about.communities.map((comm) => (
                  <span
                    key={comm}
                    className="rounded-full border border-[var(--kx-line)] bg-[var(--kx-surface)] px-3 py-1 text-xs font-medium text-[var(--kx-ink-2)]"
                  >
                    {comm}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Scrolling Manifesto & Pillars */}
          <div className="lg:col-span-7 space-y-12">
            <blockquote
              data-reveal
              className="kx-reveal font-serif italic text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.08] tracking-tight text-[var(--kx-ink)]"
            >
              “{isFr ? about.manifesto?.fr : about.manifesto?.en}”
            </blockquote>

            <p
              data-reveal
              className="kx-reveal text-lg leading-relaxed text-[var(--kx-ink-2)]"
            >
              {isFr ? about.bio.fr : about.bio.en}
            </p>

            {/* 3 Architectural Pillars */}
            <div className="space-y-4">
              {about.pillars?.map((pillar, idx) => {
                const Icon = pillarIcons[pillar.icon] || ShieldCheck;
                return (
                  <div
                    key={pillar.title}
                    data-reveal
                    style={{ transitionDelay: `${idx * 90}ms` }}
                    className="kx-reveal group rounded-2xl border border-[var(--kx-line)] bg-[var(--kx-surface)] p-6 hover:border-[var(--kx-oxide-border)] transition-all shadow-[var(--kx-shadow)]"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--kx-oxide-soft)] text-[var(--kx-oxide)] border border-[var(--kx-oxide-border)]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs text-[var(--kx-oxide)]">
                            {pillar.index || `0${idx + 1}`}
                          </span>
                          <h3 className="text-lg font-bold">
                            {isFr ? pillar.title : pillar.title_en || pillar.title}
                          </h3>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--kx-ink-2)]">
                          {isFr
                            ? pillar.summary
                            : pillar.summary_en || pillar.summary}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          CHAPTER 02 — FLAGSHIP CLI & PRODUCTION SYSTEMS SHOWCASE
      ========================================================= */}
      <section
        id="systems"
        className="relative border-t border-[var(--kx-line)] bg-[var(--kx-surface-2)]/40 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--kx-oxide)] mb-3">
                02 — {isFr ? "Outils CLI & Systèmes Livrés" : "Shipped CLI Tools & Systems"}
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                {isFr ? "Ingénierie en " : "Engineering in "}
                <span className="font-serif italic font-normal text-[var(--kx-oxide)]">
                  {isFr ? "production." : "production."}
                </span>
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all border ${
                      active
                        ? "bg-[var(--kx-oxide)] text-[var(--kx-on-accent)] border-[var(--kx-oxide)] shadow-sm"
                        : "bg-[var(--kx-surface)] text-[var(--kx-ink-2)] border-[var(--kx-line)] hover:border-[var(--kx-oxide-border)] hover:text-[var(--kx-ink)]"
                    }`}
                  >
                    {isFr ? cat.fr : cat.en}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project, idx) => {
              const isFeatured = project.featured || project.id === "skipper-360";
              const isExpanded = expandedProject === project.id;
              const points = isFr
                ? project.securityPoints
                : project.securityPoints_en || project.securityPoints;

              return (
                <article
                  key={project.id}
                  data-reveal
                  style={{ transitionDelay: `${(idx % 4) * 70}ms` }}
                  className={`kx-reveal flex flex-col justify-between rounded-3xl border border-[var(--kx-line)] bg-[var(--kx-surface)] p-6 sm:p-7 shadow-[var(--kx-shadow)] hover:border-[var(--kx-oxide-border)] transition-all ${
                    isFeatured && selectedCategory === "all"
                      ? "md:col-span-2"
                      : ""
                  }`}
                >
                  <div>
                    {/* Top Meta Row */}
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-[var(--kx-oxide-border)] bg-[var(--kx-oxide-soft)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--kx-oxide)]">
                          {isFr ? project.badge : project.badge_en || project.badge}
                        </span>
                        {project.releaseTag && (
                          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-500">
                            {project.releaseTag}
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-xs text-[var(--kx-ink-2)]">
                        {project.year || "2026"}
                      </span>
                    </div>

                    {/* Title & Subtitle */}
                    <h3 className="text-2xl font-extrabold tracking-tight">
                      {isFr ? project.title : project.title_en || project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[var(--kx-oxide)]">
                      {isFr
                        ? project.subtitle
                        : project.subtitle_en || project.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--kx-ink-2)]">
                      {isFr
                        ? project.description
                        : project.description_en || project.description}
                    </p>

                    {/* Copyable CLI Install Command */}
                    {project.installCmd && (
                      <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-[var(--kx-line)] bg-[var(--kx-bg)] px-3.5 py-2.5 font-mono text-xs">
                        <div className="flex items-center gap-2 overflow-x-auto">
                          <span className="text-[var(--kx-oxide)] select-none">$</span>
                          <code className="whitespace-nowrap text-[var(--kx-ink)]">
                            {project.installCmd}
                          </code>
                        </div>
                        <button
                          type="button"
                          onClick={() => copyText(project.id, project.installCmd!)}
                          aria-label="Copy install command"
                          className="shrink-0 rounded-lg p-1.5 text-[var(--kx-ink-2)] hover:text-[var(--kx-oxide)] hover:bg-[var(--kx-surface-2)] transition-colors"
                        >
                          {copiedId === project.id ? (
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    )}

                    {/* Tech Stack */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg bg-[var(--kx-surface-2)] px-2.5 py-1 font-mono text-[11px] text-[var(--kx-ink-2)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Expandable Security & Architecture Details */}
                    {(points?.length > 0 || project.architecture) && (
                      <div className="mt-4">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedProject(isExpanded ? null : project.id)
                          }
                          className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--kx-ink-2)] hover:text-[var(--kx-oxide)] transition-colors"
                        >
                          <Lock className="w-3.5 h-3.5" />
                          {isFr
                            ? "Architecture & Sécurité"
                            : "Architecture & Security"}
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        {isExpanded && (
                          <div className="mt-3 rounded-2xl border border-[var(--kx-line)] bg-[var(--kx-bg)]/80 p-4 space-y-2.5 text-xs">
                            {project.architecture && (
                              <p className="text-[var(--kx-ink-2)] leading-relaxed">
                                <strong className="text-[var(--kx-ink)]">
                                  {isFr ? "Architecture : " : "Architecture: "}
                                </strong>
                                {isFr
                                  ? project.architecture
                                  : project.architecture_en || project.architecture}
                              </p>
                            )}
                            {points?.length > 0 && (
                              <ul className="space-y-1.5">
                                {points.map((pt) => (
                                  <li
                                    key={pt}
                                    className="flex items-start gap-2 text-[var(--kx-ink-2)]"
                                  >
                                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                                    <span>{pt}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Card Footer Links */}
                  <div className="mt-6 pt-4 border-t border-[var(--kx-line)] flex items-center justify-between gap-3">
                    <span className="text-xs text-[var(--kx-ink-2)]">
                      {isFr ? project.role : project.role_en || project.role}
                    </span>
                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--kx-line)] px-3 py-1.5 text-xs font-semibold hover:border-[var(--kx-oxide)] hover:text-[var(--kx-oxide)] transition-colors"
                        >
                          <FolderGit2 className="w-3.5 h-3.5" />
                          Code
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--kx-ink)] text-[var(--kx-bg)] px-3 py-1.5 text-xs font-semibold hover:bg-[var(--kx-oxide)] hover:text-[var(--kx-on-accent)] transition-colors"
                        >
                          {project.liveUrl.includes("/releases/") ? "Release" : "Live"}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          VISUAL INTERLUDE — LOCAL AI & CREATIVE SYSTEMS BANNER
      ========================================================= */}
      <section className="relative overflow-hidden bg-[#06070a] text-white py-24 sm:py-32">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/ai-glyphs.jpg"
            alt="Luminous 3D neural glass lattice representing local AI agents and glyph shaders"
            className="h-full w-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#06070a] via-transparent to-[#06070a]" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 backdrop-blur-md px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-[#ff6338] mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            {isFr ? "IA Locale · Zéro Fuite Cloud" : "Local-First AI · Zero Cloud Leakage"}
          </div>
          <h2 className="font-serif italic text-[clamp(2.2rem,5.5vw,4.25rem)] leading-[1.08] tracking-tight">
            {isFr
              ? "Du démon Rust bas niveau aux agents IA locaux et shaders GPU."
              : "From low-level Rust daemons to local AI agents and GPU shaders."}
          </h2>
          <p className="mt-5 mx-auto max-w-2xl text-base sm:text-lg text-white/75">
            {isFr
              ? "Chaque outil que je conçois privilégie la vitesse d'exécution, la souveraineté des données et la reproductibilité CI/CD."
              : "Every tool I craft prioritizes execution speed, data sovereignty, and reproducible CI/CD delivery."}
          </p>
        </div>
      </section>

      {/* =========================================================
          CHAPTER 03 — JOURNEY & FIELD IMPACT TIMELINE
      ========================================================= */}
      <section
        id="journey"
        className="mx-auto max-w-6xl px-6 py-24 sm:py-32"
      >
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--kx-oxide)] mb-3">
          03 — {isFr ? "Parcours & Contributions" : "Journey & Contributions"}
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-14">
          {isFr ? "Expériences " : "Field "}
          <span className="font-serif italic font-normal text-[var(--kx-oxide)]">
            {isFr ? "terrain." : "experience."}
          </span>
        </h2>

        <div className="space-y-6">
          {about.experiences?.map((exp, idx) => (
            <div
              key={exp.id}
              data-reveal
              style={{ transitionDelay: `${idx * 80}ms` }}
              className="kx-reveal grid grid-cols-1 md:grid-cols-12 gap-4 rounded-3xl border border-[var(--kx-line)] bg-[var(--kx-surface)] p-6 sm:p-7 hover:border-[var(--kx-oxide-border)] transition-all shadow-[var(--kx-shadow)]"
            >
              <div className="md:col-span-3 font-mono text-xs text-[var(--kx-oxide)] uppercase tracking-wider">
                {exp.period}
                <div className="mt-1 text-[var(--kx-ink-2)]">{exp.type}</div>
              </div>
              <div className="md:col-span-9">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xl font-bold">{exp.organization}</h3>
                  {exp.url && (
                    <a
                      href={exp.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-[var(--kx-ink-2)] hover:text-[var(--kx-oxide)]"
                    >
                      {isFr ? "Voir" : "Visit"}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
                <div className="text-sm font-semibold text-[var(--kx-indigo)] mt-0.5">
                  {isFr ? exp.role : exp.role_en || exp.role}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[var(--kx-ink-2)]">
                  {isFr ? exp.summary : exp.summary_en || exp.summary}
                </p>
                {exp.tags && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {exp.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-lg bg-[var(--kx-surface-2)] px-2.5 py-1 font-mono text-[11px] text-[var(--kx-ink-2)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================
          CHAPTER 04 — SECURITY LAB, STACK & CREDENTIALS
      ========================================================= */}
      <section
        id="security"
        className="border-t border-[var(--kx-line)] bg-[var(--kx-surface-2)]/40 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-6xl px-6 space-y-20">
          {/* Security Lab */}
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--kx-oxide)] mb-3">
              04 — Security Lab & Zero-Trust
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-10">
              {isFr ? "Sécurité " : "Security "}
              <span className="font-serif italic font-normal text-[var(--kx-oxide)]">
                {isFr ? "par conception." : "by design."}
              </span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {securitySkills.map((sec, idx) => (
                <div
                  key={sec.title}
                  data-reveal
                  style={{ transitionDelay: `${idx * 60}ms` }}
                  className="kx-reveal rounded-2xl border border-[var(--kx-line)] bg-[var(--kx-surface)] p-6 shadow-[var(--kx-shadow)]"
                >
                  <ShieldCheck className="w-5 h-5 text-[var(--kx-oxide)] mb-3" />
                  <h3 className="font-bold text-base">
                    {isFr ? sec.title : sec.title_en || sec.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--kx-ink-2)]">
                    {isFr
                      ? sec.description
                      : sec.description_en || sec.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {sec.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-[var(--kx-oxide-soft)] text-[var(--kx-oxide)] px-2 py-0.5 font-mono text-[10px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stack Matrix */}
          <div>
            <h3 className="text-2xl font-extrabold tracking-tight mb-6">
              {isFr ? "Arsenal Technique" : "Technical Arsenal"}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {skills.map((cat) => (
                <div
                  key={cat.title}
                  data-reveal
                  className="kx-reveal rounded-2xl border border-[var(--kx-line)] bg-[var(--kx-surface)] p-5"
                >
                  <h4 className="font-bold text-sm mb-3">
                    {isFr ? cat.title : cat.title_en || cat.title}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg bg-[var(--kx-surface-2)] px-2.5 py-1 font-mono text-[11px] text-[var(--kx-ink-2)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Credentials & Credly Badges */}
          {(credlyBadges.length > 0 || certifications.length > 0) && (
            <div>
              <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
                <h3 className="text-2xl font-extrabold tracking-tight flex items-center gap-2">
                  <Award className="w-5 h-5 text-[var(--kx-oxide)]" />
                  {isFr ? "Certifications & Badges Vérifiés" : "Verified Certifications & Badges"}
                </h3>
                {settings.credlyUrl && (
                  <a
                    href={settings.credlyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-xs text-[var(--kx-oxide)] hover:underline inline-flex items-center gap-1"
                  >
                    Credly Profile <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {credlyBadges.map((badge) => (
                  <a
                    key={badge.id}
                    href={badge.badgeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-4 rounded-2xl border border-[var(--kx-line)] bg-[var(--kx-surface)] p-4 hover:border-[var(--kx-oxide-border)] transition-all"
                  >
                    {badge.imageUrl && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={badge.imageUrl}
                        alt={badge.title}
                        className="h-12 w-12 rounded-xl object-contain shrink-0"
                      />
                    )}
                    <div className="min-w-0">
                      <div className="text-sm font-bold truncate">
                        {isFr ? badge.title : badge.title_en || badge.title}
                      </div>
                      <div className="text-xs text-[var(--kx-ink-2)]">
                        {badge.issuer} · {badge.date}
                      </div>
                    </div>
                  </a>
                ))}

                {certifications.slice(0, 6).map((cert) => (
                  <a
                    key={cert.id || cert.name}
                    href={cert.verificationUrl || cert.url || "#security"}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-col justify-between rounded-2xl border border-[var(--kx-line)] bg-[var(--kx-surface)] p-4 hover:border-[var(--kx-oxide-border)] transition-all"
                  >
                    <div className="text-sm font-bold leading-snug">
                      {isFr ? cert.name : cert.name_en || cert.name}
                    </div>
                    <div className="mt-2 flex items-center justify-between text-xs text-[var(--kx-ink-2)] font-mono">
                      <span>{cert.platform}</span>
                      <span>{cert.date}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =========================================================
          CHAPTER 05 — MONUMENTAL CONTACT DISPATCH & FOOTER
      ========================================================= */}
      <footer
        id="contact"
        className="relative border-t border-[var(--kx-line)] bg-[var(--kx-bg)] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--kx-oxide)] mb-4">
            05 — {isFr ? "Contact Direct" : "Direct Dispatch"}
          </div>
          <h2 className="kx-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.96] max-w-4xl">
            {isFr ? "Construisons un système " : "Let's engineer something "}
            <span className="font-serif italic font-normal text-[var(--kx-oxide)]">
              {isFr ? "solide." : "built to last."}
            </span>
          </h2>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${settings.contactEmail}`}
              className="inline-flex items-center gap-2.5 rounded-2xl bg-[var(--kx-oxide)] px-6 py-4 text-sm font-bold text-[var(--kx-on-accent)] hover:opacity-90 transition-opacity"
            >
              <Mail className="w-4 h-4" />
              {settings.contactEmail}
            </a>

            <button
              type="button"
              onClick={() => copyText("email", settings.contactEmail)}
              className="inline-flex items-center gap-2 rounded-2xl border border-[var(--kx-line)] bg-[var(--kx-surface)] px-5 py-4 text-sm font-semibold hover:border-[var(--kx-oxide)] transition-colors"
            >
              {copiedId === "email" ? (
                <>
                  <Check className="w-4 h-4 text-emerald-500" />
                  {isFr ? "Copié !" : "Copied!"}
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  {isFr ? "Copier l'email" : "Copy email"}
                </>
              )}
            </button>

            {settings.contactGithub && (
              <a
                href={settings.contactGithub}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-[var(--kx-line)] bg-[var(--kx-surface)] px-5 py-4 text-sm font-semibold hover:border-[var(--kx-oxide)] transition-colors"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
            )}

            {settings.contactLinkedin && (
              <a
                href={settings.contactLinkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-[var(--kx-line)] bg-[var(--kx-surface)] px-5 py-4 text-sm font-semibold hover:border-[var(--kx-oxide)] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
            )}
          </div>

          <div className="mt-16 pt-8 border-t border-[var(--kx-line)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--kx-ink-2)] font-mono">
            <div>
              {isFr
                ? settings.footerText || "© 2026 SINENG KENGNI Juvenal (SKJUV)"
                : settings.footerText_en || "© 2026 SINENG KENGNI Juvenal (SKJUV)"}
            </div>
            <div>Yaoundé, Cameroon · Next.js 15 · Built with Precision</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
