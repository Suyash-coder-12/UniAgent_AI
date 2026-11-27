"use client";

import { Cpu, Layers, Network, SplitSquareHorizontal } from "lucide-react";
import { SITE_CONFIG, type WhyPillarConfig } from "@/config/siteConfig";

function PillarIcon({ variant }: { variant: WhyPillarConfig["visualVariant"] }) {
  switch (variant) {
    case "routing":
      return <Network className="w-4 h-4 text-[#f27c22]" />;
    case "command":
      return <Cpu className="w-4 h-4 text-[#9d7cf6]" />;
    case "canvas":
      return <SplitSquareHorizontal className="w-4 h-4 text-[#f27c22]" />;
    case "modular":
      return <Layers className="w-4 h-4 text-[#9d7cf6]" />;
  }
}

function PillarBackdrop({ variant }: { variant: WhyPillarConfig["visualVariant"] }) {
  return (
    <div
      aria-hidden="true"
      className="h-48 sm:h-56 w-full relative overflow-hidden"
      style={{
        background:
          variant === "routing"
            ? "radial-gradient(circle at 65% 25%, rgba(242,124,34,0.22), transparent 55%), linear-gradient(180deg, #131118 0%, #08080c 100%)"
            : variant === "command"
            ? "radial-gradient(circle at 40% 35%, rgba(124,77,255,0.18), transparent 60%), linear-gradient(180deg, #0d0e15 0%, #07070b 100%)"
            : variant === "canvas"
            ? "radial-gradient(circle at 60% 35%, rgba(242,124,34,0.16), transparent 55%), linear-gradient(180deg, #100f18 0%, #07070b 100%)"
            : "radial-gradient(circle at 35% 30%, rgba(139,92,246,0.2), transparent 58%), radial-gradient(circle at 80% 45%, rgba(242,124,34,0.16), transparent 55%), #09090f",
      }}
    >
      {/* Subtle architectural schematic grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      {variant === "routing" && (
        <div className="relative h-full flex items-center justify-center px-8">
          <div className="flex items-center gap-4 text-[11px] font-mono text-white/75">
            <span className="px-3 py-1.5 rounded-md border border-white/15 bg-black/60">
              prompt: str
            </span>
            <span className="text-[#f27c22]">→</span>
            <span className="px-3 py-1.5 rounded-md border border-[#f27c22]/45 bg-[#f27c22]/10 text-[#ffa65c]">
              POST /api/route
            </span>
            <span className="hidden sm:inline text-[#9d7cf6]">→</span>
            <span className="hidden sm:inline px-3 py-1.5 rounded-md border border-white/15 bg-black/60">
              0.96 Data Agent
            </span>
          </div>
        </div>
      )}

      {variant === "command" && (
        <div className="relative h-full flex items-center justify-center px-6">
          <div className="w-48 rounded-lg border border-white/12 bg-black/60 p-3 space-y-2">
            <div className="text-[10px] font-mono text-[#9d7cf6]">COMMAND BAR</div>
            <div className="h-2 w-4/5 rounded bg-white/25" />
            <div className="h-2 w-3/5 rounded bg-white/10" />
          </div>
        </div>
      )}

      {variant === "canvas" && (
        <div className="relative h-full flex items-center justify-center px-6">
          <div className="flex gap-2 w-48">
            <div className="w-1/2 h-16 rounded border border-white/12 bg-black/55 p-2">
              <div className="h-1.5 w-3/4 rounded bg-white/25" />
            </div>
            <div className="w-1/2 h-16 rounded border border-[#f27c22]/35 bg-[#f27c22]/10 p-2">
              <div className="h-1.5 w-3/4 rounded bg-[#f27c22]/70" />
            </div>
          </div>
        </div>
      )}

      {variant === "modular" && (
        <div className="relative h-full flex items-center justify-center px-8">
          <div className="grid grid-cols-3 gap-3 text-center font-mono text-[10px]">
            <div className="px-3 py-2 rounded border border-white/12 bg-black/55 text-white/75">
              Phase 1 · Rules
            </div>
            <div className="px-3 py-2 rounded border border-[#9d7cf6]/45 bg-[#9d7cf6]/10 text-[#c7b3ff]">
              Pydantic Schema
            </div>
            <div className="px-3 py-2 rounded border border-[#f27c22]/45 bg-[#f27c22]/10 text-[#ffa65c]">
              Phase 2 · LLM
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function WhySection() {
  return (
    <section
      id={SITE_CONFIG.why.id}
      aria-labelledby="why-heading"
      className="relative z-10 px-5 sm:px-8 lg:px-12 py-24 sm:py-32"
    >
      <div className="max-w-[1200px] mx-auto">
        <h2
          id="why-heading"
          className="font-display text-4xl sm:text-5xl md:text-[3.3rem] font-normal tracking-[-0.025em] text-white"
        >
          <span className="font-light text-white/90">Why </span>
          <span className="font-semibold text-white">UniAgent AI</span>
        </h2>

        {/* Asymmetric 2x2 Bento Grid (62/38 top row + 38/62 bottom row) matching frame_043s.png */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {SITE_CONFIG.why.pillars.map((pillar, idx) => {
            const colSpan =
              idx === 0 || idx === 3 ? "lg:col-span-7" : "lg:col-span-5";
            return (
              <article
                key={pillar.id}
                className={`${colSpan} relative rounded-2xl border border-white/[0.08] bg-[#0a0a0f]/95 overflow-hidden flex flex-col justify-between hover:border-white/[0.16] transition-colors`}
              >
                <div className="absolute top-4 left-4 z-10 w-8 h-8 rounded-lg border border-white/15 bg-black/60 backdrop-blur-md flex items-center justify-center">
                  <PillarIcon variant={pillar.visualVariant} />
                </div>

                <PillarBackdrop variant={pillar.visualVariant} />

                <div className="p-6 sm:p-7 bg-gradient-to-t from-[#08080c] via-[#08080c]/95 to-transparent">
                  <h3 className="font-display text-xl sm:text-2xl font-medium text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#9898aa] leading-relaxed max-w-lg">
                    {pillar.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
