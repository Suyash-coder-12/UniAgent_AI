"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { SITE_CONFIG } from "@/config/siteConfig";

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(SITE_CONFIG.faq.items[0].id);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative z-10 scroll-mt-20 border-t border-white/[0.06] px-5 sm:px-8 lg:px-12 py-24 sm:py-32"
    >
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] gap-12 lg:gap-16 items-start">
        <div>
          <p className="eyebrow-label">{SITE_CONFIG.faq.eyebrow}</p>
          <h2
            id="faq-heading"
            className="mt-4 font-display text-4xl sm:text-5xl md:text-[3.3rem] font-normal tracking-[-0.025em] leading-[1.06] text-white"
          >
            <span className="block">{SITE_CONFIG.faq.headingLines[0]}</span>
            <span className="block font-light text-white/90">
              {SITE_CONFIG.faq.headingLines[1]}
            </span>
          </h2>
          <p className="mt-5 text-sm text-[#9898aa] leading-relaxed max-w-sm">
            {SITE_CONFIG.faq.subtitle}
          </p>
        </div>

        <div className="border-t border-white/[0.09]">
          {SITE_CONFIG.faq.items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="border-b border-white/[0.09]">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  id={`faq-btn-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="focus-ring w-full py-6 flex items-center justify-between gap-4 text-left group cursor-pointer"
                >
                  <span
                    className={`font-display text-base sm:text-lg transition-colors ${
                      isOpen
                        ? "text-[#f27c22]"
                        : "text-white group-hover:text-[#f27c22]"
                    }`}
                  >
                    {item.question}
                  </span>
                  <span className="shrink-0 text-white/70 group-hover:text-[#f27c22] transition-colors">
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                <div
                  id={`faq-panel-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-btn-${item.id}`}
                  hidden={!isOpen}
                  className="pb-6 pr-8 text-sm text-[#9898aa] leading-relaxed"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
