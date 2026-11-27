"use client";

import { useEffect } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { SITE_CONFIG, type AgentServiceConfig } from "@/config/siteConfig";
import { AgentPreviewCanvas } from "@/components/three/AgentPreviewCanvas";

interface AgentDetailModalProps {
  agent: AgentServiceConfig | null;
  reducedMotion: boolean;
  onClose: () => void;
  onSelectAgent: (agent: AgentServiceConfig) => void;
  onTestPrompt: (prompt: string) => void;
}

export function AgentDetailModal({
  agent,
  reducedMotion,
  onClose,
  onSelectAgent,
  onTestPrompt,
}: AgentDetailModalProps) {
  useEffect(() => {
    if (!agent) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [agent, onClose]);

  if (!agent) return null;

  const items = SITE_CONFIG.services.items;
  const idx = items.findIndex((i) => i.id === agent.id);
  const prev = items[(idx - 1 + items.length) % items.length];
  const next = items[(idx + 1) % items.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="agent-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/12 bg-[#0b0b12] p-6 sm:p-8 text-[#f5f5f8] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="eyebrow-label text-[#f27c22]">
              {agent.index} · {agent.confidence}
            </p>
            <h2
              id="agent-dialog-title"
              className="mt-1.5 font-display text-2xl sm:text-3xl font-medium text-white"
            >
              {agent.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close agent inspection modal"
            className="focus-ring p-2 rounded-lg border border-white/10 bg-white/[0.03] hover:bg-white/10 text-white/75 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5">
          <AgentPreviewCanvas agent={agent} reducedMotion={reducedMotion} />
          <p className="mt-2 font-mono text-[10px] tracking-[0.14em] uppercase text-[#7a7a8e]">
            SLOT: {agent.slotId} · KEYWORDS: {agent.keywords.join(", ")}
          </p>
        </div>

        <p className="mt-4 text-sm text-[#c6c6d4] leading-relaxed">
          {agent.architectureNote}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {agent.capabilities.map((cap) => (
            <span
              key={cap}
              className="px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] text-xs text-white/80"
            >
              {cap}
            </span>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectAgent(prev)}
              className="focus-ring inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/12 text-xs text-white/80 hover:border-white/30 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{prev.index}</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectAgent(next)}
              className="focus-ring inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/12 text-xs text-white/80 hover:border-white/30 cursor-pointer"
            >
              <span>{next.index}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onTestPrompt(agent.samplePrompt)}
            className="focus-ring px-5 py-2.5 rounded-full bg-[#f27c22] hover:bg-[#ff8f3a] text-[#050508] text-xs font-semibold tracking-wide transition-colors cursor-pointer"
          >
            Test Sample in Router →
          </button>
        </div>
      </div>
    </div>
  );
}
