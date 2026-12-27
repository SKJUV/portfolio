"use client";

import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Award,
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Menu,
  Pause,
  Play,
  ShieldCheck,
  Terminal,
  X,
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

interface FlagshipBreakdown {
  id: string;
  num: string;
  title: string;
  release: string;
  image: string;
  imageAlt_fr: string;
  imageAlt_en: string;
  role_fr: string;
  role_en: string;
  context_fr: string;
  context_en: string;
  outcome_fr: string;
  outcome_en: string;
  brief_fr: string;
  brief_en: string;
  storyboard_fr: string[];
  storyboard_en: string[];
  principles_fr: string[];
  principles_en: string[];
  tools: string[];
  contribution_fr: string;
  contribution_en: string;
  installCmd: string;
  githubUrl: string;
  releaseUrl: string;
  releaseLabel: string;
}

const FLAGSHIPS: FlagshipBreakdown[] = [
  {
    id: "skipper-360",
    num: "01",
    title: "Skipper 360",
    release: "v0.3.0",
    image: "/assets/sj-systems-mesh.jpg",
    imageAlt_fr:
      "Schéma 3D isométrique d'architecture systèmes durcie en bleu nuit avec conduits émeraude et cyan représentant Skipper 360",
    imageAlt_en:
      "Isometric 3D render of hardened midnight-navy systems architecture with emerald and cyan conduits representing Skipper 360",
    role_fr: "Auteur principal & mainteneur (Solo)",
    role_en: "Lead Author & Maintainer (Solo)",
    context_fr:
      "Daemon Linux et superviseur PTY en Rust conçu pour injecter des secrets interactifs uniquement après autorisation explicite.",
    context_en:
      "Linux daemon and Rust PTY supervisor engineered to inject interactive credentials only after an explicit grant.",
    outcome_fr:
      "Release v0.3.0 publiée avec binaires multi-architectures Linux (x86_64-gnu, x86_64-musl, aarch64-gnu), 25/25 tests workspace et CI verte.",
    outcome_en:
      "Shipped v0.3.0 with multi-arch Linux binaries (x86_64-gnu, x86_64-musl, aarch64-gnu), 25/25 workspace tests, and green CI.",
    brief_fr:
      "Éliminer les alias shell fragiles et les prompts mots de passe non contrôlés lors des sessions sudo et ssh sans jamais exposer un secret en clair.",
    brief_en:
      "Replace fragile shell aliases and uncontrolled password prompts during sudo and ssh sessions without ever exposing plaintext credentials.",
    storyboard_fr: [
      "1. Requête interactive via skipper-askpass ou superviseur PTY.",
      "2. Évaluation de la politique default-deny (grant explicite par TTY + détection clé SSH).",
      "3. Injection contrôlée depuis le trousseau OS et purge immédiate en RAM via Zeroize.",
      "4. Journalisation d'audit sans secret et diagnostic système via skipper doctor.",
    ],
    storyboard_en: [
      "1. Interactive request routed through skipper-askpass or PTY supervisor.",
      "2. Default-deny policy check (per-TTY explicit grant + SSH key detection).",
      "3. Controlled keyring injection followed by immediate Zeroize RAM wiping.",
      "4. Secret-free audit trail and system hardening checks via skipper doctor.",
    ],
    principles_fr: [
      "Politique default-deny : aucune injection sans règle explicite.",
      "Mémoire purgée immédiatement après usage (Zeroize, prctl anti-dump).",
      "Compatibilité glibc et musl vérifiée par compilation croisée en CI.",
    ],
    principles_en: [
      "Default-deny policy: zero credential injection without an explicit rule.",
      "Immediate memory wiping after use (Zeroize, prctl anti-dump).",
      "Verified glibc and musl compatibility via automated CI cross-compilation.",
    ],
    tools: ["Rust", "Tokio", "Linux PTY", "Zeroize", "Systemd", "GitHub Actions"],
    contribution_fr:
      "Conception du workspace 3 crates (skipper-cli, skipperd, skipper-core), moteur de politique, helper askpass, packaging AUR et pipeline release.",
    contribution_en:
      "Designed the 3-crate workspace (skipper-cli, skipperd, skipper-core), policy engine, askpass helper, AUR packaging, and release pipeline.",
    installCmd: "gh release download v0.3.0 -R SKJUV/skipper-360",
    githubUrl: "https://github.com/SKJUV/skipper-360",
    releaseUrl: "https://github.com/SKJUV/skipper-360/releases/tag/v0.3.0",
    releaseLabel: "Release v0.3.0",
  },
  {
    id: "api-quick",
    num: "02",
    title: "api-quick",
    release: "v1.2.0",
    image: "/assets/sj-hero-core.jpg",
    imageAlt_fr:
      "Monolithe géométrique sombre à circuits lumineux émeraude et cyan illustrant le moteur HTTP api-quick",
    imageAlt_en:
      "Dark geometric monolith with luminous emerald and cyan light circuits illustrating the api-quick HTTP engine",
    role_fr: "Créateur & mainteneur (Solo)",
    role_en: "Creator & Maintainer (Solo)",
    context_fr:
      "CLI HTTP TypeScript, découvreur statique de routes et runner de collections versionnées pour les pipelines CI.",
    context_en:
      "TypeScript HTTP CLI, static route sniffer, and versioned collection runner built for automated CI pipelines.",
    outcome_fr:
      "Release v1.2.0 avec fixtures Express, NestJS et FastAPI, workflows YAML chaînés, documentation déployée et CI verte.",
    outcome_en:
      "Shipped v1.2.0 with Express, NestJS, and FastAPI fixtures, chained YAML workflows, live documentation, and green CI.",
    brief_fr:
      "Passer directement des routes définies dans le code source à des assertions HTTP rejouables en CI sans maintenir manuellement des collections Postman.",
    brief_en:
      "Move straight from source-code route definitions to CI-replayable HTTP assertions without manually maintaining Postman collections.",
    storyboard_fr: [
      "1. Découverte statique des routes locales via api-quick sniff --write.",
      "2. Génération d'une collection JSON versionnée dans le dépôt.",
      "3. Rejeu automatisé avec assertions (--expect-status, --expect-json) ou workflow YAML login → appel protégé.",
      "4. Visualisation optionnelle dans le workbench web Hono.",
    ],
    storyboard_en: [
      "1. Static route discovery from local source via api-quick sniff --write.",
      "2. Export of a versioned JSON collection committed alongside code.",
      "3. Automated replay with assertions (--expect-status, --expect-json) or chained YAML login workflow.",
      "4. Optional visual inspection in the embedded Hono web workbench.",
    ],
    principles_fr: [
      "Affirmations strictement alignées sur des fixtures testées en CI.",
      "Un seul format de collection partagé entre CLI, CI et workbench web.",
      "Masquage des jetons Bearer et secrets dans les sorties de test.",
    ],
    principles_en: [
      "Claims strictly backed by CI-verified framework fixtures.",
      "Single shared collection format across CLI, CI, and web workbench.",
      "Bearer token and secret redaction across test outputs.",
    ],
    tools: ["TypeScript", "Node.js", "Undici", "Hono", "Vitest", "Vercel"],
    contribution_fr:
      "Architecture du moteur HTTP, sniffer multi-frameworks, exécuteur de collections/workflows, suite de tests et site de documentation.",
    contribution_en:
      "Engineered the HTTP core, multi-framework route sniffer, collection/workflow runner, test suite, and documentation site.",
    installCmd: "npx @skjuve/api-quick --help",
    githubUrl: "https://github.com/SKJUV/api-quick",
    releaseUrl: "https://quick-cli.vercel.app",
    releaseLabel: "Docs",
  },
  {
    id: "glyph-animator",
    num: "03",
    title: "glyph-animator",
    release: "v1.0.0",
    image: "/assets/sj-ai-neural.jpg",
    imageAlt_fr:
      "Prisme optique en verre sombre réfractant des faisceaux émeraude et cyan représentant le moteur GPU glyph-animator",
    imageAlt_en:
      "Dark glass optical prism refracting emerald and cyan light beams representing the glyph-animator GPU engine",
    role_fr: "Créateur (Solo)",
    role_en: "Creator (Solo)",
    context_fr:
      "CLI Python et studio web local qui transforment images et vidéos en animations 3D de glyphes lumineux.",
    context_en:
      "Python CLI and local web studio that transform images and videos into 3D luminous glyph animations.",
    outcome_fr:
      "Release v1.0.0 packagée en Python installable (pyproject.toml), rendu hybride ModernGL GPU / NumPy CPU, pipeline FFmpeg et CI verte.",
    outcome_en:
      "Shipped v1.0.0 as an installable Python package (pyproject.toml) with ModernGL GPU / NumPy CPU rendering, FFmpeg piping, and green CI.",
    brief_fr:
      "Produire des animations vidéo typographiques et 3D 100 % en local, sans upload de médias vers un service cloud.",
    brief_en:
      "Generate 3D typographic and luminous glyph animations 100% locally without uploading media to external cloud services.",
    storyboard_fr: [
      "1. Ingestion locale d'une image ou vidéo avec estimation de profondeur ONNX optionnelle.",
      "2. Calcul temps réel des glyphes et du halo lumineux via shaders ModernGL (repli CPU NumPy).",
      "3. Pilotage de caméra/cadence par auto-directeur ou studio web local.",
      "4. Encodage direct en MP4 via pipeline FFmpeg (conservation audio optionnelle).",
    ],
    storyboard_en: [
      "1. Local image or video ingestion with optional ONNX depth estimation.",
      "2. Real-time glyph and bloom shader pass via ModernGL (with NumPy CPU fallback).",
      "3. Camera and pacing control through auto-director or local web studio.",
      "4. Direct MP4 encoding piped to FFmpeg with optional source audio preservation.",
    ],
    principles_fr: [
      "Traitement 100 % hors ligne : aucune donnée média envoyée sur le réseau.",
      "Repli CPU déterministe permettant l'exécution et les tests sans GPU dédié.",
      "Entrées CLI claires (glyph-animator et glyph-animator-web).",
    ],
    principles_en: [
      "100% offline processing: zero media files leave the local machine.",
      "Deterministic CPU fallback enabling execution and CI testing without a dedicated GPU.",
      "Clean installable CLI entrypoints (glyph-animator and glyph-animator-web).",
    ],
    tools: ["Python", "ModernGL", "ONNX Runtime", "FFmpeg", "NumPy", "Pillow"],
    contribution_fr:
      "Développement complet des 5 modules Python (rendu GPU, profondeur IA, auto-directeur, CLI et studio web), packaging et tests smoke CI.",
    contribution_en:
      "Built all 5 Python modules (GPU renderer, AI depth, auto-director, CLI, and web studio), packaging, and CI smoke tests.",
    installCmd: "pip install git+https://github.com/SKJUV/glyph-animator.git",
    githubUrl: "https://github.com/SKJUV/glyph-animator",
    releaseUrl: "https://github.com/SKJUV/glyph-animator/releases/tag/v1.0.0",
    releaseLabel: "Release v1.0.0",
  },
];

const REEL_SCENES = [
  {
    id: "scene-1",
    time: "00:00 — 00:08",
    title: "Skipper 360 v0.3.0",
    image: "/assets/sj-systems-mesh.jpg",
    caption_fr:
      "Scène 01 · Architecture daemon Rust : politique default-deny, skipper-askpass, détection de clé SSH et effacement mémoire Zeroize.",
    caption_en:
      "Scene 01 · Rust daemon architecture: default-deny policy, skipper-askpass, SSH key detection, and Zeroize memory wiping.",
    cmd: "$ skipper doctor && skipper grant --ttl 15m sudo",
  },
  {
    id: "scene-2",
    time: "00:08 — 00:16",
    title: "api-quick v1.2.0",
    image: "/assets/sj-hero-core.jpg",
    caption_fr:
      "Scène 02 · Découverte statique de routes (Express, NestJS, FastAPI), collection JSON versionnée et assertions automatisées en CI.",
    caption_en:
      "Scene 02 · Static route discovery (Express, NestJS, FastAPI), versioned JSON collections, and automated CI assertions.",
    cmd: "$ api-quick sniff --write api-quick.collection.json && api-quick run",
  },
  {
    id: "scene-3",
    time: "00:16 — 00:24",
    title: "glyph-animator v1.0.0",
    image: "/assets/sj-ai-neural.jpg",
    caption_fr:
      "Scène 03 · Rendu 3D de glyphes lumineux par shaders ModernGL, carte de profondeur ONNX et encodage vidéo local FFmpeg.",
    caption_en:
      "Scene 03 · 3D luminous glyph rendering via ModernGL shaders, ONNX depth maps, and local FFmpeg video encoding.",
    cmd: "$ glyph-animator input.mp4 -o output.mp4 --keep-audio",
  },
] as const;

export default function ScrollPortfolio({
  settings,
  about,
  projects,
  certifications,
  credlyBadges,
}: ScrollPortfolioProps) {
  const { locale } = useLanguage();
  const isFr = locale === "fr";

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedBreakdown, setSelectedBreakdown] = useState<string>("skipper-360");
  const [reelPlaying, setReelPlaying] = useState(false);
  const [reelIndex, setReelIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Respect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
      if (e.matches) setReelPlaying(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Optional reel playback (manual play only, zero autoplay, zero audio)
  useEffect(() => {
    if (!reelPlaying || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setReelIndex((prev) => (prev + 1) % REEL_SCENES.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [reelPlaying, prefersReducedMotion]);

  // Close mobile menu on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileMenuOpen]);

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const activeBreakdown =
    FLAGSHIPS.find((f) => f.id === selectedBreakdown) || FLAGSHIPS[0];

  const activeScene = REEL_SCENES[reelIndex];

  const additionalProjects = projects.filter(
    (p) =>
      !["skipper-360", "api-quick", "glyph-animator"].includes(p.id) &&
      [
        "proc-local",
        "scrap-pdf",
        "egova-cli",
        "papyrus-backend",
        "modulis-profils",
        "pawasupply-score",
      ].includes(p.id)
  );

  const navLinks = [
    { href: "#work", label: isFr ? "Travaux" : "Work" },
    { href: "#about", label: isFr ? "À propos" : "About" },
    { href: "#contact", label: isFr ? "Contact" : "Contact" },
  ];

  return (
    <div className="min-h-screen bg-[var(--sj-bg)] text-[var(--sj-ink)]">
      {/* Skip to main content for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[var(--sj-emerald)] focus:text-[var(--sj-on-accent)] focus:font-bold focus:text-sm"
      >
        {isFr ? "Aller au contenu principal" : "Skip to main content"}
      </a>

      {/* =========================================================
          1. HEADER — Name, Work, About, Contact + Mobile Menu
          ========================================================= */}
      <header className="sticky top-0 z-40 border-b border-[var(--sj-line)] bg-[var(--sj-nav-bg)] backdrop-blur-xl">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a
            href="#hero"
            className="flex items-center gap-2.5 shrink-0 rounded-lg"
          >
            <img
              src="/icon.svg"
              alt="Emblème SJ"
              width={32}
              height={32}
              className="w-8 h-8 rounded-lg ring-1 ring-white/10"
            />
            <span className="font-bold text-sm sm:text-base tracking-tight">
              SINENG KENGNI{" "}
              <span className="sj-text-gradient">Juvenal</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label={isFr ? "Navigation principale" : "Primary navigation"}
            className="hidden md:flex items-center gap-6"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[var(--sj-ink-2)] hover:text-[var(--sj-emerald)] transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Utility controls + Mobile Hamburger */}
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-panel"
              aria-label={
                mobileMenuOpen
                  ? isFr
                    ? "Fermer le menu"
                    : "Close menu"
                  : isFr
                  ? "Ouvrir le menu"
                  : "Open menu"
              }
              className="md:hidden inline-grid place-items-center w-9 h-9 rounded-lg border border-[var(--sj-line)] bg-[var(--sj-surface)] text-[var(--sj-ink)] hover:border-[var(--sj-cyan)]"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Accessible Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav-panel"
            aria-label={isFr ? "Navigation mobile" : "Mobile navigation"}
            className="md:hidden border-t border-[var(--sj-line)] bg-[var(--sj-surface)] px-4 py-4 space-y-1"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--sj-ink)] hover:bg-[var(--sj-emerald-soft)] hover:text-[var(--sj-emerald)]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="main-content">
        {/* =========================================================
            2. HERO — Specialty, 1-Sentence Value Prop, Link to Work
            ========================================================= */}
        <section
          id="hero"
          className="sj-grid-bg relative border-b border-[var(--sj-line)] py-20 sm:py-28 lg:py-32"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-8">
            <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono text-[var(--sj-emerald)] tracking-wide">
              <span className="w-2 h-2 rounded-full bg-[var(--sj-emerald)]" />
              {isFr
                ? settings.heroSubtitle
                : settings.heroSubtitle_en || settings.heroSubtitle}
            </p>

            <h1 className="sj-display text-4xl sm:text-6xl max-w-4xl text-[var(--sj-ink)]">
              {isFr ? (
                <>
                  Je conçois des outils CLI, des systèmes Rust et des plateformes{" "}
                  <span className="sj-text-gradient">sécurisés par défaut.</span>
                </>
              ) : (
                <>
                  I engineer CLI tools, Rust systems, and platforms{" "}
                  <span className="sj-text-gradient">hardened by design.</span>
                </>
              )}
            </h1>

            <p className="text-base sm:text-lg text-[var(--sj-ink-2)] max-w-2xl leading-relaxed">
              {isFr
                ? "Architecte logiciel basé à Yaoundé (UTC+1, disponible en remote) : daemons Linux, analyseurs HTTP, moteurs IA locaux et APIs de production vérifiés par CI."
                : "Software architect based in Yaoundé (UTC+1, remote-ready): Linux daemons, HTTP tooling, local AI engines, and CI-verified production APIs."}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a href="#work" className="sj-btn">
                {isFr ? "Voir les travaux sélectionnés" : "View Selected Work"}
                <ArrowDown className="w-4 h-4" />
              </a>
              <a href="#reel" className="sj-btn sj-btn--ghost">
                <Play className="w-4 h-4" />
                {isFr ? "Aperçu interactif (00:24)" : "Interactive Showcase (00:24)"}
              </a>
            </div>
          </div>
        </section>

        {/* =========================================================
            3. SELECTED WORK — Curated Cards (Context, Role, Outcome)
            ========================================================= */}
        <section id="work" className="py-20 sm:py-24 border-b border-[var(--sj-line)]">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-12">
            <div className="space-y-2">
              <p className="text-xs font-mono uppercase tracking-widest text-[var(--sj-cyan)]">
                {isFr ? "Travaux sélectionnés" : "Selected Work"}
              </p>
              <h2 className="sj-h2 text-3xl sm:text-4xl">
                {isFr
                  ? "Trois projets phares documentés et livrés."
                  : "Three flagship projects built, verified, and released."}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {FLAGSHIPS.map((item) => (
                <article
                  key={item.id}
                  className="sj-frame sj-frame--interactive overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[16/10] bg-[#0a0f1a] overflow-hidden border-b border-[var(--sj-line)]">
                    <img
                      src={item.image}
                      alt={isFr ? item.imageAlt_fr : item.imageAlt_en}
                      width={640}
                      height={400}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-[#0a0f1a]/85 text-[#22c55e] border border-[#22c55e]/35">
                      {item.num} · {item.release}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-3">
                      <h3 className="text-xl font-bold">{item.title}</h3>
                      <p className="text-xs font-mono text-[var(--sj-cyan)]">
                        {isFr ? item.role_fr : item.role_en}
                      </p>
                      <p className="text-sm text-[var(--sj-ink-2)] leading-relaxed">
                        {isFr ? item.context_fr : item.context_en}
                      </p>
                      <p className="text-xs text-[var(--sj-ink)] bg-[var(--sj-emerald-soft)] border border-[var(--sj-emerald)]/25 rounded-lg p-2.5 leading-relaxed">
                        <strong className="text-[var(--sj-emerald)]">
                          {isFr ? "Résultat : " : "Outcome: "}
                        </strong>
                        {isFr ? item.outcome_fr : item.outcome_en}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-[var(--sj-line)]">
                      <a
                        href="#breakdown"
                        onClick={() => setSelectedBreakdown(item.id)}
                        className="text-xs font-mono font-semibold text-[var(--sj-emerald)] hover:underline inline-flex items-center gap-1"
                      >
                        {isFr ? "Étude détaillée" : "Project breakdown"}
                        <ArrowDown className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href={item.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono text-[var(--sj-ink-2)] hover:text-[var(--sj-cyan)] inline-flex items-center gap-1"
                      >
                        GitHub <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Compact Index of Additional Real Shipped Work */}
            <div className="pt-4 space-y-4">
              <h3 className="text-sm font-mono uppercase tracking-widest text-[var(--sj-ink-2)]">
                {isFr
                  ? "Autres outils publiés & plateformes en production"
                  : "Additional released tools & production work"}
              </h3>
              <div className="divide-y divide-[var(--sj-line)] border-y border-[var(--sj-line)]">
                {additionalProjects.map((p) => (
                  <div
                    key={p.id}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-sm">{p.title}</span>
                        {p.releaseTag && (
                          <span className="text-[11px] font-mono text-[var(--sj-emerald)]">
                            {p.releaseTag}
                          </span>
                        )}
                        <span className="text-xs font-mono text-[var(--sj-ink-3)]">
                          · {isFr ? p.role : p.role_en || p.role}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[var(--sj-ink-2)] mt-0.5">
                        {isFr ? p.subtitle : p.subtitle_en || p.subtitle}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0 text-xs font-mono">
                      {p.githubUrl && (
                        <a
                          href={p.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--sj-ink-2)] hover:text-[var(--sj-cyan)] inline-flex items-center gap-1"
                        >
                          GitHub <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                      {p.liveUrl && (
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--sj-emerald)] hover:underline inline-flex items-center gap-1"
                        >
                          {p.liveUrl.includes("/releases/") ? "Release" : "Live"}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            4. REEL — Static Poster, Manual Play, Duration, Captions
            ========================================================= */}
        <section
          id="reel"
          className="py-20 sm:py-24 border-b border-[var(--sj-line)] bg-[var(--sj-bg-deep)]/60"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs font-mono uppercase tracking-widest text-[var(--sj-emerald)]">
                  {isFr ? "Reel & Aperçu visuel" : "Visual Reel"}
                </p>
                <h2 className="sj-h2 text-3xl sm:text-4xl">
                  {isFr
                    ? "Trois scènes, zéro lecture automatique."
                    : "Three scenes, zero autoplay."}
                </h2>
              </div>
              <span className="text-xs font-mono text-[var(--sj-ink-2)]">
                {isFr
                  ? "Durée : 00:24 · Muet · Sous-titres actifs"
                  : "Duration: 00:24 · Silent · Captions on"}
              </span>
            </div>

            <div className="sj-frame overflow-hidden">
              {/* Poster / Active Frame */}
              <div className="relative aspect-[16/9] bg-[#0a0f1a] overflow-hidden">
                <img
                  src={activeScene.image}
                  alt={isFr ? activeScene.caption_fr : activeScene.caption_en}
                  width={1280}
                  height={720}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-[#070b14]/25 to-transparent" />

                {/* Top Metadata Bar */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-[#e5e7eb]">
                  <span className="px-2.5 py-1 rounded bg-[#0a0f1a]/85 border border-white/10">
                    {activeScene.title}
                  </span>
                  <span className="px-2.5 py-1 rounded bg-[#0a0f1a]/85 border border-white/10">
                    {activeScene.time} / 00:24
                  </span>
                </div>

                {/* Bottom Captions & Terminal Preview */}
                <div className="absolute bottom-4 left-4 right-4 space-y-2">
                  <div className="inline-block max-w-full px-3 py-1.5 rounded-lg bg-[#0a0f1a]/90 border border-[#22c55e]/30 font-mono text-xs text-[#22c55e] truncate">
                    {activeScene.cmd}
                  </div>
                  <p className="max-w-3xl rounded-lg bg-[#0a0f1a]/90 border border-white/10 px-3.5 py-2 text-xs sm:text-sm text-[#e5e7eb] leading-relaxed">
                    {isFr ? activeScene.caption_fr : activeScene.caption_en}
                  </p>
                </div>
              </div>

              {/* Accessible Playback Controls & Scene Selector */}
              <div className="p-4 sm:p-5 bg-[var(--sj-surface)] border-t border-[var(--sj-line)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      if (!prefersReducedMotion) setReelPlaying((p) => !p);
                    }}
                    disabled={prefersReducedMotion}
                    className="sj-btn sj-btn--sm disabled:opacity-50"
                    aria-pressed={reelPlaying}
                  >
                    {reelPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" />
                        {isFr ? "Pause" : "Pause"}
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" />
                        {isFr ? "Lire le reel" : "Play reel"}
                      </>
                    )}
                  </button>
                  {prefersReducedMotion && (
                    <span className="text-xs font-mono text-[var(--sj-ink-2)]">
                      {isFr
                        ? "Mouvement réduit actif : utilisez les chapitres."
                        : "Reduced motion enabled: use scene buttons."}
                    </span>
                  )}
                </div>

                <div
                  className="flex flex-wrap items-center gap-2"
                  role="tablist"
                  aria-label={isFr ? "Scènes du reel" : "Reel scenes"}
                >
                  {REEL_SCENES.map((scene, idx) => (
                    <button
                      key={scene.id}
                      type="button"
                      role="tab"
                      aria-selected={reelIndex === idx}
                      onClick={() => {
                        setReelIndex(idx);
                        setReelPlaying(false);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-colors ${
                        reelIndex === idx
                          ? "bg-[var(--sj-emerald-soft)] text-[var(--sj-emerald)] border-[var(--sj-emerald)]/40 font-semibold"
                          : "bg-[var(--sj-bg)] text-[var(--sj-ink-2)] border-[var(--sj-line)] hover:text-[var(--sj-ink)]"
                      }`}
                    >
                      0{idx + 1} · {scene.title.split(" ")[0]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            5. PROJECT BREAKDOWN — Brief, Storyboard, Principles, Tools
            ========================================================= */}
        <section
          id="breakdown"
          className="py-20 sm:py-24 border-b border-[var(--sj-line)]"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2">
                <p className="text-xs font-mono uppercase tracking-widest text-[var(--sj-cyan)]">
                  {isFr ? "Décomposition technique" : "Project Breakdown"}
                </p>
                <h2 className="sj-h2 text-3xl sm:text-4xl">
                  {isFr
                    ? "Du brief à la release vérifiée."
                    : "From brief to verified release."}
                </h2>
              </div>

              {/* Project Selector Tabs */}
              <div
                role="tablist"
                aria-label={isFr ? "Choisir un projet" : "Select a project"}
                className="inline-flex flex-wrap gap-1.5 p-1 rounded-xl border border-[var(--sj-line)] bg-[var(--sj-surface)]"
              >
                {FLAGSHIPS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selectedBreakdown === item.id}
                    onClick={() => setSelectedBreakdown(item.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                      selectedBreakdown === item.id
                        ? "bg-[var(--sj-emerald-soft)] text-[var(--sj-emerald)] font-semibold"
                        : "text-[var(--sj-ink-2)] hover:text-[var(--sj-ink)]"
                    }`}
                  >
                    {item.num} · {item.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="sj-frame p-6 sm:p-8 space-y-8">
              {/* Top Breakdown Header */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-5 rounded-xl overflow-hidden border border-[var(--sj-line)] bg-[#0a0f1a]">
                  <img
                    src={activeBreakdown.image}
                    alt={
                      isFr
                        ? activeBreakdown.imageAlt_fr
                        : activeBreakdown.imageAlt_en
                    }
                    width={640}
                    height={360}
                    loading="lazy"
                    className="w-full h-auto object-cover aspect-[16/9]"
                  />
                </div>
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h3 className="text-2xl sm:text-3xl font-extrabold">
                      {activeBreakdown.title}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded text-xs font-mono bg-[var(--sj-emerald-soft)] text-[var(--sj-emerald)] font-semibold">
                      {activeBreakdown.release}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-xs font-mono uppercase text-[var(--sj-cyan)] mb-1">
                      Brief
                    </h4>
                    <p className="text-sm sm:text-base text-[var(--sj-ink-2)] leading-relaxed">
                      {isFr
                        ? activeBreakdown.brief_fr
                        : activeBreakdown.brief_en}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[var(--sj-bg)] border border-[var(--sj-line)] font-mono text-xs">
                    <span className="truncate">
                      <span className="text-[var(--sj-emerald)] mr-2">$</span>
                      {activeBreakdown.installCmd}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        copyText(
                          `bd-${activeBreakdown.id}`,
                          activeBreakdown.installCmd
                        )
                      }
                      aria-label={isFr ? "Copier la commande" : "Copy command"}
                      className="shrink-0 text-[var(--sj-ink-2)] hover:text-[var(--sj-cyan)]"
                    >
                      {copiedKey === `bd-${activeBreakdown.id}` ? (
                        <Check className="w-4 h-4 text-[var(--sj-emerald)]" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* 4 Structured Breakdown Columns */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[var(--sj-line)]">
                <div className="space-y-2.5">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[var(--sj-emerald)]">
                    {isFr
                      ? "Storyboard & Flux d'architecture"
                      : "Storyboard & System Flow"}
                  </h4>
                  <ol className="space-y-2 text-sm text-[var(--sj-ink-2)] leading-relaxed">
                    {(isFr
                      ? activeBreakdown.storyboard_fr
                      : activeBreakdown.storyboard_en
                    ).map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                </div>

                <div className="space-y-2.5">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[var(--sj-cyan)]">
                    {isFr
                      ? "Principes d'ingénierie & sécurité"
                      : "Engineering & Security Principles"}
                  </h4>
                  <ul className="space-y-2 text-sm text-[var(--sj-ink-2)] leading-relaxed">
                    {(isFr
                      ? activeBreakdown.principles_fr
                      : activeBreakdown.principles_en
                    ).map((pt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <ShieldCheck className="w-4 h-4 text-[var(--sj-emerald)] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[var(--sj-ink-3)]">
                    {isFr ? "Outils & Stack" : "Tools & Stack"}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeBreakdown.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-[var(--sj-bg)] border border-[var(--sj-line)] text-[var(--sj-ink)]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[var(--sj-ink-3)]">
                    {isFr ? "Contribution personnelle" : "Personal Contribution"}
                  </h4>
                  <p className="text-sm text-[var(--sj-ink-2)] leading-relaxed">
                    {isFr
                      ? activeBreakdown.contribution_fr
                      : activeBreakdown.contribution_en}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[var(--sj-line)]">
                <a
                  href={activeBreakdown.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sj-btn sj-btn--ghost sj-btn--sm"
                >
                  <Github className="w-4 h-4" />
                  {isFr ? "Code source" : "Source Code"}
                </a>
                <a
                  href={activeBreakdown.releaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sj-btn sj-btn--sm"
                >
                  {activeBreakdown.releaseLabel}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            6. DELIVERY — Targets, Constraints, Credits & Final Assets
            ========================================================= */}
        <section
          id="delivery"
          className="py-20 sm:py-24 border-b border-[var(--sj-line)] bg-[var(--sj-bg-deep)]/60"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-10">
            <div className="space-y-2">
              <p className="text-xs font-mono uppercase tracking-widest text-[var(--sj-emerald)]">
                {isFr ? "Livraison & Contraintes" : "Delivery & Constraints"}
              </p>
              <h2 className="sj-h2 text-3xl sm:text-4xl">
                {isFr
                  ? "Cibles, contraintes terrain et crédits."
                  : "Targets, platform constraints, and credits."}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="sj-frame p-5 space-y-3">
                <h3 className="text-sm font-mono uppercase text-[var(--sj-emerald)]">
                  {isFr ? "Formats & Cibles" : "Targets & Formats"}
                </h3>
                <ul className="space-y-1.5 text-sm text-[var(--sj-ink-2)]">
                  <li>Linux x86_64 (glibc & musl) + aarch64</li>
                  <li>Node.js 20+ CLI & Web (Vercel / Docker)</li>
                  <li>Python 3.10+ wheels (pyproject.toml)</li>
                  <li>
                    {isFr
                      ? "Vidéo MP4 9:16 & 16:9 (glyph-animator)"
                      : "MP4 9:16 & 16:9 video output (glyph-animator)"}
                  </li>
                </ul>
              </div>

              <div className="sj-frame p-5 space-y-3">
                <h3 className="text-sm font-mono uppercase text-[var(--sj-cyan)]">
                  {isFr ? "Contraintes & Vérification" : "Constraints & QA"}
                </h3>
                <ul className="space-y-1.5 text-sm text-[var(--sj-ink-2)]">
                  <li>
                    {isFr
                      ? "Réseaux 3G/4G & exécution locale ≤ 4 Go VRAM"
                      : "3G/4G-friendly web builds & <= 4GB VRAM local AI"}
                  </li>
                  <li>GitHub Actions CI (clippy, Vitest, pytest, unittest)</li>
                  <li>
                    {isFr
                      ? "Empreintes SHA-256 publiées sur les releases"
                      : "SHA-256 checksums published on binary releases"}
                  </li>
                </ul>
              </div>

              <div className="sj-frame p-5 space-y-3">
                <h3 className="text-sm font-mono uppercase text-[var(--sj-ink)]">
                  {isFr ? "Crédits & Assets autorisés" : "Credits & Assets"}
                </h3>
                <ul className="space-y-1.5 text-sm text-[var(--sj-ink-2)]">
                  <li>
                    {isFr
                      ? "Outils CLI : auteur solo (licence MIT / Apache-2.0)"
                      : "CLI tools: solo author (MIT / Apache-2.0 licensed)"}
                  </li>
                  <li>
                    {isFr
                      ? "Collaborations créditées : Papyrus, Modulis Tech, Kernel Forge"
                      : "Credited collaborations: Papyrus, Modulis Tech, Kernel Forge"}
                  </li>
                  <li>
                    {isFr
                      ? "Communautés : AWS Cloud Club, GDG Yaoundé, Django Cameroon"
                      : "Communities: AWS Cloud Club, GDG Yaoundé, Django Cameroon"}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            7. ABOUT — Concise Background, Approach & Real Credentials
            ========================================================= */}
        <section id="about" className="py-20 sm:py-24 border-b border-[var(--sj-line)]">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 space-y-3">
                <p className="text-xs font-mono uppercase tracking-widest text-[var(--sj-cyan)]">
                  {isFr ? "À propos" : "About"}
                </p>
                <h2 className="sj-h2 text-3xl sm:text-4xl">
                  {isFr
                    ? "Parcours & méthode de travail."
                    : "Background & working approach."}
                </h2>
              </div>
              <div className="lg:col-span-7 space-y-4">
                <p className="text-base text-[var(--sj-ink-2)] leading-relaxed">
                  {isFr ? about.bio.fr : about.bio.en}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  {(about.pillars || []).map((pillar, i) => (
                    <div
                      key={pillar.index || i}
                      className="rounded-xl border border-[var(--sj-line)] bg-[var(--sj-surface)] p-4 space-y-1.5"
                    >
                      <div className="text-xs font-mono text-[var(--sj-emerald)]">
                        {pillar.index || `0${i + 1}`}
                      </div>
                      <h3 className="font-bold text-sm">
                        {isFr ? pillar.title : pillar.title_en || pillar.title}
                      </h3>
                      <p className="text-xs text-[var(--sj-ink-2)] leading-relaxed">
                        {isFr
                          ? pillar.summary
                          : pillar.summary_en || pillar.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Supplied Credentials Only (Credly + Coursera) */}
            <div className="space-y-5 pt-4 border-t border-[var(--sj-line)]">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <Award className="w-5 h-5 text-[var(--sj-emerald)]" />
                  {isFr
                    ? "Accréditations vérifiables (Credly & Coursera)"
                    : "Verifiable Credentials (Credly & Coursera)"}
                </h3>
                {settings.credlyUrl && (
                  <a
                    href={settings.credlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-[var(--sj-cyan)] hover:underline inline-flex items-center gap-1"
                  >
                    Credly <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {credlyBadges.map((b) => (
                  <a
                    key={b.id}
                    href={b.badgeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-[var(--sj-line)] bg-[var(--sj-surface)] p-3.5 flex items-center gap-3 hover:border-[var(--sj-cyan)] transition-colors"
                  >
                    <img
                      src={b.imageUrl}
                      alt={b.title}
                      width={44}
                      height={44}
                      loading="lazy"
                      className="w-11 h-11 rounded-md object-contain bg-white p-0.5 shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-bold leading-snug line-clamp-2">
                        {isFr ? b.title : b.title_en || b.title}
                      </div>
                      <div className="text-[11px] font-mono text-[var(--sj-ink-2)] mt-0.5">
                        {b.issuer} · {b.date}
                      </div>
                    </div>
                  </a>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {certifications.slice(0, 6).map((cert, i) => (
                  <a
                    key={cert.id || i}
                    href={cert.verificationUrl || cert.url || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-[var(--sj-line)] bg-[var(--sj-surface)] p-4 flex flex-col justify-between gap-2 hover:border-[var(--sj-emerald)] transition-colors"
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-[var(--sj-cyan)]">
                        {cert.platform} · {cert.date}
                      </span>
                      {cert.grade && (
                        <span className="text-[var(--sj-emerald)] font-semibold">
                          {cert.grade}
                        </span>
                      )}
                    </div>
                    <div className="text-sm font-semibold leading-snug">
                      {isFr ? cert.name : cert.name_en || cert.name}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            8. CONTACT — One Primary Action + Clear Response Expectation
            ========================================================= */}
        <section id="contact" className="py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="sj-frame p-6 sm:p-10 space-y-6">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-mono uppercase tracking-widest text-[var(--sj-emerald)]">
                  Contact
                </p>
                <h2 className="sj-h2 text-3xl sm:text-4xl">
                  {isFr
                    ? "Discutons de votre prochain système ou outil."
                    : "Let's discuss your next system or tool."}
                </h2>
                <p className="text-sm sm:text-base text-[var(--sj-ink-2)] leading-relaxed">
                  {isFr
                    ? "Disponible pour des rôles d'ingénierie, audits sécurité applicative et collaborations techniques. Réponse habituelle sous 24 à 48 heures ouvrées (Yaoundé, UTC+1)."
                    : "Open to engineering roles, application security audits, and technical collaborations. Typical response within 24–48 business hours (Yaoundé, UTC+1)."}
                </p>
              </div>

              {/* Single Primary Action + Copy */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`mailto:${settings.contactEmail}?subject=${encodeURIComponent(
                    isFr ? "Prise de contact — Portfolio" : "Portfolio Inquiry"
                  )}`}
                  className="sj-btn"
                >
                  <Mail className="w-4 h-4" />
                  {settings.contactEmail}
                </a>
                <button
                  type="button"
                  onClick={() => copyText("contact-email", settings.contactEmail)}
                  className="sj-btn sj-btn--ghost"
                >
                  {copiedKey === "contact-email" ? (
                    <>
                      <Check className="w-4 h-4 text-[var(--sj-emerald)]" />
                      {isFr ? "Adresse copiée" : "Email copied"}
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      {isFr ? "Copier l'email" : "Copy email"}
                    </>
                  )}
                </button>
              </div>

              {/* Public Professional Links */}
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-[var(--sj-line)] text-sm font-mono">
                {settings.contactGithub && (
                  <a
                    href={settings.contactGithub}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[var(--sj-ink-2)] hover:text-[var(--sj-cyan)]"
                  >
                    <Github className="w-4 h-4" /> GitHub (SKJUV)
                  </a>
                )}
                {settings.contactLinkedin && (
                  <a
                    href={settings.contactLinkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[var(--sj-ink-2)] hover:text-[var(--sj-cyan)]"
                  >
                    <Linkedin className="w-4 h-4" /> LinkedIn
                  </a>
                )}
                {settings.credlyUrl && (
                  <a
                    href={settings.credlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[var(--sj-ink-2)] hover:text-[var(--sj-cyan)]"
                  >
                    <Award className="w-4 h-4" /> Credly
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =========================================================
          FOOTER
          ========================================================= */}
      <footer className="border-t border-[var(--sj-line)] py-8">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[var(--sj-ink-2)]">
          <div className="flex items-center gap-2.5">
            <img
              src="/icon.svg"
              alt="SJ"
              width={24}
              height={24}
              className="w-6 h-6 rounded-md"
            />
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
            <Terminal className="w-3.5 h-3.5" />
            <span>{isFr ? "Haut de page" : "Back to top"}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </footer>
    </div>
  );
}
