"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { MessageSquare, X, Send, Bot, Loader2 } from "lucide-react";
import { useLanguage } from "@/providers/LanguageProvider";
import type { Project, SecuritySkill, SkillCategory } from "@/lib/content";

function renderMarkdown(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(
      /`([^`]+)`/g,
      '<code class="px-1.5 py-0.5 rounded bg-[var(--kx-surface-2)] text-[var(--kx-oxide)] font-mono text-xs">$1</code>'
    )
    .replace(/\*\*(.+?)\*\*/g, "<strong class='font-bold'>$1</strong>")
    .replace(/__(.+?)__/g, "<strong class='font-bold'>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/(?<![\w])_(.+?)_(?![\w])/g, "<em>$1</em>")
    .replace(
      /\[([^\]]+)\]\(([^)]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-[var(--kx-oxide)] underline underline-offset-2">$1</a>'
    )
    .replace(/^[•\-\*]\s+(.+)$/gm, '<li class="ml-3 list-disc">$1</li>')
    .replace(
      /(<li>.*<\/li>\n?)+/g,
      (match) => `<ul class="my-1 space-y-1">${match}</ul>`
    )
    .replace(/\n/g, "<br/>");
}

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface ChatData {
  projects: Project[];
  skills: SkillCategory[];
  securitySkills: SecuritySkill[];
}

function generateLocalResponse(
  question: string,
  data: ChatData,
  td: (text: string, enOverride?: string) => string,
  locale: string
): string {
  const { projects, securitySkills } = data;
  const q = question.toLowerCase().trim();

  if (/^(salut|hello|hi|hey|bonjour|coucou|yo|bonsoir)/i.test(q)) {
    return locale === "fr"
      ? "Bonjour ! Je suis l'assistant IA de SINENG KENGNI Juvenal (SKJUV). Pose-moi des questions sur ses systèmes Rust, ses plateformes en production (Papyrus, Modulis, PawaSupply) ou ses certifications."
      : "Hello! I am SINENG KENGNI Juvenal's AI assistant. Ask me about his Rust systems, production platforms (Papyrus, Modulis, PawaSupply), or security credentials.";
  }

  if (/qui (es[t\-]|est)|présent|c'est qui|who (is|are)/.test(q)) {
    return locale === "fr"
      ? "SINENG KENGNI Juvenal (SKJUV) est un Architecte Systèmes & Sécurité Applicative basé à Yaoundé (ICT4D UY1), détenteur de 13 accréditations (Google Cloud, IBM, AWS)."
      : "SINENG KENGNI Juvenal (SKJUV) is a Systems & Application Security Architect based in Yaoundé (ICT4D UY1) with 13 verified credentials (Google Cloud, IBM, AWS).";
  }

  if (/contact|email|mail|linkedin|joindre/.test(q)) {
    return locale === "fr"
      ? "Tu peux contacter Juvenal à **sinengjuvenal@gmail.com** ou via [LinkedIn](https://cm.linkedin.com/in/juvenal-sineng-kengni)."
      : "You can reach Juvenal at **sinengjuvenal@gmail.com** or via [LinkedIn](https://cm.linkedin.com/in/juvenal-sineng-kengni).";
  }

  if (/projet|project|travaux|works/.test(q)) {
    const list = projects
      .slice(0, 5)
      .map(
        (p) =>
          `• **${td(p.title, p.title_en)}** — ${td(p.subtitle, p.subtitle_en)}`
      )
      .join("\n");
    return locale === "fr"
      ? `Voici ses projets majeurs :\n${list}`
      : `Here are his flagship projects:\n${list}`;
  }

  if (/sécurité|security|owasp|pentest|audit/.test(q)) {
    const secList = securitySkills
      .slice(0, 3)
      .map(
        (s) =>
          `• **${td(s.title, s.title_en)}** : ${td(
            s.description,
            s.description_en
          )}`
      )
      .join("\n");
    return locale === "fr"
      ? `Principes security-first appliqués :\n${secList}`
      : `Core security-first controls:\n${secList}`;
  }

  if (/compétence|skill|stack|techno/.test(q)) {
    return locale === "fr"
      ? "Stack principale : **Rust (Tokio/PTY), Next.js 15 / TypeScript, Python / Django 5.2, PostgreSQL 17, Docker, MCP Agents & OWASP Top 10**."
      : "Core stack: **Rust (Tokio/PTY), Next.js 15 / TypeScript, Python / Django 5.2, PostgreSQL 17, Docker, MCP Agents & OWASP Top 10**.";
  }

  return locale === "fr"
    ? "Je peux te renseigner sur les projets de Juvenal (Skipper 360, Papyrus, Modulis, PawaSupply, LocalMind), sa stack, ses certifications ou ses coordonnées."
    : "I can help with Juvenal's projects (Skipper 360, Papyrus, Modulis, PawaSupply, LocalMind), his stack, certifications, or contact details.";
}

interface AIChatBotProps {
  projects: Project[];
  skills: SkillCategory[];
  securitySkills: SecuritySkill[];
}

export default function AIChatBot({
  projects,
  skills,
  securitySkills,
}: AIChatBotProps) {
  const { td, locale } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        locale === "fr"
          ? "Bonjour ! Je suis l'assistant IA de Juvenal. Pose-moi des questions sur ses projets, son architecture ou son parcours."
          : "Hello! I am Juvenal's AI assistant. Ask me about his projects, architecture, or background.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [useGemini, setUseGemini] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const quickPrompts = [
    locale === "fr" ? "Projets en production ?" : "Production projects?",
    locale === "fr" ? "Stack technique ?" : "Tech stack?",
    locale === "fr" ? "Comment le contacter ?" : "How to contact?",
  ];

  const handleSend = useCallback(
    async (textToSend?: string) => {
      const msg = (textToSend || input).trim();
      if (!msg || isTyping) return;

      const userMsg: Message = { role: "user", content: msg };
      setMessages((prev) => [...prev, userMsg]);
      if (!textToSend) setInput("");
      setIsTyping(true);

      if (useGemini) {
        try {
          const res = await fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              message: msg,
              history: messages.slice(1).slice(-8),
            }),
          });
          const data = await res.json();
          if (res.ok && data.response) {
            setMessages((prev) => [
              ...prev,
              { role: "assistant", content: data.response },
            ]);
            setIsTyping(false);
            return;
          }
          if (data.fallback) {
            setUseGemini(false);
          }
        } catch {
          setUseGemini(false);
        }
      }

      const response = generateLocalResponse(
        msg,
        { projects, skills, securitySkills },
        td,
        locale
      );
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: response },
      ]);
      setIsTyping(false);
    },
    [
      input,
      isTyping,
      useGemini,
      messages,
      projects,
      skills,
      securitySkills,
      td,
      locale,
    ]
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="kx-chamfer fixed bottom-20 right-4 lg:bottom-5 lg:right-5 z-50 flex h-11 w-11 lg:h-12 lg:w-12 items-center justify-center rounded-[8px] bg-[var(--kx-oxide)] text-[var(--kx-on-accent)] shadow-xl hover:bg-[var(--kx-ink)] hover:text-[var(--kx-bg)] transition-colors duration-300"
        aria-label={isOpen ? "Fermer le chat" : "Ouvrir l'assistant IA"}
      >
        {isOpen ? (
          <X className="h-5 w-5" />
        ) : (
          <MessageSquare className="h-5 w-5" />
        )}
      </button>

      {isOpen && (
        <div
          className="kx-animate-modal fixed bottom-34 right-4 lg:bottom-20 lg:right-5 z-50 flex w-[380px] max-w-[calc(100vw-2rem)] flex-col rounded-xl border border-[var(--kx-line-strong)] bg-[var(--kx-surface)] shadow-2xl overflow-hidden"
          style={{ height: "min(500px, calc(100vh - 10rem))" }}
        >
          {/* Harmonized Console Header */}
          <div className="flex items-center justify-between px-4 py-3.5 bg-[var(--kx-surface-2)] text-[var(--kx-ink)] border-b border-[var(--kx-line)]">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-[6px] bg-[var(--kx-oxide)] text-[var(--kx-on-accent)] flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold font-mono">
                  SKJUV_AI // ASSISTANT
                </h4>
                <p className="text-[10px] text-[var(--kx-ink-2)] font-mono">
                  {useGemini ? "Google Gemini Powered" : "Local Engine"}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-[4px] border border-[var(--kx-line)] bg-[var(--kx-surface)] hover:border-[var(--kx-oxide)] hover:text-[var(--kx-oxide)] text-[var(--kx-ink)] transition-colors"
              aria-label="Fermer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-[8px] px-3.5 py-2.5 leading-relaxed ${
                    msg.role === "user"
                      ? "bg-[var(--kx-oxide)] text-[var(--kx-on-accent)] font-semibold"
                      : "bg-[var(--kx-surface-2)] border border-[var(--kx-line)] text-[var(--kx-ink)]"
                  }`}
                  dangerouslySetInnerHTML={
                    msg.role === "assistant"
                      ? { __html: renderMarkdown(msg.content) }
                      : undefined
                  }
                >
                  {msg.role === "user" ? msg.content : undefined}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-[var(--kx-surface-2)] border border-[var(--kx-line)] rounded-[8px] px-3.5 py-2 flex items-center gap-2 text-[var(--kx-ink-2)] font-mono">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span className="text-[11px]">THINKING...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          <div className="px-3 py-2 border-t border-[var(--kx-line)] flex gap-1.5 overflow-x-auto">
            {quickPrompts.map((p, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSend(p)}
                className="shrink-0 text-[11px] font-mono px-2.5 py-1 rounded-[4px] border border-[var(--kx-line)] bg-[var(--kx-surface-2)] text-[var(--kx-ink-2)] hover:border-[var(--kx-oxide)] hover:text-[var(--kx-oxide)] transition-colors"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 border-t border-[var(--kx-line)] bg-[var(--kx-surface-2)] flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                locale === "fr" ? "Poser une question..." : "Ask a question..."
              }
              className="flex-1 px-3 py-2 rounded-[6px] border border-[var(--kx-line)] bg-[var(--kx-surface)] text-[var(--kx-ink)] text-xs placeholder:text-[var(--kx-ink-2)]/60 focus:outline-none focus:border-[var(--kx-oxide)]"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="p-2.5 rounded-[6px] bg-[var(--kx-oxide)] text-[var(--kx-on-accent)] disabled:opacity-35 transition-colors"
              aria-label="Envoyer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
