"use client";

import { useState, useRef, useEffect } from "react";
import { Terminal as TerminalIcon, ShieldCheck, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/providers/LanguageProvider";
import type { SecuritySkill, Settings } from "@/lib/content";

interface SecurityModuleProps {
  securitySkills: SecuritySkill[];
  settings: Settings;
  credentialsCount: number;
}

interface TerminalEntry {
  cmd: string;
  out: string;
}

export default function SecurityModule({
  securitySkills,
  settings,
  credentialsCount,
}: SecurityModuleProps) {
  const { locale, td } = useLanguage();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [termInput, setTermInput] = useState("");
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      cmd: "whoami",
      out: "SINENG KENGNI Juvenal (SKJUV) — Systems & Security Architect @ Yaoundé, CM",
    },
    {
      cmd: "audit --posture",
      out: "CSP Strict · HSTS Preload · HMAC-SHA256 Sessions · Postgres RLS · Rust Zeroize",
    },
    {
      cmd: "stack --active",
      out: "Rust (Tokio/PTY) · Next.js 15 · Python / Django 5.2 · PostgreSQL 17 · MCP",
    },
  ]);
  const termEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    termEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const runCommand = (rawCmd: string) => {
    const clean = rawCmd.trim().toLowerCase();
    if (!clean) return;
    if (clean === "clear") {
      setHistory([]);
      return;
    }

    let out = "";
    if (clean === "help") {
      out = "Commands: whoami | projects | stack | audit | certs | contact | clear";
    } else if (clean === "whoami") {
      out =
        "SINENG KENGNI Juvenal (SKJUV) — ICT4D @ UY1, Backend @ Papyrus, Contributor @ Modulis, AWS Core Team.";
    } else if (clean === "projects") {
      out =
        "skipper-360 (Rust) · papyrus.tech · Modulis Profils · PawaSupply Score · api-quick (NPM) · LocalMind (MCP) · form-ateliers · BeThere";
    } else if (clean === "stack") {
      out =
        "Rust, TypeScript, Next.js 15, Python/Django 5.2, Node.js, PostgreSQL 17, Redis, Docker, MCP";
    } else if (clean === "audit") {
      out =
        "OWASP Top 10 Checked · Timing-safe HMAC Auth · Zero plaintext secrets · Non-root Docker";
    } else if (clean === "certs") {
      out = `${credentialsCount} Verified Credentials — Google Cloud Cybersecurity, IBM Pentest & Crypto, AWS Cloud Club.`;
    } else if (clean === "contact") {
      out = `Email: ${settings.contactEmail} | GitHub: github.com/SKJUV`;
    } else {
      out = `Unknown command "${clean}". Type "help" for available commands.`;
    }

    setHistory((prev) => [...prev, { cmd: rawCmd.trim(), out }]);
  };

  const activeControl = securitySkills[selectedIdx] || securitySkills[0];

  return (
    <div className="p-5 sm:p-8 lg:p-10 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-[var(--kx-line)]">
        <div className="space-y-1.5">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[var(--kx-oxide)]">
            MODULE_03 // SECURITY_LAB &amp; SHELL
          </span>
          <h2 className="kx-h2 text-2xl sm:text-4xl text-[var(--kx-ink)]">
            {locale === "fr" ? "Posture interactive, " : "Interactive posture, "}
            <span className="kx-serif-accent text-[var(--kx-oxide)] font-normal">
              {locale === "fr" ? "zéro angle mort." : "zero blind spots."}
            </span>
          </h2>
        </div>

        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] bg-[var(--kx-ok-soft)] text-[var(--kx-ok)] font-mono text-xs font-bold">
          <ShieldCheck className="w-4 h-4" />
          <span>ZERO-TRUST HARDENED</span>
        </span>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Left 6 Cols: Threat Layers */}
        <div className="lg:col-span-6 rounded-xl border border-[var(--kx-line-strong)] bg-[var(--kx-surface)] p-5 sm:p-6 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between font-mono text-xs text-[var(--kx-ink-2)]">
              <span className="font-bold text-[var(--kx-oxide)]">
                DEFENSE_LAYERS // {securitySkills.length} CONTROLS
              </span>
              <span>CLICK LAYER</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {securitySkills.map((sec, idx) => {
                const active = idx === selectedIdx;
                return (
                  <button
                    key={sec.title}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`text-left px-3 py-2.5 rounded-[6px] border text-xs font-semibold transition-all ${
                      active
                        ? "bg-[var(--kx-oxide)] text-[var(--kx-on-accent)] border-transparent"
                        : "bg-[var(--kx-surface-2)] text-[var(--kx-ink)] border-[var(--kx-line)] hover:border-[var(--kx-oxide)]"
                    }`}
                  >
                    <span className="block font-mono text-[10px] opacity-75">
                      L0{idx + 1}
                    </span>
                    <span className="line-clamp-1">
                      {td(sec.title, sec.title_en)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {activeControl && (
            <div
              key={activeControl.title}
              className="kx-stage-enter p-5 rounded-[8px] bg-[var(--kx-surface-2)] border border-[var(--kx-line)] space-y-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-[var(--kx-ink)]">
                  {td(activeControl.title, activeControl.title_en)}
                </h3>
                <CheckCircle2 className="w-4 h-4 text-[var(--kx-ok)] shrink-0" />
              </div>
              <p className="text-sm text-[var(--kx-ink-2)] leading-relaxed">
                {td(activeControl.description, activeControl.description_en)}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {activeControl.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-mono px-2.5 py-0.5 rounded-[4px] bg-[var(--kx-surface)] border border-[var(--kx-line)] text-[var(--kx-ink)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right 6 Cols: Interactive Shell */}
        <div
          className="lg:col-span-6 rounded-xl border border-[var(--kx-line-strong)] bg-[var(--kx-surface)] overflow-hidden flex flex-col"
          style={{ boxShadow: "var(--kx-shadow)" }}
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--kx-line)] bg-[var(--kx-surface-2)] font-mono text-xs">
            <span className="inline-flex items-center gap-2 font-bold text-[var(--kx-ink)]">
              <TerminalIcon className="w-3.5 h-3.5 text-[var(--kx-oxide)]" />
              skjuv@yaounde — bash
            </span>
            <span className="text-[10px] text-[var(--kx-ink-2)]">
              INTERACTIVE_SHELL
            </span>
          </div>

          <div className="p-5 font-mono text-xs flex-1 flex flex-col justify-between gap-4">
            <div className="h-[240px] overflow-y-auto space-y-3 pr-1">
              {history.map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="text-[var(--kx-oxide)] font-bold">
                    $ {item.cmd}
                  </div>
                  <div className="text-[var(--kx-ink-2)] pl-3 leading-relaxed">
                    {item.out}
                  </div>
                </div>
              ))}
              <div ref={termEndRef} />
            </div>

            <div className="space-y-3 pt-3 border-t border-[var(--kx-line)]">
              <div className="flex flex-wrap gap-1.5">
                {["audit", "projects", "stack", "certs", "help", "clear"].map(
                  (c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => runCommand(c)}
                      className="px-2.5 py-1 rounded-[4px] bg-[var(--kx-surface-2)] border border-[var(--kx-line)] text-[11px] text-[var(--kx-ink-2)] hover:text-[var(--kx-oxide)] hover:border-[var(--kx-oxide)] transition-colors"
                    >
                      {c}
                    </button>
                  )
                )}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  runCommand(termInput);
                  setTermInput("");
                }}
                className="flex items-center gap-2 bg-[var(--kx-surface-2)] rounded-[6px] px-3 py-2.5 border border-[var(--kx-line)] focus-within:border-[var(--kx-oxide)] transition-colors"
              >
                <span className="text-[var(--kx-oxide)] font-bold">&gt;</span>
                <input
                  type="text"
                  value={termInput}
                  onChange={(e) => setTermInput(e.target.value)}
                  placeholder={
                    locale === "fr"
                      ? "Taper une commande (help, audit, projects)..."
                      : "Type a command (help, audit, projects)..."
                  }
                  className="flex-1 bg-transparent text-[var(--kx-ink)] placeholder:text-[var(--kx-ink-2)]/50 focus:outline-none text-xs"
                />
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
