"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  SITE_CONFIG,
  type AgentServiceConfig,
  type ArticleConfig,
  type DirectoryTileConfig,
} from "@/config/siteConfig";
import { Navbar } from "@/components/layout/Navbar";
import { AmbientSilkCanvas } from "@/components/three/AmbientSilkCanvas";
import { HeroSection } from "@/components/sections/HeroSection";
import { StatementSection } from "@/components/sections/StatementSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhySection } from "@/components/sections/WhySection";
import { WorkShowcaseSection } from "@/components/sections/WorkShowcaseSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { InsightsSection } from "@/components/sections/InsightsSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { PartnersDirectorySection } from "@/components/sections/PartnersDirectorySection";
import { ClosingContactSection } from "@/components/sections/ClosingContactSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { AgentDetailModal } from "@/components/modals/AgentDetailModal";
import { InsightModal } from "@/components/modals/InsightModal";

export function UniAgentExperience() {
  const heroSectionRef = useRef<HTMLElement>(null);
  const statementSectionRef = useRef<HTMLElement>(null);
  const heroProgressRef = useRef(0);
  const totalScrollRef = useRef(0);

  const [activeNav, setActiveNav] = useState("top");
  const [statementProgress, setStatementProgress] = useState(0);
  const [fxEnabled, setFxEnabled] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  const [selectedAgent, setSelectedAgent] = useState<AgentServiceConfig | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<ArticleConfig | null>(null);
  const [routerPrefill, setRouterPrefill] = useState("");

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const navTargets = SITE_CONFIG.navigation.links.map((l) => l.id);

    const onScroll = () => {
      const y = window.scrollY;
      const vh = window.innerHeight || 800;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - vh,
        1
      );
      totalScrollRef.current = Math.max(0, Math.min(1, y / maxScroll));

      if (heroSectionRef.current) {
        const rect = heroSectionRef.current.getBoundingClientRect();
        const span = Math.max(rect.height, vh);
        heroProgressRef.current = Math.max(0, Math.min(1, -rect.top / span));
      }

      if (statementSectionRef.current) {
        const rect = statementSectionRef.current.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, (vh * 0.85 - rect.top) / (vh * 0.6)));
        setStatementProgress(p);
      }

      let current = "top";
      for (const id of navTargets) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= vh * 0.42) {
          current = id;
        }
      }
      setActiveNav((prev) => (prev === current ? prev : current));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const scrollToId = useCallback(
    (id: string) => {
      if (id === "top") {
        window.scrollTo({
          top: 0,
          behavior: reducedMotion ? "auto" : "smooth",
        });
        return;
      }
      const el = document.getElementById(id);
      if (!el) return;
      el.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
    },
    [reducedMotion]
  );

  const handleTestPrompt = useCallback(
    (prompt: string) => {
      setSelectedAgent(null);
      setSelectedArticle(null);
      setRouterPrefill(prompt);
      scrollToId("contact");
    },
    [scrollToId]
  );

  const handleDirectoryTile = useCallback(
    (tile: DirectoryTileConfig) => {
      if (tile.linkedServiceId) {
        const match = SITE_CONFIG.services.items.find(
          (s) => s.id === tile.linkedServiceId
        );
        if (match) {
          setSelectedAgent(match);
          return;
        }
      }
      if (tile.samplePrompt) {
        handleTestPrompt(tile.samplePrompt);
      }
    },
    [handleTestPrompt]
  );

  return (
    <div className="relative min-h-screen bg-[#050508] text-[#f5f5f8] overflow-x-clip">
      <a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          scrollToId("about");
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded focus:bg-[#f27c22] focus:text-[#050508] focus:font-semibold"
      >
        Skip to content
      </a>

      {/* Fixed Atmospheric Purple & Orange Fluid Silk Backdrop */}
      <AmbientSilkCanvas
        scrollProgressRef={totalScrollRef}
        fxEnabled={fxEnabled}
        reducedMotion={reducedMotion}
      />

      <Navbar
        activeSection={activeNav}
        fxEnabled={fxEnabled}
        onToggleFx={() => setFxEnabled((v) => !v)}
        onNavigate={scrollToId}
      />

      <main>
        {/* 1. 3D Embossed Sphere Hero + Offset Orange Disc + Orbital Rings + Ticker */}
        <HeroSection
          heroSectionRef={heroSectionRef}
          heroProgressRef={heroProgressRef}
          fxEnabled={fxEnabled}
          reducedMotion={reducedMotion}
          onNavigate={scrollToId}
        />

        {/* 2. Scroll-Lit Editorial Statement + FastAPI Core Attribution */}
        <StatementSection
          sectionRef={statementSectionRef}
          progress={statementProgress}
          reducedMotion={reducedMotion}
          onNavigate={scrollToId}
        />

        {/* 3. Six-Card Capabilities Grid (3x2 Desktop) */}
        <ServicesSection
          onSelectAgent={setSelectedAgent}
          onNavigate={scrollToId}
        />

        {/* 4. Asymmetric 2x2 Architecture Bento Grid */}
        <WhySection />

        {/* 5. Selected Modules Asymmetric Mosaic */}
        <WorkShowcaseSection
          onTestPrompt={handleTestPrompt}
          onNavigate={scrollToId}
        />

        {/* 6. Five-Step Horizontal Editorial Workflow */}
        <ProcessSection />

        {/* 7. Engineering Notes / Recent Thinking */}
        <InsightsSection
          onSelectArticle={setSelectedArticle}
          onNavigate={scrollToId}
        />

        {/* 8. Two-Column Split FAQ Accordion */}
        <FAQSection />

        {/* 9. Agents & Core Stack Directory Row (Immediately Preceding Closing) */}
        <PartnersDirectorySection
          onSelectTile={handleDirectoryTile}
          onNavigate={scrollToId}
        />

        {/* 10. White & Orange Closing Invitation + Live Prompt Router */}
        <ClosingContactSection
          prefillPrompt={routerPrefill}
          onNavigate={scrollToId}
        />
      </main>

      {/* 11. Editorial 4-Column Studio Footer */}
      <FooterSection
        fxEnabled={fxEnabled}
        onToggleFx={() => setFxEnabled((v) => !v)}
        onNavigate={scrollToId}
      />

      {/* Interactive Inspection Modals */}
      <AgentDetailModal
        agent={selectedAgent}
        reducedMotion={reducedMotion}
        onClose={() => setSelectedAgent(null)}
        onSelectAgent={setSelectedAgent}
        onTestPrompt={handleTestPrompt}
      />

      <InsightModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onTestRouter={() => {
          setSelectedArticle(null);
          scrollToId("contact");
        }}
      />
    </div>
  );
}
