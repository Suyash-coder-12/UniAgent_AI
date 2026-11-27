"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Sparkles, X } from "lucide-react";
import { SITE_CONFIG } from "@/config/siteConfig";

interface NavbarProps {
  activeSection: string;
  fxEnabled: boolean;
  onToggleFx: () => void;
  onNavigate: (id: string) => void;
}

export function UniAgentEmblem({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
      <rect x="2" y="2" width="32" height="32" rx="4" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
      <rect x="6" y="6" width="10" height="10" rx="2" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
      <circle cx="11" cy="11" r="2" fill="#f27c22" />
      <path d="M20 7H29V16" stroke="rgba(255,255,255,0.55)" strokeWidth="1.2" />
      <path d="M7 21V29H15" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
      <rect x="19" y="19" width="11" height="11" rx="2" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2" />
      <circle cx="24.5" cy="24.5" r="2.2" fill="rgba(255,255,255,0.85)" />
    </svg>
  );
}

export function UniAgentWordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <UniAgentEmblem className={compact ? "w-6 h-6" : "w-7 h-7"} />
      <span className="inline-flex items-baseline gap-1.5">
        <span
          className={`font-display font-medium tracking-[0.14em] text-white ${
            compact ? "text-sm" : "text-[15px]"
          }`}
        >
          {SITE_CONFIG.brand.name}
        </span>
        <span className="font-mono text-[10px] tracking-[0.18em] text-[#f27c22]">
          {SITE_CONFIG.brand.suffix}
        </span>
      </span>
    </span>
  );
}

export function Navbar({
  activeSection,
  fxEnabled,
  onToggleFx,
  onNavigate,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const handleLinkClick = (id: string) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#050508]/82 backdrop-blur-md border-b border-white/[0.06]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick("top");
          }}
          className="focus-ring py-1"
          aria-label={`${SITE_CONFIG.brand.fullName} — Home`}
        >
          <UniAgentWordmark />
        </a>

        {/* Central Desktop Links with active orange underline matching reference */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {SITE_CONFIG.navigation.links.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`focus-ring relative py-1.5 text-[13px] transition-colors ${
                  isActive
                    ? "text-white font-medium"
                    : "text-[#9a9aad] hover:text-white"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#f27c22] rounded-full"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Actions: • Test router pill + Menu toggle */}
        <div className="flex items-center gap-4">
          <a
            href={SITE_CONFIG.navigation.ctaHref}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("contact");
            }}
            className="focus-ring hidden sm:inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/[0.03] hover:border-[#f27c22]/70 hover:bg-[#f27c22]/10 text-[12.5px] text-white transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#f27c22]" aria-hidden="true" />
            <span>{SITE_CONFIG.navigation.ctaLabel}</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="uniagent-menu-drawer"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="focus-ring inline-flex items-center gap-2.5 py-1.5 px-2 text-[13px] text-white/90 hover:text-white cursor-pointer"
          >
            <span className="hidden sm:inline">{SITE_CONFIG.navigation.menuLabel}</span>
            {menuOpen ? (
              <X className="w-4 h-4 text-[#f27c22]" />
            ) : (
              <span aria-hidden="true" className="flex flex-col gap-[4px] w-5">
                <span className="block h-[1.5px] w-full bg-white/85" />
                <span className="block h-[1.5px] w-full bg-white/60" />
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Slide-down Studio Navigation Drawer */}
      {menuOpen && (
        <div
          id="uniagent-menu-drawer"
          className="border-t border-white/[0.08] bg-[#08080e]/98 backdrop-blur-xl px-5 sm:px-8 lg:px-12 py-8 shadow-2xl"
        >
          <div className="max-w-[1320px] mx-auto grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-8 items-start">
            <nav aria-label="Full navigation drawer" className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {SITE_CONFIG.navigation.links.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`focus-ring rounded-lg border px-4 py-3 text-sm transition-colors flex items-center justify-between ${
                    activeSection === item.id
                      ? "border-[#f27c22]/60 bg-[#f27c22]/10 text-white"
                      : "border-white/[0.08] bg-white/[0.02] text-white/80 hover:border-white/25 hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#f27c22]" />
                </a>
              ))}
            </nav>

            <div className="rounded-xl border border-white/[0.08] bg-[#0e0e16] p-5 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="eyebrow-label text-[10px]">VISUAL FX MODE</p>
                  <p className="text-xs text-[#9898aa] mt-1">
                    Toggle 3D WebGL atmosphere and ambient silk motion.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onToggleFx}
                  aria-pressed={fxEnabled}
                  className={`focus-ring inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs cursor-pointer transition-colors ${
                    fxEnabled
                      ? "border-[#f27c22]/60 bg-[#f27c22]/15 text-white"
                      : "border-white/15 bg-white/[0.03] text-white/60"
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#f27c22]" />
                  <span>{fxEnabled ? "FX ON" : "FX OFF"}</span>
                </button>
              </div>
              <button
                type="button"
                onClick={() => handleLinkClick("contact")}
                className="focus-ring w-full py-2.5 rounded-full bg-[#f27c22] hover:bg-[#ff8f3a] text-[#050508] font-semibold text-xs tracking-wide transition-colors cursor-pointer"
              >
                Launch Live Prompt Router →
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
