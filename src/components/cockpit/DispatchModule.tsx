"use client";

import { useState } from "react";
import {
  Github,
  Linkedin,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Copy,
  Check,
  Contact,
} from "lucide-react";
import { useLanguage } from "@/providers/LanguageProvider";
import type { Settings } from "@/lib/content";

interface DispatchModuleProps {
  settings: Settings;
}

export default function DispatchModule({ settings }: DispatchModuleProps) {
  const { locale } = useLanguage();

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);

  const contactEmail = settings.contactEmail || "sinengjuvenal@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadVCard = () => {
    const vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "N:SINENG KENGNI;Juvenal;;;",
      "FN:SINENG KENGNI Juvenal (SKJUV)",
      "TITLE:Systems & Security-First Software Architect",
      `EMAIL;TYPE=INTERNET:${contactEmail}`,
      "URL:https://sineng-juvenal.me",
      `URL:${settings.contactGithub || "https://github.com/SKJUV"}`,
      "ADR;TYPE=WORK:;;Yaounde;;;Cameroon",
      "NOTE:Rust, Next.js 15, Django 5.2, MCP AI, Cybersecurity",
      "END:VCARD",
    ].join("\r\n");

    const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "juvenal-sineng-kengni.vcf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrorMsg(
          data.error ||
            (locale === "fr" ? "Erreur lors de l'envoi" : "Failed to send")
        );
        return;
      }

      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus("idle"), 6000);
    } catch {
      setStatus("error");
      setErrorMsg(
        locale === "fr"
          ? "Erreur de connexion. Réessayez."
          : "Connection error. Please retry."
      );
    }
  };

  return (
    <div className="p-5 sm:p-8 lg:p-10 space-y-12">
      <div className="grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[var(--kx-oxide)]">
              MODULE_05 // DIRECT_DISPATCH
            </span>
            <h2 className="kx-h2 text-3xl sm:text-5xl text-[var(--kx-ink)]">
              {locale === "fr" ? "Concevons des " : "Let's build "}
              <span className="kx-serif-accent text-[var(--kx-oxide)] font-normal">
                {locale === "fr" ? "systèmes résilients." : "resilient systems."}
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[var(--kx-ink-2)] leading-relaxed">
              {locale === "fr"
                ? "Disponible pour des postes d'ingénierie backend/systèmes, audits applicatifs, architectures SaaS et projets à fort impact."
                : "Available for systems & backend engineering roles, security audits, SaaS architecture, and high-impact builds."}
            </p>
          </div>

          <div className="py-4 border-t border-b border-[var(--kx-line)] flex items-center justify-between gap-2">
            <span className="font-mono text-sm font-semibold text-[var(--kx-ink)] truncate">
              {contactEmail}
            </span>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="px-3 py-1.5 rounded-[4px] bg-[var(--kx-surface)] border border-[var(--kx-line)] text-xs font-mono font-bold text-[var(--kx-ink)] hover:border-[var(--kx-oxide)] hover:text-[var(--kx-oxide)] transition-colors inline-flex items-center gap-1.5 shrink-0"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[var(--kx-ok)]" />
                  <span>COPIED</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>COPY</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleDownloadVCard}
              className="kx-btn kx-btn--sm kx-chamfer font-mono"
            >
              <Contact className="w-4 h-4" />
              <span>
                {locale === "fr" ? "VCARD (.VCF)" : "SAVE VCARD (.VCF)"}
              </span>
            </button>

            <a
              href={settings.contactGithub || "https://github.com/SKJUV"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[6px] border border-[var(--kx-line)] bg-[var(--kx-surface)] text-xs font-mono font-semibold text-[var(--kx-ink)] hover:border-[var(--kx-oxide)] hover:text-[var(--kx-oxide)] transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GITHUB</span>
            </a>

            <a
              href={
                settings.contactLinkedin ||
                "https://cm.linkedin.com/in/juvenal-sineng-kengni"
              }
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[6px] border border-[var(--kx-line)] bg-[var(--kx-surface)] text-xs font-mono font-semibold text-[var(--kx-ink)] hover:border-[var(--kx-indigo)] hover:text-[var(--kx-indigo)] transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LINKEDIN</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div
            className="p-6 sm:p-7 rounded-xl bg-[var(--kx-surface)] border border-[var(--kx-line)] space-y-5"
            style={{ boxShadow: "var(--kx-shadow)" }}
          >
            <div className="flex items-center justify-between border-b border-[var(--kx-line)] pb-3 font-mono text-xs text-[var(--kx-ink-2)]">
              <span>// DISPATCH_FORM</span>
              <span>YAOUNDÉ, CM (UTC+1)</span>
            </div>

            {status === "success" ? (
              <div className="p-8 rounded-[8px] bg-[var(--kx-surface-2)] border border-[var(--kx-ok)]/40 text-center space-y-3">
                <CheckCircle2 className="w-8 h-8 text-[var(--kx-ok)] mx-auto" />
                <p className="text-sm font-mono font-bold text-[var(--kx-ink)]">
                  {locale === "fr"
                    ? "MESSAGE_TRANSMIS // Réponse sous 24h"
                    : "TRANSMISSION_SENT // Response within 24h"}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {status === "error" && (
                  <div className="p-3 rounded-[6px] border border-[var(--kx-oxide)] bg-[var(--kx-oxide-soft)] text-[var(--kx-oxide)] text-xs font-mono flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono text-[var(--kx-ink-2)]">
                      {locale === "fr" ? "Nom / Organisation" : "Name / Org"}
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={100}
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder={locale === "fr" ? "ex: Alex M." : "e.g. Alex M."}
                      className="w-full px-3.5 py-2.5 rounded-[6px] border border-[var(--kx-line)] bg-[var(--kx-bg)] text-[var(--kx-ink)] text-sm placeholder:text-[var(--kx-ink-2)]/50 focus:outline-none focus:border-[var(--kx-oxide)]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono text-[var(--kx-ink-2)]">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="contact@domain.com"
                      className="w-full px-3.5 py-2.5 rounded-[6px] border border-[var(--kx-line)] bg-[var(--kx-bg)] text-[var(--kx-ink)] text-sm placeholder:text-[var(--kx-ink-2)]/50 focus:outline-none focus:border-[var(--kx-oxide)]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-mono text-[var(--kx-ink-2)]">
                    {locale === "fr" ? "Sujet" : "Subject"}
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={200}
                    value={form.subject}
                    onChange={(e) =>
                      setForm({ ...form, subject: e.target.value })
                    }
                    placeholder={
                      locale === "fr"
                        ? "Architecture, audit sécurité, mission..."
                        : "Architecture, security audit, role..."
                    }
                    className="w-full px-3.5 py-2.5 rounded-[6px] border border-[var(--kx-line)] bg-[var(--kx-bg)] text-[var(--kx-ink)] text-sm placeholder:text-[var(--kx-ink-2)]/50 focus:outline-none focus:border-[var(--kx-oxide)]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-mono text-[var(--kx-ink-2)]">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    maxLength={5000}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    placeholder={
                      locale === "fr"
                        ? "Détails de votre projet ou besoin..."
                        : "Details about your project or inquiry..."
                    }
                    className="w-full px-3.5 py-2.5 rounded-[6px] border border-[var(--kx-line)] bg-[var(--kx-bg)] text-[var(--kx-ink)] text-sm placeholder:text-[var(--kx-ink-2)]/50 focus:outline-none focus:border-[var(--kx-oxide)] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="kx-btn kx-chamfer w-full font-mono"
                >
                  {status === "sending" ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  <span>
                    {status === "sending"
                      ? locale === "fr"
                        ? "TRANSMISSION..."
                        : "DISPATCHING..."
                      : locale === "fr"
                      ? "ENVOYER LE MESSAGE"
                      : "TRANSMIT DISPATCH"}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Colophon Signature */}
      <div
        className="pt-6 border-t border-[var(--kx-line)] flex flex-wrap items-baseline justify-between gap-4 select-none"
        aria-hidden="true"
      >
        <p className="text-[clamp(2rem,6vw,4.5rem)] font-extrabold tracking-tighter leading-none text-[var(--kx-ink)]">
          SINENG KENGNI
        </p>
        <p className="kx-serif-accent text-[clamp(1.8rem,5vw,3.8rem)] leading-none text-[var(--kx-oxide)]">
          — Juvenal // SKJUV
        </p>
      </div>
    </div>
  );
}
