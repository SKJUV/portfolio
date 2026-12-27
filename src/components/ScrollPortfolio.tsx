"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Award,
  Check,
  ChevronDown,
  Code2,
  Copy,
  Cpu,
  ExternalLink,
  Github,
  KeyRound,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  Send,
  Server,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Terminal,
  Boxes,
  Cloud,
  Database,
} from "lucide-react";
import { useLanguage } from "@/providers/LanguageProvider";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageToggle from "@/components/LanguageToggle";
import type {
  AboutData,
  Certification,
  CredlyBadge,
  Project,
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
  { id: "hero", num: "00", fr: "Signal", en: "Signal" },
  { id: "identity", num: "01", fr: "Identité", en: "Identity" },
  { id: "cli", num: "02", fr: "CLI & Outils", en: "CLI & Tools" },
  { id: "production", num: "03", fr: "Production", en: "Production" },
  { id: "security", num: "04", fr: "Sécurité", en: "Security" },
  { id: "contact", num: "05", fr: "Contact", en: "Contact" },
] as const;

const TERMINAL_PRESETS = [
  {
    id: "skipper-360",
    label: "skipper-360",
    tag: "v0.3.0",
    cmd: "gh release download v0.3.0 -R SKJUV/skipper-360",
    output: "✓ Rust PTY daemon · askpass · explicit grant · Zeroize RAM",
  },
  {
    id: "api-quick",
    label: "api-quick",
    tag: "v1.2.0",
    cmd: "npx @skjuve/api-quick sniff --write api-quick.collection.json",
    output: "✓ Static route discovery (Express / Nest / FastAPI) · CI runner",
  },
  {
    id: "glyph-animator",
    label: "glyph-animator",
    tag: "v1.0.0",
    cmd: "pip install git+https://github.com/SKJUV/glyph-animator.git",
    output: "✓ ModernGL 3D glyph shaders · ONNX Depth AI · Local Web Studio",
  },
  {
    id: "egova-cli",
    label: "egova-cli",
    tag: "v1.0.1",
    cmd: "pip install git+https://github.com/SKJUV/egova-cli.git && egova --stats",
    output: "✓ 43 legal texts · 836 indexed Cameroon ICT articles · 0 deps",
  },
] as const;

function renderIcon(name?: string, className = "w-5 h-5") {
  switch (name) {
    case "ShieldCheck":
      return <ShieldCheck className={className} />;
    case "Code2":
      return <Code2 className={className} />;
    case "Server":
      return <Server className={className} />;
    case "Cpu":
      return <Cpu className={className} />;
    case "Sparkles":
      return <Sparkles className={className} />;
    case "KeyRound":
      return <KeyRound className={className} />;
    case "Boxes":
      return <Boxes className={className} />;
    case "Cloud":
      return <Cloud className={className} />;
    case "Database":
      return <Database className={className} />;
    case "ShieldAlert":
      return <ShieldAlert className={className} />;
    default:
      return <Terminal className={className} />;
  }
}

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
  const [heroScrollY, setHeroScrollY] = useState(0);
  const [activeChapter, setActiveChapter] = useState<string>("hero");
  const [activePreset, setActivePreset] = useState<string>("skipper-360");
  const [expandedProject, setExpandedProject] = useState<string | null>(null);
  const [prodFilter, setProdFilter] = useState<"all" | "production" | "mobile-desktop">("all");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Contact form state
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formSubject, setFormSubject] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const heroStageRef = useRef<HTMLElement>(null);

  // Smooth rAF scroll progress + parallax + chapter tracking
  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const y = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0
      );
      setHeroScrollY(Math.min(y, 900));

      const pivot = window.innerHeight * 0.36;
      let current = "hero";
      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el && el.getBoundingClientRect().top <= pivot) {
          current = ch.id;
        }
      }
      setActiveChapter(current);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Scroll-driven reveal choreography
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>("[data-sj-reveal]");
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
  }, [prodFilter]);

  const handleHeroPointer = (e: React.PointerEvent<HTMLElement>) => {
    const el = heroStageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const copyToClipboard = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formEmail.trim() || !formMessage.trim()) return;
    setFormStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formName.trim(),
          email: formEmail.trim(),
          subject: formSubject.trim() || "Portfolio Inquiry",
          message: formMessage.trim(),
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setFormStatus("sent");
      setFormName("");
      setFormEmail("");
      setFormSubject("");
      setFormMessage("");
    } catch {
      setFormStatus("error");
    }
  };

  // Curated project groups
  const skipperProject = projects.find((p) => p.id === "skipper-360");
  const apiQuickProject = projects.find((p) => p.id === "api-quick");
  const glyphProject = projects.find((p) => p.id === "glyph-animator");

  const secondaryCliProjects = projects.filter((p) =>
    ["proc-local", "scrap-pdf", "egova-cli", "localmind", "bethere"].includes(
      p.id
    )
  );

  const productionProjects = projects.filter((p) => {
    const isProdGroup =
      p.category === "production" || p.category === "mobile-desktop";
    if (!isProdGroup) return false;
    if (prodFilter === "all") return true;
    return p.category === prodFilter;
  });

  const currentPreset =
    TERMINAL_PRESETS.find((t) => t.id === activePreset) || TERMINAL_PRESETS[0];

  const cliReleasesCount = projects.filter((p) => Boolean(p.releaseTag)).length;

  return (
    <div className="min-h-screen bg-[var(--sj-bg)] text-[var(--sj-ink)] selection:bg-[var(--sj-emerald)] selection:text-[var(--sj-on-accent)]">
      {/* =========================================================
          TOP SIGNAL PROGRESS BAR
          ========================================================= */}
      <div className="fixed top-0 left-0 right-0 z-50 h-[2.5px] bg-transparent pointer-events-none">
        <div
          className="h-full origin-left transition-transform duration-75"
          style={{
            background: "var(--sj-gradient)",
            transform: `scaleX(${scrollProgress})`,
          }}
        />
      </div>

      {/* =========================================================
          FLOATING GLASS NAVIGATION BAR (SJ EMBLEM + CHAPTERS)
          ========================================================= */}
      <header className="fixed top-3 left-0 right-0 z-40 px-3 sm:px-6 pointer-events-none">
        <div className="mx-auto max-w-6xl pointer-events-auto rounded-2xl border border-[var(--sj-line)] bg-[var(--sj-nav-bg)] backdrop-blur-xl shadow-lg">
          <div className="flex items-center justify-between gap-3 px-3.5 sm:px-5 h-14">
            {/* SJ Monogram */}
            <a
              href="#hero"
              className="flex items-center gap-2.5 group shrink-0"
              aria-label="SINENG KENGNI Juvenal — Home"
            >
              <img
                src="/icon.svg"
                alt="SJ Emblem"
                className="w-8 h-8 rounded-lg shadow-sm ring-1 ring-white/10 group-hover:scale-105 transition-transform"
              />
              <div className="flex flex-col leading-none">
                <span className="font-bold text-sm tracking-tight">
                  SINENG <span className="sj-text-gradient">JUVENAL</span>
                </span>
                <span className="text-[10px] font-mono text-[var(--sj-ink-2)] tracking-widest uppercase">
                  SKJUV · ARCHITECT
                </span>
              </div>
            </a>

            {/* Desktop Chapter Rail */}
            <nav
              aria-label="Chapters"
              className="hidden lg:flex items-center gap-1"
            >
              {CHAPTERS.map((ch) => {
                const isActive = activeChapter === ch.id;
                return (
                  <a
                    key={ch.id}
                    href={`#${ch.id}`}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                      isActive
                        ? "bg-[var(--sj-emerald-soft)] text-[var(--sj-emerald)] font-semibold border border-[var(--sj-emerald)]/30"
                        : "text-[var(--sj-ink-2)] hover:text-[var(--sj-ink)] hover:bg-[var(--sj-surface-2)]/60 border border-transparent"
                    }`}
                  >
                    <span className="opacity-50 mr-1">{ch.num}</span>
                    {isFr ? ch.fr : ch.en}
                  </a>
                );
              })}
            </nav>

            {/* Right Controls */}
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={settings.contactGithub || "https://github.com/SKJUV"}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-grid place-items-center w-9 h-9 rounded-lg border border-[var(--sj-line)] bg-[var(--sj-surface)] text-[var(--sj-ink)] hover:border-[var(--sj-cyan)] hover:text-[var(--sj-cyan)] transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <LanguageToggle />
              <ThemeToggle />
            </div>
          </div>

          {/* Mobile / Tablet Compact Chapter Rail */}
          <nav
            aria-label="Mobile chapters"
            className="flex lg:hidden items-center gap-1 overflow-x-auto px-3 pb-2.5 pt-0.5 no-scrollbar border-t border-[var(--sj-line)]/60"
          >
            {CHAPTERS.map((ch) => {
              const isActive = activeChapter === ch.id;
              return (
                <a
                  key={ch.id}
                  href={`#${ch.id}`}
                  className={`shrink-0 px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors ${
                    isActive
                      ? "bg-[var(--sj-emerald-soft)] text-[var(--sj-emerald)] font-semibold"
                      : "text-[var(--sj-ink-2)]"
                  }`}
                >
                  {ch.num}·{isFr ? ch.fr : ch.en}
                </a>
              );
            })}
          </nav>
        </div>
      </header>

      {/* =========================================================
          CHAPTER 00 — CINEMATIC SIGNAL HERO
          ========================================================= */}
      <section
        id="hero"
        ref={heroStageRef}
        onPointerMove={handleHeroPointer}
        className="sj-aurora-stage sj-grid-bg relative min-h-[100svh] flex items-center pt-32 lg:pt-28 pb-16 overflow-hidden"
      >
        {/* Ambient Emerald & Cyan Backlight Orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -left-24 w-[480px] h-[480px] rounded-full blur-[120px] opacity-20 dark:opacity-25"
          style={{ background: "#22c55e" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 -right-32 w-[520px] h-[520px] rounded-full blur-[130px] opacity-15 dark:opacity-25"
          style={{ background: "#06b6d4" }}
        />

        <div className="relative z-10 mx-auto max-w-6xl w-full px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Editorial Identity */}
            <div className="lg:col-span-7 space-y-6">
              {/* Availability & Location Signal Pill */}
              <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[var(--sj-line)] bg-[var(--sj-surface)]/80 backdrop-blur-md text-xs font-mono">
                <span className="w-2 h-2 rounded-full bg-[var(--sj-emerald)] sj-live-dot" />
                <span className="text-[var(--sj-emerald)] font-semibold">
                  {isFr ? "DISPONIBLE" : "AVAILABLE"}
                </span>
                <span className="opacity-30">|</span>
                <span className="text-[var(--sj-ink-2)] flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[var(--sj-cyan)]" />
                  Yaoundé, CM · Remote
                </span>
              </div>

              {/* Main Display Title */}
              <div className="space-y-3">
                <h1 className="sj-display text-4xl sm:text-6xl xl:text-[4.25rem]">
                  <span className="block text-[var(--sj-ink)]">
                    SINENG KENGNI
                  </span>
                  <span className="block sj-text-gradient">Juvenal</span>
                </h1>
                <p className="font-mono text-sm sm:text-base text-[var(--sj-cyan)] tracking-tight">
                  {">_"}{" "}
                  {isFr
                    ? settings.heroSubtitle
                    : settings.heroSubtitle_en || settings.heroSubtitle}
                </p>
              </div>

              {/* Positioning Copy */}
              <p className="text-base sm:text-lg text-[var(--sj-ink-2)] max-w-xl leading-relaxed">
                {isFr
                  ? settings.heroDescription
                  : settings.heroDescription_en || settings.heroDescription}
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a href="#cli" className="sj-btn">
                  <Terminal className="w-4 h-4" />
                  {isFr ? "Explorer l'Écosystème CLI" : "Explore CLI Ecosystem"}
                  <ArrowDown className="w-4 h-4" />
                </a>
                <a href="#contact" className="sj-btn sj-btn--ghost">
                  <Mail className="w-4 h-4" />
                  {isFr ? "Démarrer un Projet" : "Start a Project"}
                </a>
              </div>

              {/* Interactive Live CLI Quick-Install Bar */}
              <div className="sj-frame p-3.5 sm:p-4 max-w-xl bg-[var(--sj-surface)]/90 backdrop-blur-md">
                <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[var(--sj-line)]">
                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                    {TERMINAL_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setActivePreset(preset.id)}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors shrink-0 ${
                          activePreset === preset.id
                            ? "bg-[var(--sj-emerald-soft)] text-[var(--sj-emerald)] font-semibold border border-[var(--sj-emerald)]/30"
                            : "text-[var(--sj-ink-2)] hover:text-[var(--sj-ink)]"
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--sj-cyan-soft)] text-[var(--sj-cyan)] shrink-0">
                    {currentPreset.tag}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 font-mono text-xs sm:text-[13px]">
                  <div className="truncate">
                    <span className="text-[var(--sj-emerald)] mr-2">$</span>
                    <span className="text-[var(--sj-ink)]">
                      {currentPreset.cmd}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      copyToClipboard(`hero-${currentPreset.id}`, currentPreset.cmd)
                    }
                    className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[var(--sj-line)] bg-[var(--sj-surface-2)] text-[11px] hover:border-[var(--sj-cyan)] hover:text-[var(--sj-cyan)] transition-colors"
                    aria-label="Copy install command"
                  >
                    {copiedKey === `hero-${currentPreset.id}` ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[var(--sj-emerald)]" />
                        <span className="text-[var(--sj-emerald)]">OK</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{isFr ? "Copier" : "Copy"}</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-2 text-[11px] font-mono text-[var(--sj-ink-2)] truncate">
                  {currentPreset.output}
                </p>
              </div>
            </div>

            {/* Right Visual Monolith with Scroll Parallax */}
            <div className="lg:col-span-5">
              <div
                className="sj-frame overflow-hidden shadow-2xl"
                style={{
                  transform: `translate3d(0, ${heroScrollY * -0.06}px, 0)`,
                }}
              >
                <div className="relative aspect-[4/4.3] sm:aspect-[16/11] lg:aspect-[4/4.7] overflow-hidden bg-[#0a0f1a]">
                  <img
                    src="/assets/sj-hero-core.jpg"
                    alt="SJ Signal Architecture Core"
                    className="w-full h-full object-cover object-center transition-transform duration-700"
                    style={{
                      transform: `scale(${1.04 + heroScrollY * 0.00018})`,
                    }}
                  />
                  {/* Subtle Dark Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-[#070b14]/20 to-transparent" />

                  {/* Top HUD Tag */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-[#e5e7eb]/80">
                    <span className="px-2.5 py-1 rounded-md bg-[#0a0f1a]/75 backdrop-blur-md border border-white/10">
                      SJ // CORE.01
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-[#0a0f1a]/75 backdrop-blur-md border border-[#22c55e]/30 text-[#22c55e]">
                      ZERO-TRUST
                    </span>
                  </div>

                  {/* Bottom Telemetry Strip */}
                  <div className="absolute bottom-4 left-4 right-4 grid grid-cols-3 gap-2">
                    <div className="rounded-xl bg-[#0a0f1a]/80 backdrop-blur-md border border-white/10 p-2.5 text-center">
                      <div className="text-lg font-extrabold text-[#22c55e] sj-tnum">
                        {cliReleasesCount}
                      </div>
                      <div className="text-[10px] font-mono text-[#94a3b8] uppercase">
                        CLI Releases
                      </div>
                    </div>
                    <div className="rounded-xl bg-[#0a0f1a]/80 backdrop-blur-md border border-white/10 p-2.5 text-center">
                      <div className="text-lg font-extrabold text-[#06b6d4] sj-tnum">
                        {certifications.length + credlyBadges.length}
                      </div>
                      <div className="text-[10px] font-mono text-[#94a3b8] uppercase">
                        {isFr ? "Certifs" : "Certs"}
                      </div>
                    </div>
                    <div className="rounded-xl bg-[#0a0f1a]/80 backdrop-blur-md border border-white/10 p-2.5 text-center">
                      <div className="text-lg font-extrabold text-[#e5e7eb] sj-tnum">
                        100%
                      </div>
                      <div className="text-[10px] font-mono text-[#94a3b8] uppercase">
                        CI Verified
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          CHAPTER 01 — IDENTITÉ & MANIFESTE
          ========================================================= */}
      <section id="identity" className="py-24 sm:py-28 border-t border-[var(--sj-line)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-14">
          <div data-sj-reveal className="sj-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--sj-emerald)] uppercase tracking-widest">
                <span>01</span>
                <span className="w-8 h-[1px] bg-[var(--sj-emerald)]" />
                <span>{isFr ? "Identité & Manifeste" : "Identity & Manifesto"}</span>
              </div>
              <h2 className="sj-h2 text-3xl sm:text-5xl">
                {isFr ? (
                  <>
                    La sécurité n&apos;est pas une couche —{" "}
                    <span className="sj-serif sj-text-gradient font-normal">
                      c&apos;est l&apos;architecture.
                    </span>
                  </>
                ) : (
                  <>
                    Security isn&apos;t an afterthought —{" "}
                    <span className="sj-serif sj-text-gradient font-normal">
                      it&apos;s the architecture.
                    </span>
                  </>
                )}
              </h2>
            </div>

            <div className="lg:col-span-4">
              <p className="text-sm sm:text-base text-[var(--sj-ink-2)] leading-relaxed">
                {isFr ? about.bio.fr : about.bio.en}
              </p>
            </div>
          </div>

          {/* 3 Architectural Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {(about.pillars || []).map((pillar, idx) => (
              <div
                key={pillar.index || idx}
                data-sj-reveal
                className="sj-reveal sj-frame sj-frame--interactive p-6 flex flex-col justify-between gap-5"
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-[var(--sj-gradient-soft)] border border-[var(--sj-cyan)]/20 grid place-items-center text-[var(--sj-emerald)]">
                    {renderIcon(pillar.icon, "w-5 h-5")}
                  </div>
                  <span className="font-mono text-xs text-[var(--sj-ink-3)]">
                    /{pillar.index || `0${idx + 1}`}
                  </span>
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold text-lg text-[var(--sj-ink)]">
                    {isFr ? pillar.title : pillar.title_en || pillar.title}
                  </h3>
                  <p className="text-sm text-[var(--sj-ink-2)] leading-relaxed">
                    {isFr ? pillar.summary : pillar.summary_en || pillar.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Highlights & Communities Strip */}
          <div
            data-sj-reveal
            className="sj-reveal rounded-2xl border border-[var(--sj-line)] bg-[var(--sj-surface)]/70 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          >
            <div className="grid grid-cols-3 gap-6">
              {(about.highlights || []).map((h, i) => (
                <div key={i}>
                  <div className="text-[11px] font-mono uppercase text-[var(--sj-ink-3)]">
                    {isFr ? h.label : h.label_en || h.label}
                  </div>
                  <div className="text-sm sm:text-base font-bold text-[var(--sj-ink)] mt-0.5">
                    {h.value}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {(about.communities || []).map((c) => (
                <span
                  key={c}
                  className="px-2.5 py-1 rounded-md text-xs font-mono border border-[var(--sj-line)] bg-[var(--sj-surface-2)] text-[var(--sj-ink-2)]"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          CHAPTER 02 — ÉCOSYSTÈME CLI & OUTILS OPEN-SOURCE
          ========================================================= */}
      <section
        id="cli"
        className="py-24 sm:py-28 border-t border-[var(--sj-line)] bg-[var(--sj-bg-deep)]/60"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-12">
          <div data-sj-reveal className="sj-reveal flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--sj-cyan)] uppercase tracking-widest">
                <span>02</span>
                <span className="w-8 h-[1px] bg-[var(--sj-cyan)]" />
                <span>
                  {isFr ? "Écosystème CLI & IA Locale" : "CLI & Local AI Ecosystem"}
                </span>
              </div>
              <h2 className="sj-h2 text-3xl sm:text-5xl">
                {isFr ? (
                  <>
                    Outils livrés,{" "}
                    <span className="sj-text-gradient">testés & déployés.</span>
                  </>
                ) : (
                  <>
                    Tools shipped,{" "}
                    <span className="sj-text-gradient">tested & released.</span>
                  </>
                )}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[var(--sj-ink-2)] max-w-md">
              {isFr
                ? "Des binaires Rust multi-architectures aux moteurs d'animation GPU et orchestrateurs IA locaux — chaque outil est versionné, audité en CI et prêt à l'emploi."
                : "From multi-arch Rust binaries to GPU glyph engines and local AI orchestrators — every tool is versioned, CI-verified, and ready to install."}
            </p>
          </div>

          {/* Flagship Banner 1: Skipper 360 + sj-systems-mesh.jpg */}
          {skipperProject && (
            <div
              data-sj-reveal
              className="sj-reveal sj-frame sj-frame--interactive overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-full bg-[#0a0f1a] overflow-hidden">
                <img
                  src="/assets/sj-systems-mesh.jpg"
                  alt="Skipper 360 Rust Systems Architecture"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0e1524]/90 hidden lg:block" />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-[#0a0f1a]/85 text-[#22c55e] border border-[#22c55e]/35 backdrop-blur-md">
                    {skipperProject.releaseTag || "v0.3.0"} · FLAGSHIP RUST
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                      {skipperProject.title}
                    </h3>
                    <span className="text-xs font-mono text-[var(--sj-cyan)]">
                      {skipperProject.year}
                    </span>
                  </div>
                  <p className="text-sm font-mono text-[var(--sj-emerald)]">
                    {isFr
                      ? skipperProject.subtitle
                      : skipperProject.subtitle_en || skipperProject.subtitle}
                  </p>
                  <p className="text-sm sm:text-base text-[var(--sj-ink-2)] leading-relaxed">
                    {isFr
                      ? skipperProject.description
                      : skipperProject.description_en || skipperProject.description}
                  </p>

                  {/* Security Highlights */}
                  <ul className="space-y-1.5 pt-1">
                    {(isFr
                      ? skipperProject.securityPoints
                      : skipperProject.securityPoints_en ||
                        skipperProject.securityPoints
                    ).map((pt, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[var(--sj-ink-2)]"
                      >
                        <ShieldCheck className="w-4 h-4 text-[var(--sj-emerald)] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  {/* Copyable Install Command */}
                  {skipperProject.installCmd && (
                    <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[var(--sj-bg)] border border-[var(--sj-line)] font-mono text-xs">
                      <span className="truncate">
                        <span className="text-[var(--sj-emerald)] mr-2">$</span>
                        {skipperProject.installCmd}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          copyToClipboard("skipper-cmd", skipperProject.installCmd!)
                        }
                        className="shrink-0 text-[var(--sj-ink-2)] hover:text-[var(--sj-cyan)]"
                        aria-label="Copy command"
                      >
                        {copiedKey === "skipper-cmd" ? (
                          <Check className="w-4 h-4 text-[var(--sj-emerald)]" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {skipperProject.stack.slice(0, 5).map((s) => (
                        <span
                          key={s}
                          className="px-2 py-0.5 rounded text-[11px] font-mono bg-[var(--sj-surface-2)] text-[var(--sj-ink-2)] border border-[var(--sj-line)]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      {skipperProject.githubUrl && (
                        <a
                          href={skipperProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="sj-btn sj-btn--ghost sj-btn--sm"
                        >
                          <Github className="w-3.5 h-3.5" />
                          Code
                        </a>
                      )}
                      {skipperProject.liveUrl && (
                        <a
                          href={skipperProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="sj-btn sj-btn--sm"
                        >
                          Release
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Flagship Banner 2: AI & DevTools Visual Showcase (sj-ai-neural.jpg) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Artwork + Glyph Animator */}
            {glyphProject && (
              <div
                data-sj-reveal
                className="sj-reveal lg:col-span-6 sj-frame sj-frame--interactive overflow-hidden flex flex-col"
              >
                <div className="relative h-52 bg-[#0a0f1a] overflow-hidden">
                  <img
                    src="/assets/sj-ai-neural.jpg"
                    alt="Glyph Animator & Local AI Optical Prism"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e1524] via-transparent to-transparent" />
                  <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-[#0a0f1a]/85 text-[#06b6d4] border border-[#06b6d4]/35 backdrop-blur-md">
                    {glyphProject.releaseTag || "v1.0.0"} · GPU SHADERS & DEPTH AI
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold">{glyphProject.title}</h3>
                    <p className="text-sm text-[var(--sj-ink-2)] leading-relaxed">
                      {isFr
                        ? glyphProject.description
                        : glyphProject.description_en || glyphProject.description}
                    </p>
                  </div>
                  <div className="space-y-3">
                    {glyphProject.installCmd && (
                      <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[var(--sj-bg)] border border-[var(--sj-line)] font-mono text-[11px]">
                        <span className="truncate">
                          <span className="text-[var(--sj-cyan)] mr-1.5">$</span>
                          {glyphProject.installCmd}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            copyToClipboard("glyph-cmd", glyphProject.installCmd!)
                          }
                          aria-label="Copy command"
                        >
                          {copiedKey === "glyph-cmd" ? (
                            <Check className="w-3.5 h-3.5 text-[var(--sj-emerald)]" />
                          ) : (
                            <Copy className="w-3.5 h-3.5 text-[var(--sj-ink-2)] hover:text-[var(--sj-cyan)]" />
                          )}
                        </button>
                      </div>
                    )}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {glyphProject.stack.slice(0, 4).map((s) => (
                          <span
                            key={s}
                            className="px-2 py-0.5 rounded text-[11px] font-mono bg-[var(--sj-surface-2)] text-[var(--sj-ink-2)]"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                      <a
                        href={glyphProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sj-btn sj-btn--ghost sj-btn--sm shrink-0"
                      >
                        GitHub <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* API-Quick Spotlight */}
            {apiQuickProject && (
              <div
                data-sj-reveal
                className="sj-reveal lg:col-span-6 sj-frame sj-frame--interactive p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-[var(--sj-emerald-soft)] text-[var(--sj-emerald)] border border-[var(--sj-emerald)]/30">
                      {apiQuickProject.releaseTag || "v1.2.0"} · NPM CLI & WORKBENCH
                    </span>
                    <Terminal className="w-5 h-5 text-[var(--sj-cyan)]" />
                  </div>
                  <h3 className="text-2xl font-extrabold">{apiQuickProject.title}</h3>
                  <p className="text-sm font-mono text-[var(--sj-cyan)]">
                    {isFr
                      ? apiQuickProject.subtitle
                      : apiQuickProject.subtitle_en || apiQuickProject.subtitle}
                  </p>
                  <p className="text-sm text-[var(--sj-ink-2)] leading-relaxed">
                    {isFr
                      ? apiQuickProject.description
                      : apiQuickProject.description_en ||
                        apiQuickProject.description}
                  </p>
                  <div className="rounded-xl bg-[#070b14] border border-white/10 p-3.5 font-mono text-xs text-[#e5e7eb] space-y-1.5">
                    <div className="text-[#94a3b8]">
                      # Discover routes & run CI assertions
                    </div>
                    <div>
                      <span className="text-[#22c55e]">$</span> api-quick sniff
                      --write api-quick.collection.json
                    </div>
                    <div>
                      <span className="text-[#22c55e]">$</span> api-quick run
                      api-quick.collection.json --expect-status 200
                    </div>
                    <div className="text-[#06b6d4]">
                      ✓ 12/12 assertions passed · Express / NestJS / FastAPI
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {apiQuickProject.stack.slice(0, 4).map((s) => (
                      <span
                        key={s}
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-[var(--sj-surface-2)] text-[var(--sj-ink-2)]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={apiQuickProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sj-btn sj-btn--ghost sj-btn--sm"
                    >
                      <Github className="w-3.5 h-3.5" /> Code
                    </a>
                    {apiQuickProject.liveUrl && (
                      <a
                        href={apiQuickProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sj-btn sj-btn--sm"
                      >
                        Docs <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Remaining CLI & Local Tools Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {secondaryCliProjects.map((project, idx) => {
              const isOpen = expandedProject === project.id;
              const secPoints = isFr
                ? project.securityPoints
                : project.securityPoints_en || project.securityPoints;
              const liveIsRelease = project.liveUrl?.includes("/releases/");

              return (
                <div
                  key={project.id}
                  data-sj-reveal
                  className="sj-reveal sj-frame sj-frame--interactive p-5 flex flex-col justify-between gap-4"
                  style={{ transitionDelay: `${(idx % 3) * 70}ms` }}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[var(--sj-surface-2)] text-[var(--sj-cyan)] border border-[var(--sj-line)]">
                        {isFr ? project.badge : project.badge_en || project.badge}
                      </span>
                      {project.releaseTag && (
                        <span className="text-[11px] font-mono font-semibold text-[var(--sj-emerald)]">
                          {project.releaseTag}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold">{project.title}</h3>
                    <p className="text-xs sm:text-sm text-[var(--sj-ink-2)] leading-relaxed">
                      {isFr
                        ? project.description
                        : project.description_en || project.description}
                    </p>
                  </div>

                  <div className="space-y-3">
                    {project.installCmd && (
                      <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-[var(--sj-bg)] border border-[var(--sj-line)] font-mono text-[11px]">
                        <span className="truncate">
                          <span className="text-[var(--sj-emerald)] mr-1">$</span>
                          {project.installCmd}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            copyToClipboard(project.id, project.installCmd!)
                          }
                          aria-label="Copy command"
                        >
                          {copiedKey === project.id ? (
                            <Check className="w-3.5 h-3.5 text-[var(--sj-emerald)]" />
                          ) : (
                            <Copy className="w-3.5 h-3.5 text-[var(--sj-ink-2)] hover:text-[var(--sj-cyan)]" />
                          )}
                        </button>
                      </div>
                    )}

                    {/* Expandable Security & Architecture Details */}
                    {secPoints.length > 0 && (
                      <div>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedProject(isOpen ? null : project.id)
                          }
                          className="w-full flex items-center justify-between text-[11px] font-mono text-[var(--sj-ink-2)] hover:text-[var(--sj-emerald)] py-1"
                        >
                          <span className="flex items-center gap-1.5">
                            <Lock className="w-3 h-3 text-[var(--sj-emerald)]" />
                            {isFr ? "Sécurité & Architecture" : "Security & Arch"}
                          </span>
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <ul className="mt-2 space-y-1.5 pl-1 border-l-2 border-[var(--sj-emerald)]/40 text-xs text-[var(--sj-ink-2)]">
                            {secPoints.map((pt, i) => (
                              <li key={i} className="pl-2">
                                {pt}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--sj-line)]">
                      <div className="flex flex-wrap gap-1">
                        {project.stack.slice(0, 3).map((s) => (
                          <span
                            key={s}
                            className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[var(--sj-surface-2)] text-[var(--sj-ink-2)]"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-mono text-[var(--sj-ink-2)] hover:text-[var(--sj-cyan)] inline-flex items-center gap-1"
                          >
                            <Github className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-mono text-[var(--sj-emerald)] hover:underline inline-flex items-center gap-0.5"
                          >
                            {liveIsRelease ? "Release" : "Live"}
                            <ArrowUpRight className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          CHAPTER 03 — PRODUCTION PLATFORMS & PARCOURS
          ========================================================= */}
      <section id="production" className="py-24 sm:py-28 border-t border-[var(--sj-line)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-16">
          <div data-sj-reveal className="sj-reveal flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--sj-emerald)] uppercase tracking-widest">
                <span>03</span>
                <span className="w-8 h-[1px] bg-[var(--sj-emerald)]" />
                <span>
                  {isFr ? "Production & Parcours" : "Production & Journey"}
                </span>
              </div>
              <h2 className="sj-h2 text-3xl sm:text-5xl">
                {isFr ? "Déployé sur le terrain." : "Shipped to production."}
              </h2>
            </div>

            {/* Filter Pills */}
            <div className="inline-flex items-center gap-1.5 p-1 rounded-xl border border-[var(--sj-line)] bg-[var(--sj-surface)]">
              {[
                { id: "all", fr: "Tout", en: "All" },
                { id: "production", fr: "Web & FinTech", en: "Web & FinTech" },
                {
                  id: "mobile-desktop",
                  fr: "Mobile & Desktop",
                  en: "Mobile & Desktop",
                },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() =>
                    setProdFilter(
                      tab.id as "all" | "production" | "mobile-desktop"
                    )
                  }
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                    prodFilter === tab.id
                      ? "bg-[var(--sj-emerald-soft)] text-[var(--sj-emerald)] font-semibold"
                      : "text-[var(--sj-ink-2)] hover:text-[var(--sj-ink)]"
                  }`}
                >
                  {isFr ? tab.fr : tab.en}
                </button>
              ))}
            </div>
          </div>

          {/* Production Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {productionProjects.map((project, idx) => (
              <div
                key={project.id}
                data-sj-reveal
                className="sj-reveal sj-frame sj-frame--interactive p-5 flex flex-col justify-between gap-4"
                style={{ transitionDelay: `${(idx % 3) * 65}ms` }}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-[var(--sj-cyan)]">
                      {isFr ? project.badge : project.badge_en || project.badge}
                    </span>
                    <span className="text-[var(--sj-ink-3)]">{project.year}</span>
                  </div>
                  <h3 className="text-lg font-bold">{project.title}</h3>
                  <p className="text-xs sm:text-sm text-[var(--sj-ink-2)] leading-relaxed">
                    {isFr
                      ? project.description
                      : project.description_en || project.description}
                  </p>
                </div>

                <div className="space-y-3 pt-2 border-t border-[var(--sj-line)]">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((s) => (
                      <span
                        key={s}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-[var(--sj-surface-2)] text-[var(--sj-ink-2)]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-3 text-xs font-mono">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--sj-emerald)] hover:underline inline-flex items-center gap-1"
                      >
                        Live <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--sj-ink-2)] hover:text-[var(--sj-cyan)] inline-flex items-center gap-1"
                      >
                        GitHub <ArrowUpRight className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Experience Timeline */}
          <div className="pt-4 space-y-6">
            <h3 className="text-xl font-bold font-mono text-[var(--sj-ink)] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--sj-cyan)]" />
              {isFr ? "Expériences & Communautés" : "Experience & Communities"}
            </h3>

            <div className="relative pl-6 border-l border-[var(--sj-line)] space-y-6">
              {(about.experiences || []).map((exp, idx) => (
                <div
                  key={exp.id}
                  data-sj-reveal
                  className="sj-reveal relative sj-frame p-5 sm:p-6"
                  style={{ transitionDelay: `${idx * 70}ms` }}
                >
                  <span className="absolute -left-[31px] top-6 w-3 h-3 rounded-full bg-[var(--sj-bg)] border-2 border-[var(--sj-emerald)]" />
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <div>
                      <h4 className="font-bold text-base sm:text-lg">
                        {exp.organization}
                      </h4>
                      <p className="text-xs sm:text-sm font-mono text-[var(--sj-cyan)]">
                        {isFr ? exp.role : exp.role_en || exp.role}
                      </p>
                    </div>
                    <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-[var(--sj-surface-2)] text-[var(--sj-ink-2)] self-start sm:self-center">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--sj-ink-2)] leading-relaxed">
                    {isFr ? exp.summary : exp.summary_en || exp.summary}
                  </p>
                  {exp.tags && exp.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--sj-emerald-soft)] text-[var(--sj-emerald)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          CHAPTER 04 — SÉCURITÉ, STACK & CERTIFICATIONS
          ========================================================= */}
      <section
        id="security"
        className="py-24 sm:py-28 border-t border-[var(--sj-line)] bg-[var(--sj-bg-deep)]/60"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-16">
          <div data-sj-reveal className="sj-reveal space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--sj-cyan)] uppercase tracking-widest">
              <span>04</span>
              <span className="w-8 h-[1px] bg-[var(--sj-cyan)]" />
              <span>
                {isFr
                  ? "Sécurité, Stack & Accréditations"
                  : "Security, Stack & Credentials"}
              </span>
            </div>
            <h2 className="sj-h2 text-3xl sm:text-5xl">
              {isFr ? (
                <>
                  Défense en profondeur &{" "}
                  <span className="sj-text-gradient">maîtrise système.</span>
                </>
              ) : (
                <>
                  Defense in depth &{" "}
                  <span className="sj-text-gradient">systems mastery.</span>
                </>
              )}
            </h2>
          </div>

          {/* 6-Module Security Matrix */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {securitySkills.map((sec, idx) => (
              <div
                key={sec.title}
                data-sj-reveal
                className="sj-reveal sj-frame sj-frame--interactive p-5 space-y-3"
                style={{ transitionDelay: `${(idx % 3) * 60}ms` }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[var(--sj-emerald-soft)] text-[var(--sj-emerald)] grid place-items-center shrink-0">
                    {renderIcon(sec.icon, "w-4 h-4")}
                  </div>
                  <h3 className="font-bold text-sm sm:text-base">
                    {isFr ? sec.title : sec.title_en || sec.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[var(--sj-ink-2)] leading-relaxed">
                  {isFr ? sec.description : sec.description_en || sec.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {sec.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--sj-surface-2)] text-[var(--sj-ink-2)] border border-[var(--sj-line)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* 4-Domain Engineering Stack */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {skills.map((cat, idx) => (
              <div
                key={cat.title}
                data-sj-reveal
                className="sj-reveal sj-frame p-6 space-y-4"
                style={{ transitionDelay: `${(idx % 2) * 80}ms` }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[var(--sj-cyan-soft)] text-[var(--sj-cyan)] grid place-items-center">
                    {renderIcon(cat.icon, "w-5 h-5")}
                  </div>
                  <div>
                    <h3 className="font-bold text-base">
                      {isFr ? cat.title : cat.title_en || cat.title}
                    </h3>
                    {cat.tagline && (
                      <p className="text-xs text-[var(--sj-ink-2)]">
                        {isFr ? cat.tagline : cat.tagline_en || cat.tagline}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-[var(--sj-bg)] border border-[var(--sj-line)] text-[var(--sj-ink)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Verified Credly Badges & Certifications */}
          <div className="space-y-6">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Award className="w-5 h-5 text-[var(--sj-emerald)]" />
                {isFr
                  ? "Certifications & Badges Vérifiés"
                  : "Verified Certifications & Badges"}
              </h3>
              {settings.credlyUrl && (
                <a
                  href={settings.credlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-[var(--sj-cyan)] hover:underline inline-flex items-center gap-1"
                >
                  Credly Profile <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            {/* Credly Badges Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {credlyBadges.map((badge) => (
                <a
                  key={badge.id}
                  href={badge.badgeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sj-frame sj-frame--interactive p-4 flex items-center gap-3.5 group"
                >
                  <img
                    src={badge.imageUrl}
                    alt={badge.title}
                    className="w-12 h-12 rounded-lg object-contain bg-white/95 p-1 shrink-0"
                    loading="lazy"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-bold leading-snug group-hover:text-[var(--sj-emerald)] transition-colors line-clamp-2">
                      {isFr ? badge.title : badge.title_en || badge.title}
                    </div>
                    <div className="text-[11px] font-mono text-[var(--sj-ink-2)] mt-1">
                      {badge.issuer} · {badge.date}
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Coursera Certifications Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {certifications.slice(0, 6).map((cert, i) => (
                <a
                  key={cert.id || i}
                  href={cert.verificationUrl || cert.url || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sj-frame sj-frame--interactive p-4 flex flex-col justify-between gap-3 group"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[11px] font-mono text-[var(--sj-cyan)]">
                      {cert.platform} · {cert.date}
                    </span>
                    {cert.grade && (
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[var(--sj-emerald-soft)] text-[var(--sj-emerald)] font-semibold">
                        {cert.grade}
                      </span>
                    )}
                  </div>
                  <div className="font-bold text-sm leading-snug group-hover:text-[var(--sj-emerald)] transition-colors">
                    {isFr ? cert.name : cert.name_en || cert.name}
                  </div>
                  <div className="text-[11px] font-mono text-[var(--sj-ink-3)] inline-flex items-center gap-1">
                    {isFr ? "Vérifier le certificat" : "Verify credential"}
                    <ArrowUpRight className="w-3 h-3" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          CHAPTER 05 — CONTACT & DISPATCH
          ========================================================= */}
      <section id="contact" className="py-24 sm:py-28 border-t border-[var(--sj-line)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div
            data-sj-reveal
            className="sj-reveal sj-frame p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10"
          >
            {/* Left Info */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--sj-emerald)] uppercase tracking-widest">
                  <span>05</span>
                  <span className="w-8 h-[1px] bg-[var(--sj-emerald)]" />
                  <span>Contact</span>
                </div>
                <h2 className="sj-h2 text-3xl sm:text-4xl">
                  {isFr ? (
                    <>
                      Construisons un système{" "}
                      <span className="sj-text-gradient">qui dure.</span>
                    </>
                  ) : (
                    <>
                      Let&apos;s engineer a system{" "}
                      <span className="sj-text-gradient">built to last.</span>
                    </>
                  )}
                </h2>
                <p className="text-sm sm:text-base text-[var(--sj-ink-2)] leading-relaxed">
                  {isFr
                    ? "Audit sécurité applicative, architecture Rust/Node/Django, outil CLI sur mesure ou mission Full-Stack : envoyez un message direct."
                    : "Application security audit, Rust/Node/Django architecture, custom CLI tooling, or full-stack engineering — drop a direct signal."}
                </p>
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => copyToClipboard("email", settings.contactEmail)}
                  className="w-full flex items-center justify-between gap-2 px-4 py-3 rounded-xl border border-[var(--sj-line)] bg-[var(--sj-bg)] hover:border-[var(--sj-cyan)] transition-colors text-sm font-mono"
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <Mail className="w-4 h-4 text-[var(--sj-emerald)] shrink-0" />
                    <span className="truncate">{settings.contactEmail}</span>
                  </span>
                  {copiedKey === "email" ? (
                    <Check className="w-4 h-4 text-[var(--sj-emerald)] shrink-0" />
                  ) : (
                    <Copy className="w-4 h-4 text-[var(--sj-ink-2)] shrink-0" />
                  )}
                </button>

                <div className="flex flex-wrap gap-2">
                  {settings.contactGithub && (
                    <a
                      href={settings.contactGithub}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sj-btn sj-btn--ghost sj-btn--sm"
                    >
                      <Github className="w-4 h-4" /> GitHub
                    </a>
                  )}
                  {settings.contactLinkedin && (
                    <a
                      href={settings.contactLinkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sj-btn sj-btn--ghost sj-btn--sm"
                    >
                      <Linkedin className="w-4 h-4" /> LinkedIn
                    </a>
                  )}
                  {settings.credlyUrl && (
                    <a
                      href={settings.credlyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sj-btn sj-btn--ghost sj-btn--sm"
                    >
                      <Award className="w-4 h-4" /> Credly
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Right Interactive Contact Form */}
            <form
              onSubmit={handleContactSubmit}
              className="lg:col-span-7 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-[var(--sj-ink-2)] mb-1.5">
                    {isFr ? "Nom / Organisation" : "Name / Organization"}
                  </label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder={isFr ? "Votre nom" : "Your name"}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--sj-line)] bg-[var(--sj-bg)] text-sm focus:outline-none focus:border-[var(--sj-cyan)] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[var(--sj-ink-2)] mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--sj-line)] bg-[var(--sj-bg)] text-sm focus:outline-none focus:border-[var(--sj-cyan)] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-[var(--sj-ink-2)] mb-1.5">
                  {isFr ? "Sujet" : "Subject"}
                </label>
                <input
                  type="text"
                  value={formSubject}
                  onChange={(e) => setFormSubject(e.target.value)}
                  placeholder={
                    isFr
                      ? "Ex: Architecture Rust, Audit Sécurité, SaaS..."
                      : "e.g. Rust Systems, Security Audit, SaaS..."
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--sj-line)] bg-[var(--sj-bg)] text-sm focus:outline-none focus:border-[var(--sj-cyan)] transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-[var(--sj-ink-2)] mb-1.5">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={formMessage}
                  onChange={(e) => setFormMessage(e.target.value)}
                  placeholder={
                    isFr
                      ? "Décrivez votre besoin ou votre projet..."
                      : "Tell me about your project or challenge..."
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--sj-line)] bg-[var(--sj-bg)] text-sm focus:outline-none focus:border-[var(--sj-cyan)] transition-colors resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  disabled={formStatus === "sending"}
                  className="sj-btn disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  {formStatus === "sending"
                    ? isFr
                      ? "Envoi..."
                      : "Sending..."
                    : isFr
                    ? "Envoyer le signal"
                    : "Send Signal"}
                </button>

                {formStatus === "sent" && (
                  <span className="text-xs font-mono text-[var(--sj-emerald)] flex items-center gap-1.5">
                    <Check className="w-4 h-4" />
                    {isFr ? "Message transmis avec succès." : "Message sent successfully."}
                  </span>
                )}
                {formStatus === "error" && (
                  <span className="text-xs font-mono text-red-400">
                    {isFr
                      ? "Erreur d'envoi — utilisez l'email direct."
                      : "Delivery error — please use direct email."}
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* =========================================================
          FOOTER
          ========================================================= */}
      <footer className="border-t border-[var(--sj-line)] py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[var(--sj-ink-2)]">
          <div className="flex items-center gap-2.5">
            <img src="/icon.svg" alt="SJ" className="w-6 h-6 rounded-md" />
            <span>
              {isFr
                ? settings.footerText || "© 2026 SINENG KENGNI Juvenal"
                : settings.footerText_en || "© 2026 SINENG KENGNI Juvenal"}
            </span>
          </div>
          <a
            href="#hero"
            className="inline-flex items-center gap-1.5 hover:text-[var(--sj-cyan)] transition-colors"
          >
            <span>{isFr ? "Haut de page" : "Back to top"}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </footer>
    </div>
  );
}
