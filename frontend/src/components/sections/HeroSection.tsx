"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/siteConfig";
import { HeroSphereCanvas } from "@/components/three/HeroSphereCanvas";

interface HeroSectionProps {
  heroSectionRef: React.RefObject<HTMLElement | null>;
  heroProgressRef: React.MutableRefObject<number>;
  fxEnabled: boolean;
  reducedMotion: boolean;
  onNavigate: (id: string) => void;
}

export function HeroSection({
  heroSectionRef,
  heroProgressRef,
  fxEnabled,
  reducedMotion,
  onNavigate,
}: HeroSectionProps) {
  const marqueeList = [
    ...SITE_CONFIG.hero.marqueeItems,
    ...SITE_CONFIG.hero.marqueeItems,
  ];

  return (
    <section
      id="top"
      ref={heroSectionRef}
      aria-label="UniAgent AI 3D Orchestrator Hero"
      className="relative min-h-[100svh] pt-16 flex flex-col justify-between overflow-hidden"
    >
      {/* Top-left subtle wireframe square grid matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 sm:left-16 top-20 w-72 sm:w-[420px] h-64 sm:h-72 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(160,150,210,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(160,150,210,0.22) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse at 35% 45%, black 20%, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 35% 45%, black 20%, transparent 72%)",
        }}
      />

      {/* 3D Embossed Sphere + Elliptical Orbits + Offset Orange Disc */}
      <HeroSphereCanvas
        heroProgressRef={heroProgressRef}
        fxEnabled={fxEnabled}
        reducedMotion={reducedMotion}
      />

      {/* Main Hero Content Overlay */}
      <div className="relative z-10 max-w-[1320px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-16 md:pt-24 pb-44 md:pb-20 flex-1 flex flex-col justify-start md:justify-center">
        <div className="max-w-5xl">
          {/* Eyebrow with short horizontal warm accent rule */}
          <div className="flex items-center gap-3 mb-5">
            <span aria-hidden="true" className="w-6 h-[1.5px] bg-[#f27c22]" />
            <p className="eyebrow-label text-[#c2c2d0]">
              {SITE_CONFIG.hero.eyebrow}
            </p>
          </div>

          {/* Two-line light + bold oversized white sans-serif typography */}
          <h1 className="font-display uppercase tracking-[-0.025em] leading-[1.03] text-[clamp(2.05rem,5.35vw,4.7rem)] text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.65)]">
            <span className="block font-light text-white/95">
              {SITE_CONFIG.hero.headlineLine1}
            </span>
            <span className="block font-extrabold text-white">
              {SITE_CONFIG.hero.headlineLine2}
            </span>
          </h1>

          {/* Compact supporting paragraph */}
          <p className="mt-6 max-w-md text-sm sm:text-[15px] text-[#c2c2d2] leading-[1.6] drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
            {SITE_CONFIG.hero.description}
          </p>

          {/* Pills & Scroll Cue Row */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate("contact")}
                className="focus-ring inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#f27c22] hover:bg-[#ff8f3a] text-[#050508] text-[13px] font-semibold transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#050508]" aria-hidden="true" />
                <span>{SITE_CONFIG.hero.primaryCta}</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.2]" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate("services")}
                className="focus-ring inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-white/25 bg-[#08080c]/75 backdrop-blur-sm hover:border-white/50 text-white text-[13px] font-normal transition-all duration-200 cursor-pointer"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#f27c22]" aria-hidden="true" />
                <span>{SITE_CONFIG.hero.secondaryCta}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => onNavigate("about")}
              className="focus-ring hidden sm:inline-flex items-center gap-3 text-[11px] font-display tracking-[0.2em] uppercase text-[#c4c4d4] hover:text-white transition-colors cursor-pointer"
            >
              <span className="w-7 h-7 rounded-full border border-white/25 flex items-center justify-center">
                <ArrowDown className="w-3 h-3" />
              </span>
              <span>{SITE_CONFIG.hero.scrollCue}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Capability Marquee Ticker Strip (matches frame_006s.png) */}
      <div className="relative z-10 border-y border-white/[0.07] bg-[#07070b]/85 backdrop-blur-sm marquee-wrap overflow-hidden">
        <div className="marquee-track py-3.5 items-center">
          {marqueeList.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center shrink-0"
            >
              <span className="px-6 text-[10.5px] font-display tracking-[0.22em] uppercase text-[#a6a6b8]">
                {item}
              </span>
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-[#f27c22]"
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
