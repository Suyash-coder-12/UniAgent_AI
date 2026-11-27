"use client";

import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/siteConfig";
import { UniAgentEmblem } from "@/components/layout/Navbar";

interface StatementSectionProps {
  sectionRef: React.RefObject<HTMLElement | null>;
  progress: number;
  reducedMotion: boolean;
  onNavigate: (id: string) => void;
}

export function StatementSection({
  sectionRef,
  progress,
  reducedMotion,
  onNavigate,
}: StatementSectionProps) {
  const words = SITE_CONFIG.overview.statement.split(" ");

  return (
    <section
      id={SITE_CONFIG.overview.id}
      ref={sectionRef}
      aria-labelledby="overview-eyebrow"
      className="relative z-10 scroll-mt-20 px-5 sm:px-8 lg:px-12 py-24 sm:py-32"
    >
      <div className="max-w-[1200px] mx-auto">
        <p id="overview-eyebrow" className="eyebrow-label">
          {SITE_CONFIG.overview.eyebrow}
        </p>

        <p className="mt-7 font-display text-[clamp(1.65rem,3.45vw,3.05rem)] font-normal leading-[1.22] tracking-[-0.02em] max-w-5xl">
          {words.map((word, idx) => {
            const threshold = idx / Math.max(words.length - 1, 1);
            const lit = reducedMotion || progress >= threshold * 0.9;
            return (
              <span
                key={`${word}-${idx}`}
                className={`transition-colors duration-300 ${
                  lit ? "text-[#f5f5f8]" : "text-[#4a4a5a]"
                }`}
              >
                {word}{" "}
              </span>
            );
          })}
        </p>

        <div className="mt-14 pt-8 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full border border-white/15 bg-[#101018] flex items-center justify-center shrink-0">
              <UniAgentEmblem className="w-6 h-6" />
            </div>
            <div>
              <p className="eyebrow-label text-[9.5px] text-[#8e8ea0]">
                {SITE_CONFIG.overview.attribution.eyebrow}
              </p>
              <p className="mt-1 text-base font-display font-medium text-white">
                {SITE_CONFIG.overview.attribution.title}
              </p>
              <p className="text-xs sm:text-[13px] text-[#8e8ea0]">
                {SITE_CONFIG.overview.attribution.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate(SITE_CONFIG.overview.attribution.targetId)}
            className="focus-ring inline-flex items-center gap-2 text-xs font-medium text-white/85 hover:text-[#f27c22] transition-colors cursor-pointer"
          >
            <span>{SITE_CONFIG.overview.attribution.linkLabel}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
