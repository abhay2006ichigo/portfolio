"use client";

import { useState } from "react";
import { BriefcaseBusiness, Check, CodeXml, Copy, Mail, Send, X } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { PokeballIcon } from "@/components/PokeballIcon";

interface BattleModalProps {
  open: boolean;
  onClose: () => void;
}

export function BattleModal({ open, onClose }: BattleModalProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  if (!open) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioConfig.trainer.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors in restricted contexts
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} <${email}>`);
    window.location.href = `mailto:${portfolioConfig.trainer.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="battle-modal-title"
    >
      <div className="hud-card-glow relative w-full max-w-lg rounded-2xl border border-cyan-400/40 bg-[#131A2A] p-6 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 rounded-lg border border-[#1F2937] bg-[#0B0F19] p-1.5 text-slate-400 hover:text-white cursor-pointer"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-5 flex items-center gap-3">
          <PokeballIcon theme="standard" className="h-7 w-7" />
          <div>
            <h3
              id="battle-modal-title"
              className="font-display text-lg font-bold tracking-wide text-white"
            >
              CHALLENGE &amp; HIRE TRAINER
            </h3>
            <p className="text-xs text-slate-400">
              Send a quest invite, collaboration request, or interview challenge.
            </p>
          </div>
        </div>

        {/* Direct Email + Social Pills */}
        <div className="mb-5 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded-lg border border-[#1F2937] bg-[#0B0F19] px-3 py-1.5 font-mono text-xs text-cyan-300 hover:border-cyan-400/50 cursor-pointer"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>{portfolioConfig.trainer.email}</span>
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-slate-400" />
            )}
          </button>

          <a
            href={portfolioConfig.trainer.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#1F2937] bg-[#0B0F19] px-3 py-1.5 font-mono text-xs text-slate-300 hover:border-slate-500 hover:text-white"
          >
            <CodeXml className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>

          <a
            href={portfolioConfig.trainer.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#1F2937] bg-[#0B0F19] px-3 py-1.5 font-mono text-xs text-slate-300 hover:border-slate-500 hover:text-white"
          >
            <BriefcaseBusiness className="h-3.5 w-3.5" />
            <span>LinkedIn</span>
          </a>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="mb-1 block font-mono text-xs text-slate-300">
                Trainer / Recruiter Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Professor Oak"
                className="w-full rounded-xl border border-[#1F2937] bg-[#0B0F19] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block font-mono text-xs text-slate-300">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="oak@kanto.dev"
                className="w-full rounded-xl border border-[#1F2937] bg-[#0B0F19] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block font-mono text-xs text-slate-300">
                Battle / Quest Details
              </label>
              <textarea
                required
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, security audit, or ML/web project..."
                className="w-full rounded-xl border border-[#1F2937] bg-[#0B0F19] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-slate-950 transition-all hover:bg-cyan-300 cursor-pointer"
            >
              <Send className="h-4 w-4" />
              <span>Send Challenge</span>
            </button>
        </form>
      </div>
    </div>
  );
}
