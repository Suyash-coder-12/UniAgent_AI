"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import type { ArticleConfig } from "@/config/siteConfig";

interface InsightModalProps {
  article: ArticleConfig | null;
  onClose: () => void;
  onTestRouter: () => void;
}

export function InsightModal({
  article,
  onClose,
  onTestRouter,
}: InsightModalProps) {
  useEffect(() => {
    if (!article) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="insight-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[85vh] overflow-y-auto rounded-2xl border border-white/12 bg-[#0b0b12] p-6 sm:p-8 text-[#f5f5f8] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="eyebrow-label text-[#f27c22]">{article.category}</p>
            <h2
              id="insight-dialog-title"
              className="mt-1.5 font-display text-xl sm:text-2xl font-medium text-white leading-snug"
            >
              {article.title}
            </h2>
            <p className="mt-1 font-mono text-[10px] text-[#7a7a8e]">
              {article.authorLine}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close note"
            className="focus-ring p-2 rounded-lg border border-white/10 bg-white/[0.03] hover:bg-white/10 text-white/75 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm text-[#c6c6d4] leading-relaxed">
          {article.fullBody.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-white/10 flex justify-end">
          <button
            type="button"
            onClick={onTestRouter}
            className="focus-ring px-5 py-2.5 rounded-full bg-[#f27c22] hover:bg-[#ff8f3a] text-[#050508] text-xs font-semibold transition-colors cursor-pointer"
          >
            Try Prompt Router →
          </button>
        </div>
      </div>
    </div>
  );
}
