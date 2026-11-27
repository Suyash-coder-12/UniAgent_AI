"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG, type ModuleShowcaseConfig } from "@/config/siteConfig";

interface WorkShowcaseSectionProps {
  onTestPrompt: (prompt: string) => void;
  onNavigate: (id: string) => void;
}

type CanvasTab = "code" | "data" | "pdf";

export function WorkShowcaseSection({
  onTestPrompt,
  onNavigate,
}: WorkShowcaseSectionProps) {
  const [activeTab, setActiveTab] = useState<CanvasTab>("code");
  const featured = SITE_CONFIG.work.modules[0];
  const stacked = SITE_CONFIG.work.modules.slice(1);

  return (
    <section
      id={SITE_CONFIG.work.id}
      aria-labelledby="work-heading"
      className="relative z-10 scroll-mt-20 px-5 sm:px-8 lg:px-12 py-24 sm:py-32"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow-label">{SITE_CONFIG.work.eyebrow}</p>
            <h2
              id="work-heading"
              className="mt-3 font-display text-4xl sm:text-5xl md:text-[3.3rem] font-normal tracking-[-0.025em] text-white"
            >
              <span className="font-light text-white/90">Selected </span>
              <span className="font-semibold text-white">modules</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate("process")}
            className="focus-ring inline-flex items-center gap-2 text-xs font-medium text-white/85 hover:text-[#f27c22] transition-colors cursor-pointer"
          >
            <span>{SITE_CONFIG.work.rightLinkLabel}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Asymmetric Mosaic (tall featured left + 2x2 stacked right) matching ref_03_portfolio_58s.webp */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Featured Card */}
          <article className="lg:col-span-6 rounded-2xl border border-white/[0.08] bg-[#07070b] overflow-hidden flex flex-col justify-between">
            {/* Interactive Mini Command Center & Artifact Canvas Stage */}
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between bg-[radial-gradient(circle_at_30%_25%,rgba(124,77,255,0.14),transparent_55%),radial-gradient(circle_at_75%_65%,rgba(242,124,34,0.14),transparent_55%)]">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#f27c22]">
                  {featured.badge}
                </span>
                <div className="flex items-center gap-1 rounded-full border border-white/12 bg-black/60 p-1">
                  {(["code", "data", "pdf"] as CanvasTab[]).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`focus-ring px-3 py-1 rounded-full font-mono text-[10px] uppercase transition-colors cursor-pointer ${
                        activeTab === tab
                          ? "bg-[#f27c22] text-[#050508] font-semibold"
                          : "text-white/65 hover:text-white"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dynamic Preview Surface */}
              <div className="my-8 rounded-xl border border-white/10 bg-[#0b0b12]/90 p-5 sm:p-6 shadow-2xl">
                {activeTab === "code" && (
                  <div className="font-mono text-xs leading-relaxed space-y-1.5">
                    <div className="text-[#9898aa] flex justify-between">
                      <span>{"// Coding Agent · Confidence 0.95"}</span>
                      <span className="text-[#f27c22]">CODE TAB</span>
                    </div>
                    <div className="pt-2 text-[#c4a8ff]">
                      export async function routePrompt(prompt: string) {"{"}
                    </div>
                    <div className="pl-4 text-white/80">
                      const res = await fetch(&quot;/api/route&quot;, {"{ method: 'POST' }"});
                    </div>
                    <div className="pl-4 text-[#f27c22]">
                      return res.json() as Promise&lt;RouteResponse&gt;;
                    </div>
                    <div className="text-[#c4a8ff]">{"}"}</div>
                  </div>
                )}

                {activeTab === "data" && (
                  <div className="font-mono text-xs space-y-3">
                    <div className="flex justify-between text-[#9898aa]">
                      <span>Data Agent · Pandas Output</span>
                      <span className="text-[#f27c22]">0.96 SCORE</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-[11px] border-t border-white/10 pt-3">
                      <div className="text-white/50">AGENT</div>
                      <div className="text-white/50">TRIGGERS</div>
                      <div className="text-white/50">SCORE</div>
                      <div className="text-white">Data Agent</div>
                      <div className="text-[#9898aa]">csv, pandas</div>
                      <div className="text-[#f27c22]">0.96</div>
                      <div className="text-white">Coding Agent</div>
                      <div className="text-[#9898aa]">python, react</div>
                      <div className="text-[#9d7cf6]">0.95</div>
                    </div>
                  </div>
                )}

                {activeTab === "pdf" && (
                  <div className="space-y-2.5 text-xs">
                    <div className="flex justify-between font-mono text-[11px]">
                      <span className="text-[#9898aa]">PDF Agent · Document Highlights</span>
                      <span className="text-[#f27c22]">0.92 CONFIDENCE</span>
                    </div>
                    <p className="text-white/80 leading-relaxed pt-1 border-t border-white/10">
                      Key Finding: Deterministic FastAPI routing isolates Code, Data and
                      PDF deliverables inside dedicated artifact views without clutter.
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/[0.07]">
                <div>
                  <h3 className="font-display text-2xl font-medium text-white">
                    {featured.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#9898aa] max-w-md leading-relaxed">
                    {featured.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onTestPrompt(featured.samplePrompt)}
                  className="focus-ring inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#f27c22]/50 bg-[#f27c22]/12 hover:bg-[#f27c22] hover:text-[#050508] text-xs font-medium text-white transition-colors cursor-pointer"
                >
                  <span>Route Sample</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </article>

          {/* Right 2x2 Stacked Cards Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {stacked.map((mod: ModuleShowcaseConfig) => {
              const isIvory = mod.themeBg === "ivory";
              const isOrange = mod.themeBg === "orange";

              const topSurfaceClass = isIvory
                ? "bg-[#f3f2ed] text-[#0b0b10]"
                : isOrange
                ? "bg-[#e84b23] text-white"
                : "bg-[#09090d] text-white";

              return (
                <article
                  key={mod.id}
                  className="rounded-2xl border border-white/[0.08] bg-[#0a0a0f] overflow-hidden flex flex-col justify-between group hover:border-[#f27c22]/50 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => onTestPrompt(mod.samplePrompt)}
                    className={`focus-ring w-full text-left cursor-pointer flex-1 flex flex-col`}
                  >
                    {/* Crisp Graphic Upper Tile matching visual variety of ref_03 */}
                    <div
                      className={`h-44 w-full p-6 flex flex-col justify-between ${topSurfaceClass}`}
                    >
                      <span
                        className={`font-mono text-[10px] tracking-[0.18em] uppercase ${
                          isIvory
                            ? "text-[#0b0b10]/55"
                            : isOrange
                            ? "text-white/80"
                            : "text-[#f27c22]"
                        }`}
                      >
                        {mod.badge}
                      </span>

                      <div className="font-display font-extrabold text-2xl leading-[1.05] tracking-tight">
                        {mod.visualKind === "fastapi-route" && (
                          <span className="text-[#d9be78]">POST /api/route</span>
                        )}
                        {mod.visualKind === "classifier" && (
                          <span>7-AGENT MATRIX</span>
                        )}
                        {mod.visualKind === "canvas-tabs" && (
                          <span>CODE · DATA · PDF</span>
                        )}
                        {mod.visualKind === "career-study" && (
                          <span>STUDY &amp; CAREER</span>
                        )}
                      </div>
                    </div>

                    {/* Clean Dark Bottom Info Footer */}
                    <div className="p-5 bg-[#08080c] border-t border-white/[0.06] flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-display text-base font-medium text-white group-hover:text-[#f27c22] transition-colors">
                            {mod.title}
                          </h3>
                          <ArrowUpRight className="w-3.5 h-3.5 text-white/40 group-hover:text-[#f27c22] shrink-0" />
                        </div>
                        <p className="mt-1.5 text-xs text-[#8e8ea0] leading-relaxed">
                          {mod.subtitle}
                        </p>
                      </div>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
