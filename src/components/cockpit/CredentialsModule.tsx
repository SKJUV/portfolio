"use client";

import { useState } from "react";
import { ExternalLink, Eye, X, Award } from "lucide-react";
import { useLanguage } from "@/providers/LanguageProvider";
import type {
  SkillCategory,
  Certification,
  CredlyBadge,
} from "@/lib/content";

interface CredentialsModuleProps {
  skills: SkillCategory[];
  certifications: Certification[];
  credlyBadges: CredlyBadge[];
  credlyProfileUrl?: string;
}

export default function CredentialsModule({
  skills,
  certifications,
  credlyBadges,
  credlyProfileUrl = "https://www.credly.com/users/juvenal-sineng",
}: CredentialsModuleProps) {
  const { locale, td } = useLanguage();
  const [subTab, setSubTab] = useState<"skills" | "creds">("skills");
  const [certFilter, setCertFilter] = useState<"all" | "credly" | "coursera">(
    "all"
  );
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  const specialization = certifications.find((c) => c.isSpecialization);
  const otherCerts = certifications.filter((c) => !c.isSpecialization);
  const totalCerts = credlyBadges.length + certifications.length;

  return (
    <div className="p-5 sm:p-8 lg:p-10 space-y-8">
      {/* Header + Sub-Tab Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 pb-5 border-b border-[var(--kx-line)]">
        <div className="space-y-1.5">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[var(--kx-indigo)]">
            MODULE_04 // CAPABILITIES &amp; CREDENTIALS
          </span>
          <h2 className="kx-h2 text-2xl sm:text-4xl text-[var(--kx-ink)]">
            {subTab === "skills"
              ? locale === "fr"
                ? "Matrice technique"
                : "Technical range"
              : locale === "fr"
              ? `${totalCerts} titres vérifiés`
              : `${totalCerts} verified titles`}
          </h2>
        </div>

        <div className="inline-flex p-1 rounded-[8px] border border-[var(--kx-line)] bg-[var(--kx-surface-2)] font-mono text-xs">
          <button
            type="button"
            onClick={() => setSubTab("skills")}
            className={`px-3.5 py-2 rounded-[6px] font-bold transition-colors ${
              subTab === "skills"
                ? "bg-[var(--kx-oxide)] text-[var(--kx-on-accent)]"
                : "text-[var(--kx-ink-2)] hover:text-[var(--kx-ink)]"
            }`}
          >
            STACK [{skills.length}]
          </button>
          <button
            type="button"
            onClick={() => setSubTab("creds")}
            className={`px-3.5 py-2 rounded-[6px] font-bold transition-colors ${
              subTab === "creds"
                ? "bg-[var(--kx-oxide)] text-[var(--kx-on-accent)]"
                : "text-[var(--kx-ink-2)] hover:text-[var(--kx-ink)]"
            }`}
          >
            CREDENTIALS [{totalCerts}]
          </button>
        </div>
      </div>

      {subTab === "skills" ? (
        <div className="kx-stage-enter border-t border-[var(--kx-line-strong)]">
          {skills.map((category, idx) => {
            const isIndigo = idx % 2 === 1;
            return (
              <div
                key={category.title}
                className={`kx-row ${
                  isIndigo ? "kx-row--indigo" : ""
                } px-3 sm:px-5 py-6 grid lg:grid-cols-12 gap-5 items-center`}
              >
                <div className="lg:col-span-5 space-y-1">
                  <div className="flex items-center gap-3">
                    <span
                      className={`font-mono text-xs font-bold kx-tnum ${
                        isIndigo
                          ? "text-[var(--kx-indigo)]"
                          : "text-[var(--kx-oxide)]"
                      }`}
                    >
                      CAP_0{idx + 1}
                    </span>
                    <h3 className="text-xl font-bold text-[var(--kx-ink)]">
                      {td(category.title, category.title_en)}
                    </h3>
                  </div>
                  {(category.tagline || category.tagline_en) && (
                    <p className="text-xs sm:text-sm text-[var(--kx-ink-2)]">
                      {td(category.tagline || "", category.tagline_en)}
                    </p>
                  )}
                </div>

                <div className="lg:col-span-7 flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 rounded-[4px] border border-[var(--kx-line)] bg-[var(--kx-surface)] text-xs font-mono font-medium text-[var(--kx-ink)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="kx-stage-enter space-y-8">
          {/* Cert Filter Pills */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "all", label: `ALL [${totalCerts}]` },
                  { id: "credly", label: `CREDLY [${credlyBadges.length}]` },
                  { id: "coursera", label: `COURSERA [${certifications.length}]` },
                ] as const
              ).map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setCertFilter(btn.id)}
                  className={`px-3 py-1.5 rounded-[6px] text-xs font-mono font-bold border transition-colors ${
                    certFilter === btn.id
                      ? "bg-[var(--kx-oxide)] text-[var(--kx-on-accent)] border-transparent"
                      : "bg-[var(--kx-surface)] text-[var(--kx-ink)] border-[var(--kx-line)] hover:border-[var(--kx-oxide)]"
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            {credlyProfileUrl && (
              <a
                href={credlyProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs font-bold text-[var(--kx-oxide)] hover:underline inline-flex items-center gap-1"
              >
                <span>CREDLY PROFILE</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          {specialization &&
            (certFilter === "all" || certFilter === "coursera") && (
              <div className="kx-chamfer relative overflow-hidden rounded-xl bg-[var(--kx-surface)] border border-[var(--kx-oxide-border)] p-6 sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-[var(--kx-oxide)]"
                />
                <div className="grid lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-8 space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] bg-[var(--kx-oxide-soft)] text-[var(--kx-oxide)] text-xs font-mono font-bold">
                      <Award className="w-3.5 h-3.5" />
                      <span>GOOGLE CLOUD · 2026</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[var(--kx-ink)]">
                      {td(specialization.name, specialization.name_en)}
                    </h3>
                    {specialization.description && (
                      <p className="text-sm text-[var(--kx-ink-2)] leading-relaxed">
                        {td(
                          specialization.description,
                          specialization.description_en
                        )}
                      </p>
                    )}
                  </div>

                  <div className="lg:col-span-4 flex flex-wrap lg:flex-col items-start lg:items-end gap-2.5">
                    {specialization.imageUrl && (
                      <button
                        type="button"
                        onClick={() => setSelectedCert(specialization)}
                        className="kx-btn kx-btn--sm kx-chamfer font-mono"
                      >
                        <Eye className="w-4 h-4" />
                        <span>{locale === "fr" ? "APERÇU" : "PREVIEW"}</span>
                      </button>
                    )}
                    {specialization.verificationUrl && (
                      <a
                        href={specialization.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="kx-btn kx-btn--outline kx-btn--sm font-mono"
                      >
                        <span>VERIFY</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )}

          {credlyBadges.length > 0 &&
            (certFilter === "all" || certFilter === "credly") && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {credlyBadges.map((badge) => (
                  <a
                    key={badge.id}
                    href={badge.badgeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-xl border border-[var(--kx-line)] bg-[var(--kx-surface)] hover:border-[var(--kx-oxide)] transition-colors flex flex-col justify-between gap-3 group"
                  >
                    <div className="space-y-2.5 text-center">
                      <div className="w-14 h-14 mx-auto flex items-center justify-center p-1 rounded-[8px] bg-[var(--kx-surface-2)] border border-[var(--kx-line)]">
                        <img
                          src={badge.imageUrl}
                          alt={badge.title}
                          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform"
                          loading="lazy"
                        />
                      </div>
                      <h4 className="text-xs font-bold text-[var(--kx-ink)] line-clamp-2">
                        {td(badge.title, badge.title_en)}
                      </h4>
                      <p className="text-[11px] font-mono text-[var(--kx-ink-2)]">
                        {badge.issuer} · {badge.date}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-[var(--kx-line)] flex items-center justify-between text-[10px] font-mono font-bold text-[var(--kx-indigo)]">
                      <span>VERIFIED</span>
                      <ExternalLink className="w-3 h-3" />
                    </div>
                  </a>
                ))}
              </div>
            )}

          {otherCerts.length > 0 &&
            (certFilter === "all" || certFilter === "coursera") && (
              <div className="border-t border-b border-[var(--kx-line-strong)] divide-y divide-[var(--kx-line)]">
                {otherCerts.map((cert) => (
                  <div
                    key={cert.id}
                    className="py-3.5 px-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[var(--kx-surface)]/70 transition-colors"
                  >
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-sm font-bold text-[var(--kx-ink)]">
                          {td(cert.name, cert.name_en)}
                        </h4>
                        {cert.grade && (
                          <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-[4px] bg-[var(--kx-ok-soft)] text-[var(--kx-ok)] kx-tnum">
                            {cert.grade}
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-mono text-[var(--kx-ink-2)]">
                        {cert.platform} · {cert.date}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {cert.imageUrl && (
                        <button
                          type="button"
                          onClick={() => setSelectedCert(cert)}
                          className="inline-grid place-items-center w-9 h-9 rounded-[6px] border border-[var(--kx-line)] bg-[var(--kx-surface)] text-[var(--kx-ink-2)] hover:text-[var(--kx-oxide)] hover:border-[var(--kx-oxide)] transition-colors"
                          aria-label="Preview"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      )}
                      {cert.verificationUrl && (
                        <a
                          href={cert.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] border border-[var(--kx-line)] bg-[var(--kx-surface)] text-xs font-mono font-semibold text-[var(--kx-ink)] hover:border-[var(--kx-oxide)] hover:text-[var(--kx-oxide)] transition-colors"
                        >
                          <span>VERIFY</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
        </div>
      )}

      {/* Lightbox */}
      {selectedCert && (
        <div
          className="kx-animate-backdrop fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="kx-animate-modal bg-[var(--kx-surface)] border border-[var(--kx-line-strong)] rounded-xl max-w-2xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 bg-[var(--kx-surface-2)] border-b border-[var(--kx-line)]">
              <div className="space-y-0.5 min-w-0 pr-4">
                <h3 className="text-sm font-bold truncate">
                  {td(selectedCert.name, selectedCert.name_en)}
                </h3>
                <p className="text-xs font-mono text-[var(--kx-ink-2)]">
                  {selectedCert.platform} · {selectedCert.date}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="w-8 h-8 rounded-[4px] border border-[var(--kx-line)] bg-[var(--kx-surface)] hover:border-[var(--kx-oxide)] grid place-items-center shrink-0"
                aria-label="Fermer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 bg-[var(--kx-surface-2)] flex items-center justify-center max-h-[70vh] overflow-auto">
              <img
                src={selectedCert.imageUrl}
                alt={selectedCert.name}
                className="max-h-[60vh] object-contain rounded-[8px] border border-[var(--kx-line)]"
              />
            </div>

            <div className="px-5 py-4 border-t border-[var(--kx-line)] flex items-center justify-between gap-3">
              <span className="text-xs font-mono text-[var(--kx-ink-2)]">
                {selectedCert.grade
                  ? `Score: ${selectedCert.grade}`
                  : "Officially Verified"}
              </span>
              {selectedCert.verificationUrl && (
                <a
                  href={selectedCert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kx-btn kx-btn--sm kx-chamfer font-mono"
                >
                  <span>VERIFY ONLINE</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
