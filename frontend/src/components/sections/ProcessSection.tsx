"use client";

import { SITE_CONFIG } from "@/config/siteConfig";

export function ProcessSection() {
  return (
    <section
      id={SITE_CONFIG.process.id}
      aria-labelledby="process-eyebrow"
      className="relative z-10 scroll-mt-20 px-5 sm:px-8 lg:px-12 py-24 sm:py-32"
    >
      <div className="max-w-[1200px] mx-auto">
        <p id="process-eyebrow" className="eyebrow-label mb-8">
          {SITE_CONFIG.process.eyebrow}
        </p>

        {/* Five horizontal rows separated by clean hairlines matching frame_068s.png */}
        <div className="border-t border-white/[0.09]">
          {SITE_CONFIG.process.steps.map((step) => (
            <div
              key={step.numeral}
              className="group grid grid-cols-1 md:grid-cols-[90px_1fr_1.4fr] gap-3 md:gap-8 items-baseline py-8 sm:py-10 border-b border-white/[0.09] transition-colors hover:border-white/25"
            >
              <span className="font-mono text-xs text-[#666678] group-hover:text-[#f27c22] transition-colors">
                {step.numeral}
              </span>

              <h3 className="font-display text-2xl sm:text-[1.75rem] font-normal text-white group-hover:text-[#f27c22] transition-colors">
                {step.title}
              </h3>

              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <p className="text-sm text-[#9898aa] leading-relaxed max-w-lg">
                  {step.description}
                </p>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase px-2.5 py-1 rounded border border-white/10 bg-white/[0.02] text-white/60">
                  {step.specBadge}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
