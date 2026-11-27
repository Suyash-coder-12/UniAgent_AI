"use client";

import {
  ArrowUpRight,
  BarChart3,
  Briefcase,
  Code2,
  FileText,
  Globe2,
  PenTool,
} from "lucide-react";
import { SITE_CONFIG, type AgentServiceConfig } from "@/config/siteConfig";

interface ServicesSectionProps {
  onSelectAgent: (agent: AgentServiceConfig) => void;
  onNavigate: (id: string) => void;
}

function ServiceIcon({ variant }: { variant: AgentServiceConfig["visualVariant"] }) {
  switch (variant) {
    case "data":
      return <BarChart3 className="w-4 h-4 text-[#f27c22]" />;
    case "coding":
      return <Code2 className="w-4 h-4 text-[#9d7cf6]" />;
    case "pdf":
      return <FileText className="w-4 h-4 text-[#f27c22]" />;
    case "research":
      return <Globe2 className="w-4 h-4 text-[#9d7cf6]" />;
    case "writing":
      return <PenTool className="w-4 h-4 text-[#f27c22]" />;
    case "career":
      return <Briefcase className="w-4 h-4 text-[#9d7cf6]" />;
  }
}

/**
 * Custom dark-studio artwork thumbnail replacing external photography while honoring
 * the exact rounded panel, top-left frosted badge, and atmospheric warmth of the reference.
 */
function ServiceThumbnailArtwork({
  variant,
}: {
  variant: AgentServiceConfig["visualVariant"];
}) {
  return (
    <div className="relative h-48 sm:h-52 w-full rounded-xl border border-white/[0.07] bg-[#0a0a0f] overflow-hidden">
      {/* Top-left frosted badge */}
      <div className="absolute top-3 left-3 z-10 w-8 h-8 rounded-lg border border-white/15 bg-black/55 backdrop-blur-md flex items-center justify-center">
        <ServiceIcon variant={variant} />
      </div>

      {/* Warm or Violet Studio Lighting + Domain Schematic SVG */}
      {variant === "data" && (
        <div
          className="w-full h-full flex items-end justify-between p-5"
          style={{
            background:
              "radial-gradient(circle at 80% 25%, rgba(242,124,34,0.22), transparent 55%), linear-gradient(160deg, #12121a 0%, #08080c 100%)",
          }}
        >
          <div className="w-full space-y-2.5">
            <div className="flex items-center justify-between text-[10px] font-mono text-white/45">
              <span>pandas.DataFrame · 0.96</span>
              <span className="text-[#f27c22]">CSV / XLSX</span>
            </div>
            <div className="grid grid-cols-6 gap-1.5 items-end h-20 pt-2">
              {[38, 65, 52, 86, 74, 96].map((h, i) => (
                <div
                  key={i}
                  className="rounded-t bg-gradient-to-t from-[#f27c22]/25 to-[#f27c22]/75"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {variant === "coding" && (
        <div
          className="w-full h-full p-5 pt-14 font-mono text-[10.5px] leading-relaxed text-white/60"
          style={{
            background:
              "radial-gradient(circle at 22% 28%, rgba(124,77,255,0.22), transparent 55%), linear-gradient(155deg, #11101b 0%, #08080c 100%)",
          }}
        >
          <div className="rounded-lg border border-white/10 bg-black/45 p-3 space-y-1">
            <div className="text-[#9d7cf6]">def route_prompt(request):</div>
            <div className="pl-3 text-white/75">return RouteResponse(</div>
            <div className="pl-6 text-[#f27c22]">selected_agent=&quot;Coding Agent&quot;,</div>
            <div className="pl-6 text-white/55">confidence=0.95</div>
            <div className="pl-3 text-white/75">)</div>
          </div>
        </div>
      )}

      {variant === "pdf" && (
        <div
          className="w-full h-full p-5 pt-14 flex flex-col justify-between"
          style={{
            background:
              "radial-gradient(circle at 75% 30%, rgba(242,124,34,0.2), transparent 55%), linear-gradient(155deg, #131015 0%, #08080c 100%)",
          }}
        >
          <div className="space-y-2 rounded-lg border border-white/10 bg-white/[0.03] p-3.5">
            <div className="flex items-center justify-between text-[10px] font-mono text-[#f27c22]">
              <span>PDF EXTRACTOR</span>
              <span>0.92</span>
            </div>
            <div className="h-1.5 w-5/6 rounded bg-white/20" />
            <div className="h-1.5 w-3/4 rounded bg-[#f27c22]/45" />
            <div className="h-1.5 w-4/5 rounded bg-white/15" />
          </div>
        </div>
      )}

      {variant === "research" && (
        <div
          className="w-full h-full p-5 flex items-center justify-center"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, rgba(139,92,246,0.24), transparent 58%), linear-gradient(155deg, #10101a 0%, #07070b 100%)",
          }}
        >
          <svg viewBox="0 0 220 110" className="w-full h-full max-w-[230px]" aria-hidden="true">
            <circle cx="110" cy="55" r="34" stroke="rgba(255,255,255,0.16)" strokeDasharray="3 3" fill="none" />
            <circle cx="110" cy="55" r="18" stroke="rgba(157,124,246,0.55)" fill="rgba(157,124,246,0.08)" />
            <line x1="42" y1="30" x2="110" y2="55" stroke="rgba(242,124,34,0.45)" />
            <line x1="178" y1="34" x2="110" y2="55" stroke="rgba(157,124,246,0.55)" />
            <line x1="60" y1="88" x2="110" y2="55" stroke="rgba(255,255,255,0.25)" />
            <circle cx="42" cy="30" r="4" fill="#f27c22" />
            <circle cx="178" cy="34" r="4" fill="#9d7cf6" />
            <circle cx="60" cy="88" r="3.5" fill="rgba(255,255,255,0.75)" />
            <circle cx="110" cy="55" r="5" fill="#ffffff" />
          </svg>
        </div>
      )}

      {variant === "writing" && (
        <div
          className="w-full h-full p-5 pt-14 flex flex-col justify-between"
          style={{
            background:
              "radial-gradient(circle at 80% 35%, rgba(242,124,34,0.22), transparent 55%), linear-gradient(155deg, #141118 0%, #08080c 100%)",
          }}
        >
          <div className="grid grid-cols-2 gap-2.5 h-full">
            <div className="rounded-lg border border-white/10 bg-black/45 p-3 flex flex-col justify-between">
              <span className="font-mono text-[9px] text-[#f27c22]">WRITING · 0.89</span>
              <div className="space-y-1.5">
                <div className="h-1.5 w-full rounded bg-white/25" />
                <div className="h-1.5 w-3/4 rounded bg-white/15" />
              </div>
            </div>
            <div className="rounded-lg border border-white/10 bg-black/45 p-3 flex flex-col justify-between">
              <span className="font-mono text-[9px] text-[#9d7cf6]">STUDY · 0.88</span>
              <div className="space-y-1.5">
                <div className="h-1.5 w-5/6 rounded bg-[#9d7cf6]/45" />
                <div className="h-1.5 w-2/3 rounded bg-white/15" />
              </div>
            </div>
          </div>
        </div>
      )}

      {variant === "career" && (
        <div
          className="w-full h-full p-5 pt-14 flex items-center justify-between"
          style={{
            background:
              "radial-gradient(circle at 25% 35%, rgba(139,92,246,0.24), transparent 55%), linear-gradient(155deg, #111018 0%, #08080c 100%)",
          }}
        >
          <div className="w-full rounded-lg border border-white/10 bg-black/45 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-white/70">ATS MATCH SCORE</span>
              <span className="text-[#f27c22]">0.94 CONFIDENCE</span>
            </div>
            <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-[#8a5cf6] to-[#f27c22]" />
            </div>
            <div className="flex gap-2">
              <span className="px-2 py-0.5 rounded bg-white/[0.06] font-mono text-[9px] text-white/70">
                RESUME
              </span>
              <span className="px-2 py-0.5 rounded bg-white/[0.06] font-mono text-[9px] text-white/70">
                INTERVIEW
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function ServicesSection({
  onSelectAgent,
  onNavigate,
}: ServicesSectionProps) {
  return (
    <section
      id={SITE_CONFIG.services.id}
      aria-labelledby="services-heading"
      className="relative z-10 scroll-mt-20 border-t border-white/[0.06] px-5 sm:px-8 lg:px-12 py-24 sm:py-32"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow-label">{SITE_CONFIG.services.eyebrow}</p>
            <h2
              id="services-heading"
              className="mt-3 font-display text-4xl sm:text-5xl md:text-[3.3rem] font-normal tracking-[-0.025em] text-white"
            >
              <span className="font-light text-white/90">What UniAgent </span>
              <span className="font-semibold text-white">does</span>
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-[#9898aa] max-w-md leading-relaxed">
              {SITE_CONFIG.services.subheading}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate("contact")}
            className="focus-ring inline-flex items-center gap-2 text-xs font-medium text-white/85 hover:text-[#f27c22] transition-colors cursor-pointer"
          >
            <span>{SITE_CONFIG.services.rightLinkLabel}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 3x2 Service Grid matching ref_02_services_25s.webp */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-14">
          {SITE_CONFIG.services.items.map((svc) => {
            const dotClass =
              svc.accentTone === "orange" ? "bg-[#f27c22]" : "bg-[#8f68f4]";
            const ringHover =
              svc.accentTone === "orange"
                ? "group-hover:border-[#f27c22]/70"
                : "group-hover:border-[#8f68f4]/70";

            return (
              <article key={svc.id} className="flex flex-col">
                <button
                  type="button"
                  onClick={() => onSelectAgent(svc)}
                  className="focus-ring text-left group cursor-pointer"
                >
                  <ServiceThumbnailArtwork variant={svc.visualVariant} />
                </button>

                <div className="mt-5 flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-xl font-medium text-white">
                    {svc.title}
                  </h3>
                  <span className="font-mono text-[10.5px] text-[#8e8ea0]">
                    {svc.confidence}
                  </span>
                </div>

                <p className="mt-2.5 text-[13.5px] text-[#9898aa] leading-relaxed">
                  {svc.description}
                </p>

                {/* Two-column feature rows with hairline bottom dividers matching reference */}
                <ul className="mt-5 grid grid-cols-2 gap-x-5">
                  {svc.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-center gap-2 py-2 border-b border-white/[0.06] text-[12px] text-[#d2d2dc]"
                    >
                      <span
                        aria-hidden="true"
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotClass}`}
                      />
                      <span className="truncate">{cap}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onSelectAgent(svc)}
                    className="focus-ring group inline-flex items-center gap-3 text-[13px] text-white/90 hover:text-white cursor-pointer"
                  >
                    <span
                      className={`w-8 h-8 rounded-full border border-white/20 flex items-center justify-center transition-colors ${ringHover}`}
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                    <span>{svc.ctaLabel}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
