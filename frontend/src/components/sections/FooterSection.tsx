"use client";

import { useState } from "react";
import { ArrowUp, ArrowUpRight, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/config/siteConfig";
import { UniAgentWordmark } from "@/components/layout/Navbar";

interface FooterSectionProps {
  fxEnabled: boolean;
  onToggleFx: () => void;
  onNavigate: (id: string) => void;
}

export function FooterSection({
  fxEnabled,
  onToggleFx,
  onNavigate,
}: FooterSectionProps) {
  const [legalId, setLegalId] = useState<string | null>(null);
  const activeLegal = SITE_CONFIG.footer.legalLinks.find((l) => l.id === legalId);

  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#040407]/95 text-[#d4d4e0]">
      {/* Upper Feature Callout Strip matching frame_107s.png */}
      <div className="border-b border-white/[0.08] px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="eyebrow-label text-[10px] text-[#7a7a8e]">
              {SITE_CONFIG.footer.barEyebrow}
            </p>
            <p className="mt-2 font-display text-3xl sm:text-5xl font-normal tracking-tight text-white">
              {SITE_CONFIG.footer.barHeadline}
            </p>
            <p className="mt-2 text-xs sm:text-sm text-[#8e8ea0]">
              {SITE_CONFIG.footer.barSub}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate("contact")}
            className="focus-ring inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-white/20 hover:border-[#f27c22] text-xs font-medium text-white transition-colors cursor-pointer"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#f27c22]" aria-hidden="true" />
            <span>{SITE_CONFIG.footer.barCtaLabel}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Four-Column Navigation & Architecture Directory matching frame_113s.png */}
      <div className="px-5 sm:px-8 lg:px-12 py-14 sm:py-16">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("top");
              }}
              aria-label="UniAgent AI — Return to top"
              className="focus-ring inline-block"
            >
              <UniAgentWordmark compact />
            </a>
            <p className="mt-4 text-xs text-[#8e8ea0] leading-relaxed max-w-[260px]">
              {SITE_CONFIG.footer.positioning}
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              {[
                { short: "AG", label: "Jump to Agents", target: "services" },
                { short: "MOD", label: "Jump to Modules", target: "work" },
                { short: "API", label: "Jump to Router", target: "contact" },
              ].map((b) => (
                <button
                  key={b.short}
                  type="button"
                  aria-label={b.label}
                  onClick={() => onNavigate(b.target)}
                  className="focus-ring w-9 h-9 rounded-full border border-white/15 hover:border-[#f27c22] text-[10px] font-mono text-white/75 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  {b.short}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow-label text-[10px] text-[#666678] mb-4">
              {SITE_CONFIG.footer.pagesHeading}
            </p>
            <ul className="space-y-2.5 text-xs text-[#9e9eb0]">
              {SITE_CONFIG.navigation.links.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="focus-ring hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow-label text-[10px] text-[#666678] mb-4">
              {SITE_CONFIG.footer.agentsHeading}
            </p>
            <ul className="space-y-2.5 text-xs text-[#9e9eb0]">
              {SITE_CONFIG.services.items.map((svc) => (
                <li key={svc.id}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate("services");
                    }}
                    className="focus-ring hover:text-white transition-colors"
                  >
                    {svc.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow-label text-[10px] text-[#666678] mb-4">
              {SITE_CONFIG.footer.stackHeading}
            </p>
            <ul className="space-y-2 text-xs text-[#9e9eb0]">
              {SITE_CONFIG.footer.stackAddressLines.map((line) => (
                <li key={line} className="font-mono text-[11px]">
                  {line}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleFx}
                aria-pressed={fxEnabled}
                className="focus-ring inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 text-[10px] font-mono uppercase text-white/75 hover:border-[#f27c22] cursor-pointer"
              >
                <Sparkles className="w-3 h-3 text-[#f27c22]" />
                <span>{fxEnabled ? "3D FX ON" : "3D FX OFF"}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate("top")}
                aria-label="Scroll to top"
                className="focus-ring inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-white/15 text-[10px] font-mono uppercase text-white/75 hover:border-[#f27c22] cursor-pointer"
              >
                <ArrowUp className="w-3 h-3" />
                <span>Top</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Legal Bottom Row */}
      <div className="border-t border-white/[0.06] px-5 sm:px-8 lg:px-12 py-6">
        <div className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-between gap-4 text-[11px] text-[#6d6d80]">
          <div>
            <p>{SITE_CONFIG.brand.copyright}</p>
            <p className="mt-0.5 text-[#58586a]">{SITE_CONFIG.brand.attribution}</p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {SITE_CONFIG.footer.legalLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => setLegalId(legalId === link.id ? null : link.id)}
                className="focus-ring hover:text-white transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>

        {activeLegal && (
          <div className="max-w-[1200px] mx-auto mt-4 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-xs text-white/80 flex items-center justify-between gap-4">
            <span>{activeLegal.text}</span>
            <button
              type="button"
              onClick={() => setLegalId(null)}
              className="focus-ring font-mono text-[10px] uppercase text-[#f27c22] cursor-pointer"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </footer>
  );
}
