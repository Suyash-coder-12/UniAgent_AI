"use client";

import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG, type ArticleConfig } from "@/config/siteConfig";

interface InsightsSectionProps {
  onSelectArticle: (article: ArticleConfig) => void;
  onNavigate: (id: string) => void;
}

function ArticleHeaderArt({ variant }: { variant: ArticleConfig["visualVariant"] }) {
  return (
    <div className="relative h-48 w-full rounded-xl border border-white/[0.07] bg-[#08080d] overflow-hidden">
      {variant === "dual-orbs" && (
        <div className="w-full h-full relative bg-[#07070b] flex items-center justify-center">
          <div
            className="w-36 h-36 rounded-full -mr-6 blur-md opacity-70"
            style={{
              background: "radial-gradient(circle, rgba(242,124,34,0.8) 0%, transparent 70%)",
            }}
          />
          <div
            className="w-36 h-36 rounded-full -ml-6 blur-md opacity-75"
            style={{
              background: "radial-gradient(circle, rgba(139,92,246,0.85) 0%, transparent 70%)",
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 rounded-full border border-white/12 -mr-4" />
            <div className="w-32 h-32 rounded-full border border-white/12 -ml-4" />
          </div>
        </div>
      )}

      {variant === "workspace-lamp" && (
        <div
          className="w-full h-full p-5 flex items-end justify-between"
          style={{
            background:
              "radial-gradient(circle at 78% 18%, rgba(255,154,68,0.28), transparent 48%), radial-gradient(circle at 18% 72%, rgba(124,77,255,0.18), transparent 52%), #08080d",
          }}
        >
          <div className="w-full rounded-lg border border-white/10 bg-black/55 p-3 font-mono text-[10px] text-white/70 space-y-1">
            <div className="text-[#f27c22]">Canvas Mode Split</div>
            <div className="flex gap-2 pt-1">
              <span className="px-2 py-0.5 rounded bg-white/10">Command</span>
              <span className="px-2 py-0.5 rounded bg-[#f27c22]/25 text-[#ffa65c]">Artifact</span>
            </div>
          </div>
        </div>
      )}

      {variant === "laptop-canvas" && (
        <div
          className="w-full h-full p-5 flex items-center justify-center"
          style={{
            background:
              "radial-gradient(circle at 48% 42%, rgba(242,124,34,0.25), transparent 55%), linear-gradient(160deg, #131018 0%, #07070b 100%)",
          }}
        >
          <div className="w-36 h-24 rounded-md border border-white/20 bg-gradient-to-br from-white/10 to-black/70 p-2.5 flex flex-col justify-between shadow-2xl">
            <div className="flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f27c22]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#9d7cf6]" />
            </div>
            <div className="font-mono text-[9px] text-white/75">
              RouteResponse · LLM
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function InsightsSection({
  onSelectArticle,
  onNavigate,
}: InsightsSectionProps) {
  return (
    <section
      id={SITE_CONFIG.insights.id}
      aria-labelledby="insights-heading"
      className="relative z-10 scroll-mt-20 px-5 sm:px-8 lg:px-12 py-24 sm:py-32"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow-label">{SITE_CONFIG.insights.eyebrow}</p>
            <h2
              id="insights-heading"
              className="mt-3 font-display text-4xl sm:text-5xl md:text-[3.3rem] font-normal tracking-[-0.025em] text-white"
            >
              {SITE_CONFIG.insights.heading}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate("contact")}
            className="focus-ring inline-flex items-center gap-2 text-xs font-medium text-white/85 hover:text-[#f27c22] transition-colors cursor-pointer"
          >
            <span>{SITE_CONFIG.insights.rightLinkLabel}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
          {SITE_CONFIG.insights.articles.map((art) => (
            <article key={art.id} className="group flex flex-col">
              <button
                type="button"
                onClick={() => onSelectArticle(art)}
                className="focus-ring text-left cursor-pointer flex-1 flex flex-col"
              >
                <ArticleHeaderArt variant={art.visualVariant} />

                <div className="mt-5 flex items-center justify-between gap-2">
                  <span className="eyebrow-label text-[10px] text-[#8e8ea0]">
                    {art.category}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-white/45 group-hover:text-[#f27c22] transition-colors" />
                </div>

                <h3
                  className={`mt-2.5 font-display text-lg sm:text-[1.15rem] font-medium leading-snug transition-colors ${
                    art.highlightOnHover
                      ? "text-[#f27c22] group-hover:text-[#ff9c50]"
                      : "text-white group-hover:text-[#f27c22]"
                  }`}
                >
                  {art.title}
                </h3>

                <p className="mt-2.5 text-xs sm:text-[13.5px] text-[#9898aa] leading-relaxed">
                  {art.excerpt}
                </p>

                <p className="mt-4 font-mono text-[10px] text-[#666678]">
                  {art.authorLine}
                </p>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
