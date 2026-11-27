"use client";

import { useState, type FormEvent } from "react";
import { Send, Terminal } from "lucide-react";
import { SITE_CONFIG } from "@/config/siteConfig";

interface ClosingContactSectionProps {
  prefillPrompt: string;
  onNavigate: (id: string) => void;
}

interface RouteResponseState {
  selected_agent: string;
  confidence: number;
  reasoning: string;
  source: "backend" | "local-parity";
  canvasTarget: "Code" | "Data" | "PDF";
}

function mapAgentToCanvasTab(agentName: string): "Code" | "Data" | "PDF" {
  if (agentName === "Data Agent") return "Data";
  if (agentName === "Coding Agent") return "Code";
  return "PDF";
}

/**
 * Deterministic parity router mirroring backend/orchestrator/router.py line-for-line
 * when the optional FastAPI backend on localhost:8000 is not started.
 */
function routeLocally(prompt: string): RouteResponseState {
  const lower = prompt.toLowerCase();
  if (["excel", "csv", "analyze", "chart", "data", "pandas"].some((k) => lower.includes(k))) {
    return {
      selected_agent: "Data Agent",
      confidence: 0.96,
      reasoning: "Excel/Data keywords detected. Routing to Data Agent.",
      source: "local-parity",
      canvasTarget: "Data",
    };
  }
  if (["pdf", "document", "read"].some((k) => lower.includes(k))) {
    return {
      selected_agent: "PDF Agent",
      confidence: 0.92,
      reasoning: "Document keywords detected. Routing to PDF Agent.",
      source: "local-parity",
      canvasTarget: "PDF",
    };
  }
  if (["code", "bug", "python", "react", "error"].some((k) => lower.includes(k))) {
    return {
      selected_agent: "Coding Agent",
      confidence: 0.95,
      reasoning: "Programming keywords detected. Routing to Coding Agent.",
      source: "local-parity",
      canvasTarget: "Code",
    };
  }
  if (["study", "explain", "flashcard", "learn", "quiz"].some((k) => lower.includes(k))) {
    return {
      selected_agent: "Study Agent",
      confidence: 0.88,
      reasoning: "Learning keywords detected. Routing to Study Agent.",
      source: "local-parity",
      canvasTarget: "PDF",
    };
  }
  if (["search", "research", "find", "latest"].some((k) => lower.includes(k))) {
    return {
      selected_agent: "Research Agent",
      confidence: 0.9,
      reasoning: "Search keywords detected. Routing to Research Agent.",
      source: "local-parity",
      canvasTarget: "PDF",
    };
  }
  if (["write", "email", "report", "essay", "draft"].some((k) => lower.includes(k))) {
    return {
      selected_agent: "Writing Agent",
      confidence: 0.89,
      reasoning: "Writing keywords detected. Routing to Writing Agent.",
      source: "local-parity",
      canvasTarget: "PDF",
    };
  }
  if (["resume", "interview", "ats", "career", "job"].some((k) => lower.includes(k))) {
    return {
      selected_agent: "Career Agent",
      confidence: 0.94,
      reasoning: "Career prep keywords detected. Routing to Career Agent.",
      source: "local-parity",
      canvasTarget: "PDF",
    };
  }
  return {
    selected_agent: "Research Agent",
    confidence: 0.6,
    reasoning: "No specific domain detected. Defaulting to general Research Agent.",
    source: "local-parity",
    canvasTarget: "PDF",
  };
}

export function ClosingContactSection({
  prefillPrompt,
  onNavigate,
}: ClosingContactSectionProps) {
  const [promptInput, setPromptInput] = useState("");
  const [prevPrefill, setPrevPrefill] = useState("");
  const [schemaOpen, setSchemaOpen] = useState(false);
  const [routing, setRouting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [routed, setRouted] = useState<RouteResponseState | null>(null);

  if (prefillPrompt && prefillPrompt !== prevPrefill) {
    setPrevPrefill(prefillPrompt);
    setPromptInput(prefillPrompt);
    setError(null);
  }

  const executeRoute = async (text: string) => {
    const clean = text.trim();
    if (clean.length < 4) {
      setError("Please enter a prompt or task for UniAgent AI to classify.");
      return;
    }
    setError(null);
    setRouting(true);

    // Attempt live FastAPI backend if NEXT_PUBLIC_API_URL is set or running locally
    const apiBase =
      process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
      (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
        ? "http://127.0.0.1:8000"
        : "");

    if (apiBase) {
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 1800);
        const res = await fetch(`${apiBase}/api/route`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt: clean }),
          signal: controller.signal,
        });
        clearTimeout(timer);
        if (res.ok) {
          const data = (await res.json()) as {
            selected_agent: string;
            confidence: number;
            reasoning: string;
          };
          setRouted({
            selected_agent: data.selected_agent,
            confidence: data.confidence,
            reasoning: data.reasoning,
            source: "backend",
            canvasTarget: mapAgentToCanvasTab(data.selected_agent),
          });
          setRouting(false);
          return;
        }
      } catch {
        // Backend offline -> use local orchestrator parity
      }
    }

    setRouted(routeLocally(clean));
    setRouting(false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void executeRoute(promptInput);
  };

  return (
    <section
      id={SITE_CONFIG.closing.id}
      aria-labelledby="closing-heading"
      className="relative z-10 scroll-mt-20 px-5 sm:px-8 lg:px-12 pt-20 pb-24"
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Large White & Orange Invitation Headline matching frame_101s.png */}
        <h2
          id="closing-heading"
          className="font-display uppercase font-extrabold tracking-[-0.03em] leading-[0.98] text-[clamp(2.4rem,6.4vw,5.4rem)]"
        >
          <span className="block text-white">{SITE_CONFIG.closing.headlineLine1}</span>
          <span className="block text-[#f27c22]">{SITE_CONFIG.closing.headlineLine2}</span>
        </h2>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-md">
            <p className="text-sm sm:text-[15px] text-[#b4b4c4] leading-relaxed">
              {SITE_CONFIG.closing.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => {
                  document.getElementById("uniagent-router-input")?.focus();
                }}
                className="focus-ring inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#f27c22] hover:bg-[#ff8f3a] text-[#050508] text-xs font-semibold transition-colors cursor-pointer"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#050508]" aria-hidden="true" />
                <span>{SITE_CONFIG.closing.primaryCta}</span>
              </button>

              <button
                type="button"
                aria-expanded={schemaOpen}
                onClick={() => setSchemaOpen((v) => !v)}
                className="focus-ring inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 bg-white/[0.02] hover:border-white/45 text-white text-xs transition-colors cursor-pointer"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#f27c22]" aria-hidden="true" />
                <span>
                  {schemaOpen ? "Hide schema" : SITE_CONFIG.closing.secondaryCta}
                </span>
              </button>
            </div>
          </div>

          <div className="text-left sm:text-right">
            <p className="eyebrow-label text-[10px]">{SITE_CONFIG.closing.endpointEyebrow}</p>
            <p className="mt-1.5 font-mono text-lg sm:text-xl text-white">
              {SITE_CONFIG.closing.endpointValue}
            </p>
            <p className="mt-1 text-xs text-[#8e8ea0]">{SITE_CONFIG.closing.endpointSub}</p>
          </div>
        </div>

        {schemaOpen && (
          <div className="mt-8 rounded-xl border border-white/10 bg-[#0b0b12]/90 p-5 font-mono text-xs text-white/80 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-lg border border-white/[0.07] bg-black/50 p-4">
              <p className="text-[#f27c22] mb-1.5">class RouteRequest(BaseModel):</p>
              <p className="pl-4 text-white/75">prompt: str</p>
            </div>
            <div className="rounded-lg border border-white/[0.07] bg-black/50 p-4">
              <p className="text-[#9d7cf6] mb-1.5">class RouteResponse(BaseModel):</p>
              <p className="pl-4 text-white/75">selected_agent: str</p>
              <p className="pl-4 text-white/75">confidence: float</p>
              <p className="pl-4 text-white/75">reasoning: str</p>
            </div>
          </div>
        )}

        {/* Interactive Live Prompt Router Console */}
        <div className="mt-12 rounded-2xl border border-white/[0.09] bg-[#0a0a10]/92 backdrop-blur-md p-6 sm:p-8 shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <div className="flex items-center gap-2.5">
              <Terminal className="w-4 h-4 text-[#f27c22]" />
              <span className="eyebrow-label text-[#d4d4e0]">
                {SITE_CONFIG.routerConsole.eyebrow}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("services")}
              className="focus-ring text-[11px] font-mono text-[#9898aa] hover:text-white cursor-pointer"
            >
              7 Specialist Agents Active
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {SITE_CONFIG.routerConsole.quickSamples.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() => {
                  setPromptInput(chip.prompt);
                  void executeRoute(chip.prompt);
                }}
                className="focus-ring px-3 py-1.5 rounded-full border border-white/12 bg-white/[0.03] hover:border-[#f27c22]/60 hover:bg-[#f27c22]/10 text-[11.5px] text-white/85 transition-colors cursor-pointer"
              >
                {chip.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} noValidate className="flex flex-col sm:flex-row gap-3">
            <label htmlFor="uniagent-router-input" className="sr-only">
              Enter a prompt for UniAgent AI router
            </label>
            <input
              id="uniagent-router-input"
              type="text"
              value={promptInput}
              onChange={(e) => setPromptInput(e.target.value)}
              placeholder={SITE_CONFIG.routerConsole.placeholder}
              className="focus-ring flex-1 rounded-xl border border-white/12 bg-[#060609] px-4 py-3 text-sm text-white placeholder:text-[#66667a]"
            />
            <button
              type="submit"
              disabled={routing}
              className="focus-ring inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#f27c22] hover:bg-[#ff8f3a] disabled:opacity-60 text-[#050508] text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{routing ? "Routing..." : SITE_CONFIG.routerConsole.submitLabel}</span>
            </button>
          </form>

          {error && (
            <p role="alert" className="mt-3 text-xs text-[#ff7b6b]">
              {error}
            </p>
          )}

          {routed && (
            <div
              role="status"
              className="mt-5 rounded-xl border border-[#f27c22]/35 bg-[#120e14]/90 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-[10px] tracking-[0.16em] uppercase px-2.5 py-0.5 rounded bg-[#f27c22]/20 text-[#ffa65c]">
                    {routed.selected_agent}
                  </span>
                  <span className="font-mono text-xs text-white/80">
                    {(routed.confidence * 100).toFixed(0)}% Confidence
                  </span>
                  <span className="font-mono text-[10px] text-white/45">
                    Target Canvas: {routed.canvasTarget} Tab
                  </span>
                </div>
                <p className="mt-2 text-sm text-[#dcdce6]">{routed.reasoning}</p>
              </div>

              <button
                type="button"
                onClick={() => setRouted(null)}
                className="focus-ring self-start sm:self-center px-3.5 py-1.5 rounded-lg border border-white/12 text-[11px] uppercase tracking-wider text-white/70 hover:text-white cursor-pointer"
              >
                Clear
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
