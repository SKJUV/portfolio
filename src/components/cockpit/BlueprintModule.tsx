"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/providers/LanguageProvider";
import type { AboutData } from "@/lib/content";

interface BlueprintModuleProps {
  data: AboutData;
}

export default function BlueprintModule({ data }: BlueprintModuleProps) {
  const { locale, td } = useLanguage();
  const [activeIdx, setActiveIdx] = useState(0);

  const pillars = data.pillars || [];
  const experiences = data.experiences || [];
  const communities = data.communities || [];

  const chapters = [
    ...pillars.map((p, idx) => ({
      id: `pillar-${idx}`,
      tag: locale === "fr" ? "PRINCIPE_D'INGÉNIERIE" : "ENGINEERING_PRINCIPLE",
      title: td(p.title, p.title_en),
      summary: td(p.summary, p.summary_en),
      meta:
        idx === 0
          ? "HMAC · RBAC · ZEROIZE"
          : idx === 1
          ? "RUST · TS · DJANGO"
          : "3G/4G · PROD OPS",
    })),
    {
      id: "ecosystem",
      tag: locale === "fr" ? "TERRAIN & COMMUNAUTÉ" : "FIELD & ECOSYSTEM",
      title:
        locale === "fr"
          ? "Impact & Leadership Tech"
          : "Ecosystem & Field Impact",
      summary: td(data.bio.fr, data.bio.en),
      meta: communities.slice(0, 3).join(" · "),
    },
  ];

  const current = chapters[activeIdx] || chapters[0];

  return (
    <div className="p-5 sm:p-8 lg:p-10 space-y-10">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-[var(--kx-line)]">
        <div className="space-y-1.5">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[var(--kx-oxide)]">
            MODULE_02 // BLUEPRINT &amp; FIELD_OPS
          </span>
          <h2 className="kx-h2 text-2xl sm:text-4xl text-[var(--kx-ink)]">
            {locale === "fr" ? "Méthode & " : "Method & "}
            <span className="kx-serif-accent text-[var(--kx-oxide)] font-normal">
              {locale === "fr" ? "engagements." : "field record."}
            </span>
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {communities.map((comm) => (
            <span
              key={comm}
              className="px-2.5 py-1 rounded-[4px] border border-[var(--kx-line)] bg-[var(--kx-surface)] text-[11px] font-mono text-[var(--kx-ink-2)]"
            >
              {comm}
            </span>
          ))}
        </div>
      </div>

      {/* Interactive Chapter Counter + Selector */}
      <div className="grid lg:grid-cols-12 gap-8 items-center pb-8 border-b border-[var(--kx-line)]">
        <div className="lg:col-span-5 space-y-5">
          <div className="flex items-baseline gap-3">
            <span className="text-[clamp(4.2rem,10vw,7.5rem)] font-black leading-[0.82] tracking-[-0.06em] text-[var(--kx-ink)] kx-tnum">
              0{activeIdx + 1}
            </span>
            <span className="font-mono text-xs text-[var(--kx-ink-2)]">
              / 0{chapters.length}
            </span>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            {chapters.map((ch, idx) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`py-2 px-2 rounded-[4px] font-mono text-xs font-bold border transition-all ${
                  idx === activeIdx
                    ? "bg-[var(--kx-oxide)] text-[var(--kx-on-accent)] border-transparent"
                    : "bg-[var(--kx-surface)] text-[var(--kx-ink-2)] border-[var(--kx-line)] hover:border-[var(--kx-oxide)]"
                }`}
              >
                0{idx + 1}
              </button>
            ))}
          </div>
        </div>

        {current && (
          <div
            key={current.id}
            className="lg:col-span-7 kx-stage-enter space-y-3 p-6 rounded-xl bg-[var(--kx-surface)] border border-[var(--kx-line-strong)]"
            style={{ boxShadow: "var(--kx-shadow)" }}
          >
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="text-[var(--kx-oxide)] font-bold">
                0{activeIdx + 1} // {current.tag}
              </span>
              <span className="text-[var(--kx-ink-2)]">{current.meta}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-[var(--kx-ink)]">
              {current.title}
            </h3>
            <p className="text-sm sm:text-base text-[var(--kx-ink-2)] leading-relaxed">
              {current.summary}
            </p>
          </div>
        )}
      </div>

      {/* Hairline Production & Community Timeline */}
      <div className="space-y-4">
        <span className="block font-mono text-xs font-bold uppercase tracking-wider text-[var(--kx-indigo)]">
          // PRODUCTION_EXPERIENCES &amp; COLLABORATIONS
        </span>

        <div className="divide-y divide-[var(--kx-line)] border-t border-b border-[var(--kx-line-strong)]">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="py-5 grid md:grid-cols-12 gap-4 items-start hover:bg-[var(--kx-surface)]/60 px-2 -mx-2 rounded transition-colors"
            >
              <div className="md:col-span-4 space-y-0.5">
                <div className="flex items-center gap-2 font-mono text-[11px]">
                  <span className="text-[var(--kx-oxide)] font-bold uppercase">
                    {exp.type}
                  </span>
                  <span className="text-[var(--kx-ink-2)]">· {exp.period}</span>
                </div>
                <h4 className="text-base font-bold text-[var(--kx-ink)]">
                  {exp.organization}
                </h4>
                <p className="text-xs font-semibold text-[var(--kx-indigo)]">
                  {td(exp.role, exp.role_en)}
                </p>
              </div>

              <div className="md:col-span-6">
                <p className="text-sm text-[var(--kx-ink-2)] leading-relaxed">
                  {td(exp.summary, exp.summary_en)}
                </p>
              </div>

              <div className="md:col-span-2 flex md:justify-end items-center">
                {exp.url ? (
                  <a
                    href={exp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[var(--kx-oxide)] hover:underline"
                  >
                    <span>{locale === "fr" ? "VOIR" : "INSPECT"}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="font-mono text-[11px] text-[var(--kx-ink-2)]">
                    ACTIVE
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
