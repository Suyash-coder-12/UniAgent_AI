"use client";

import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG, type DirectoryTileConfig } from "@/config/siteConfig";

interface PartnersDirectorySectionProps {
  onSelectTile: (tile: DirectoryTileConfig) => void;
  onNavigate: (id: string) => void;
}

export function PartnersDirectorySection({
  onSelectTile,
  onNavigate,
}: PartnersDirectorySectionProps) {
  return (
    <section
      id={SITE_CONFIG.partnersDirectory.id}
      aria-labelledby="directory-heading"
      className="relative z-10 scroll-mt-20 border-t border-white/[0.06] px-5 sm:px-8 lg:px-12 pt-20 sm:pt-28 pb-10"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow-label">{SITE_CONFIG.partnersDirectory.eyebrow}</p>
            <h2
              id="directory-heading"
              className="mt-3 font-display text-3xl sm:text-5xl font-normal tracking-[-0.025em] text-white"
            >
              {SITE_CONFIG.partnersDirectory.heading}
            </h2>
            <p className="mt-2.5 text-sm text-[#9898aa]">
              {SITE_CONFIG.partnersDirectory.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate("contact")}
            className="focus-ring inline-flex items-center gap-2 text-xs font-medium text-white/85 hover:text-[#f27c22] transition-colors cursor-pointer"
          >
            <span>{SITE_CONFIG.partnersDirectory.rightLinkLabel}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Two-row 7-column tile grid immediately preceding the closing white-and-orange invitation */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3.5">
          {SITE_CONFIG.partnersDirectory.tiles.map((tile) => {
            const tileBg =
              tile.tone === "light"
                ? "bg-[#f4f3ef] text-[#0a0a0f]"
                : tile.tone === "orange"
                ? "bg-[#e84c22] text-white"
                : tile.tone === "purple"
                ? "bg-[#1a152a] text-white"
                : "bg-[#09090d] text-white";

            return (
              <div key={tile.id} className="group">
                <button
                  type="button"
                  onClick={() => onSelectTile(tile)}
                  className={`focus-ring w-full text-left cursor-pointer`}
                >
                  <div
                    className={`h-24 rounded-xl border border-white/10 group-hover:border-[#f27c22] group-hover:shadow-[0_0_24px_rgba(242,124,34,0.22)] transition-all duration-200 flex flex-col items-center justify-center p-3 text-center ${tileBg}`}
                  >
                    <span
                      className={`font-display font-bold text-xs tracking-[0.06em] uppercase ${
                        tile.tone === "light" ? "text-[#0a0a0f]" : "text-white"
                      }`}
                    >
                      {tile.code}
                    </span>
                  </div>
                  <p className="mt-2 text-[11px] font-medium text-white/85 truncate group-hover:text-[#f27c22] transition-colors">
                    {tile.title}
                  </p>
                  <p className="text-[10px] text-[#7a7a8e] truncate">
                    {tile.subtitle}
                  </p>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
