import type { AssetSlotId } from "./assetSlots";

export interface NavItemConfig {
  id: string;
  label: string;
  href: string;
}

export interface AgentServiceConfig {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  confidence: string;
  description: string;
  capabilities: string[];
  keywords: string[];
  samplePrompt: string;
  slotId: AssetSlotId;
  accentTone: "orange" | "purple";
  ctaLabel: string;
  visualVariant: "data" | "coding" | "pdf" | "research" | "writing" | "career";
  architectureNote: string;
}

export interface WhyPillarConfig {
  id: string;
  title: string;
  description: string;
  wide: boolean;
  visualVariant: "routing" | "command" | "canvas" | "modular";
}

export interface ModuleShowcaseConfig {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  slotId: AssetSlotId;
  featured?: boolean;
  themeBg: "dark" | "ivory" | "orange" | "slate";
  visualKind: "command-center" | "fastapi-route" | "classifier" | "canvas-tabs" | "career-study";
  samplePrompt: string;
  details: string;
}

export interface ProcessStepConfig {
  numeral: string;
  title: string;
  description: string;
  specBadge: string;
}

export interface ArticleConfig {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  authorLine: string;
  highlightOnHover?: boolean;
  visualVariant: "dual-orbs" | "workspace-lamp" | "laptop-canvas";
  fullBody: string[];
}

export interface FAQItemConfig {
  id: string;
  question: string;
  answer: string;
}

export interface DirectoryTileConfig {
  id: string;
  title: string;
  subtitle: string;
  code: string;
  kind: "agent" | "stack";
  tone: "dark" | "light" | "orange" | "purple";
  linkedServiceId?: string;
  samplePrompt?: string;
}

export const SITE_CONFIG = {
  brand: {
    name: "UNIAGENT",
    suffix: "AI",
    fullName: "UniAgent AI — Unified Multi-Agent Orchestrator",
    tagline:
      "Routing natural-language prompts across seven domain specialists inside one dynamic artifact canvas.",
    copyright: "© 2026 UniAgent AI. Reference-derived interface reconstruction.",
    attribution: "Unified Command Center & FastAPI Orchestrator",
  },

  navigation: {
    links: [
      { id: "top", label: "Home", href: "#top" },
      { id: "services", label: "Agents", href: "#services" },
      { id: "work", label: "Modules", href: "#work" },
      { id: "about", label: "About", href: "#about" },
      { id: "insights", label: "Insights", href: "#insights" },
      { id: "contact", label: "Router", href: "#contact" },
    ] satisfies NavItemConfig[],
    ctaLabel: "Test router",
    ctaHref: "#contact",
    menuLabel: "Menu",
  },

  hero: {
    eyebrow: "UNIAGENT AI ORCHESTRATOR",
    headlineLine1: "SEVEN SPECIALIZED AGENTS.",
    headlineLine2: "ONE UNIAGENT ENGINE.",
    description:
      "Data analytics, code synthesis, PDF parsing, research, study, writing and career prep—routed into one practical multi-agent system.",
    primaryCta: "Test a prompt",
    secondaryCta: "Explore agents",
    scrollCue: "SCROLL TO DISCOVER",
    marqueeItems: [
      "DATA AGENT",
      "CODING AGENT",
      "PDF AGENT",
      "STUDY AGENT",
      "RESEARCH AGENT",
      "WRITING AGENT",
      "CAREER AGENT",
      "FASTAPI ORCHESTRATOR",
      "DYNAMIC ARTIFACT CANVAS",
    ],
  },

  overview: {
    id: "about",
    eyebrow: "WHAT UNIAGENT AI IS",
    statement:
      "Most AI chats leave you juggling scattered prompts in a single window. UniAgent AI orchestrates the whole pipeline — intent classification, seven specialist agents, FastAPI routing and a dynamic artifact canvas — and makes it work as one.",
    attribution: {
      eyebrow: "CORE ORCHESTRATOR",
      title: "FastAPI + Next.js Engine",
      subtitle: "POST /api/route · Deterministic keyword classification with confidence scoring.",
      linkLabel: "Explore architecture",
      targetId: "process",
    },
  },

  services: {
    id: "services",
    eyebrow: "SPECIALIZED CAPABILITIES",
    heading: "What UniAgent does",
    subheading:
      "Seven specialist agents unified behind one smart router. Start with the task you need.",
    rightLinkLabel: "Test live router",
    items: [
      {
        id: "data-agent",
        index: "01",
        title: "Data Agent",
        shortTitle: "Data Agent",
        confidence: "0.96 Confidence",
        description:
          "Built for structured spreadsheets, exploratory summaries, and chart-ready tabular insights.",
        capabilities: [
          "CSV & Excel Parsing",
          "Pandas Summarization",
          "Statistical Metrics",
          "Chart Synthesis",
          "Data Cleaning",
        ],
        keywords: ["excel", "csv", "analyze", "chart", "data", "pandas"],
        samplePrompt: "Analyze this sales CSV with pandas and generate a revenue chart",
        slotId: "service-01-image",
        accentTone: "orange",
        ctaLabel: "Inspect Data Agent",
        visualVariant: "data",
        architectureNote:
          "Matches excel, csv, analyze, chart, data, pandas in router.py (0.96 confidence) and renders structured outputs inside the Data Canvas.",
      },
      {
        id: "coding-agent",
        index: "02",
        title: "Coding Agent",
        shortTitle: "Coding Agent",
        confidence: "0.95 Confidence",
        description:
          "Engineered for Python, React, TypeScript debugging, bug resolution, and clean code output.",
        capabilities: [
          "Python & React Generation",
          "Stack Trace Debugging",
          "Refactor Guidance",
          "Error Diagnostics",
          "Code Canvas View",
        ],
        keywords: ["code", "bug", "python", "react", "error"],
        samplePrompt: "Fix a Python bug and refactor the React state hook in clean code",
        slotId: "service-02-image",
        accentTone: "purple",
        ctaLabel: "Inspect Coding Agent",
        visualVariant: "coding",
        architectureNote:
          "Matches code, bug, python, react, error in router.py (0.95 confidence) and streams syntax blocks into the Code Artifact Canvas.",
      },
      {
        id: "pdf-agent",
        index: "03",
        title: "PDF Agent",
        shortTitle: "PDF Agent",
        confidence: "0.92 Confidence",
        description:
          "Focused on reading dense documents, extracting key highlights, and summarizing long files.",
        capabilities: [
          "PDF Document Parsing",
          "Key Section Highlights",
          "Structured Extraction",
          "Quick Summaries",
          "PDF Canvas View",
        ],
        keywords: ["pdf", "document", "read"],
        samplePrompt: "Read this quarterly PDF document and summarize key sections",
        slotId: "service-03-image",
        accentTone: "orange",
        ctaLabel: "Inspect PDF Agent",
        visualVariant: "pdf",
        architectureNote:
          "Matches pdf, document, read in router.py (0.92 confidence) and organizes extracted notes in the PDF Canvas tab.",
      },
      {
        id: "research-agent",
        index: "04",
        title: "Research Agent",
        shortTitle: "Research Agent",
        confidence: "0.90 / 0.60 Fallback",
        description:
          "Handles structured information lookup, latest findings synthesis, and serves as safe fallback.",
        capabilities: [
          "Structured Web Lookup",
          "Fact & Source Synthesis",
          "Latest Topic Briefs",
          "Default 0.60 Fallback",
          "Citation Clarity",
        ],
        keywords: ["search", "research", "find", "latest"],
        samplePrompt: "Research the latest multi-agent orchestration benchmarks and summarize",
        slotId: "service-04-image",
        accentTone: "purple",
        ctaLabel: "Inspect Research Agent",
        visualVariant: "research",
        architectureNote:
          "Matches search, research, find, latest at 0.90 confidence and acts as the automatic general fallback (0.60) when no specific domain keyword triggers.",
      },
      {
        id: "writing-study-agent",
        index: "05",
        title: "Writing & Study Agents",
        shortTitle: "Writing & Study Suite",
        confidence: "0.89 / 0.88 Confidence",
        description:
          "Dual specialists pairing structured drafting (reports, emails, essays) with flashcards and quizzes.",
        capabilities: [
          "Reports & Email Drafts",
          "Essay Structuring",
          "Concept Explanations",
          "Study Flashcards",
          "Practice Quizzes",
        ],
        keywords: ["write", "email", "report", "draft", "study", "explain", "flashcard", "quiz"],
        samplePrompt: "Explain FastAPI dependency injection with study flashcards and a quiz",
        slotId: "service-05-image",
        accentTone: "orange",
        ctaLabel: "Inspect Writing & Study",
        visualVariant: "writing",
        architectureNote:
          "Combines Writing Agent (0.89: write, email, report, essay, draft) and Study Agent (0.88: study, explain, flashcard, learn, quiz) from backend/orchestrator/router.py.",
      },
      {
        id: "career-agent",
        index: "06",
        title: "Career Agent",
        shortTitle: "Career Agent",
        confidence: "0.94 Confidence",
        description:
          "Guides resume alignment, ATS optimization, job targeting, and structured interview prep.",
        capabilities: [
          "Resume Critique",
          "ATS Keyword Alignment",
          "Role Targeting",
          "Interview Simulation",
          "Structured Checklists",
        ],
        keywords: ["resume", "interview", "ats", "career", "job"],
        samplePrompt: "Review my backend developer resume for ATS alignment and interview prep",
        slotId: "service-06-image",
        accentTone: "purple",
        ctaLabel: "Inspect Career Agent",
        visualVariant: "career",
        architectureNote:
          "Matches resume, interview, ats, career, job in router.py (0.94 confidence) for tailored career preparation workflows.",
      },
    ] satisfies AgentServiceConfig[],
  },

  why: {
    id: "pillars",
    heading: "Why UniAgent AI",
    pillars: [
      {
        id: "why-intent",
        title: "Intent-First Routing",
        description:
          "Every natural-language prompt hits POST /api/route first—selecting the right specialist agent with transparent confidence scoring and reasoning.",
        wide: true,
        visualVariant: "routing",
      },
      {
        id: "why-single",
        title: "One Command Center",
        description:
          "No juggling disconnected AI apps. One focused prompt bar handles data, code, documents, study and career tasks.",
        wide: false,
        visualVariant: "command",
      },
      {
        id: "why-canvas",
        title: "Dynamic Artifact Canvas",
        description:
          "Splits conversation on the left from dedicated Code, Data and PDF surfaces on the right so outputs stay readable.",
        wide: false,
        visualVariant: "canvas",
      },
      {
        id: "why-modular",
        title: "Modular & LLM-Ready",
        description:
          "Phase 1 Pydantic RouteRequest → RouteResponse contracts in FastAPI are structured cleanly for instant semantic LLM upgrades.",
        wide: true,
        visualVariant: "modular",
      },
    ] satisfies WhyPillarConfig[],
  },

  work: {
    id: "work",
    eyebrow: "CORE ARCHITECTURE",
    heading: "Selected modules",
    rightLinkLabel: "View process",
    modules: [
      {
        id: "mod-command-center",
        title: "Command Center & Dynamic Artifact Canvas",
        subtitle:
          "Split-pane AI workspace coordinating live prompt routing with synchronized Code, Data and PDF views.",
        badge: "Core Workspace",
        slotId: "project-01-cover",
        featured: true,
        themeBg: "dark",
        visualKind: "command-center",
        samplePrompt: "Analyze customer retention CSV and plot monthly cohorts",
        details:
          "UniAgent AI keeps your prompt stream on the left and dedicated multi-modal artifacts (Code, Data, PDF) on the right so complex tasks never drown in chat scrollback.",
      },
      {
        id: "mod-fastapi-router",
        title: "FastAPI Route Engine",
        subtitle: "POST /api/route · RouteRequest → RouteResponse",
        badge: "Backend API",
        slotId: "project-02-cover",
        themeBg: "dark",
        visualKind: "fastapi-route",
        samplePrompt: "Debug TypeScript Next.js hydration error in React component",
        details:
          "Implemented in backend/main.py and backend/orchestrator/router.py using FastAPI + Pydantic v2 models with CORS configured for seamless Next.js integration.",
      },
      {
        id: "mod-classifier",
        title: "7-Agent Classification Matrix",
        subtitle: "Confidence Telemetry · 0.60 Default Fallback",
        badge: "Orchestrator",
        slotId: "project-03-cover",
        themeBg: "ivory",
        visualKind: "classifier",
        samplePrompt: "Read attached PDF specification and extract API requirements",
        details:
          "Deterministic keyword matching evaluates seven distinct specialist domains (Data 0.96, Coding 0.95, Career 0.94, PDF 0.92, Research 0.90, Writing 0.89, Study 0.88).",
      },
      {
        id: "mod-canvas-views",
        title: "Code, Data & PDF Tabs",
        subtitle: "Context-Aware Artifact Rendering Surfaces",
        badge: "UI System",
        slotId: "project-04-cover",
        themeBg: "orange",
        visualKind: "canvas-tabs",
        samplePrompt: "Draft an executive report summarizing Q4 product milestones",
        details:
          "Switches automatically between syntax-formatted code output, tabular analytics previews, and structured document summaries based on the selected agent.",
      },
      {
        id: "mod-study-career",
        title: "Study, Research & Career Suite",
        subtitle: "Flashcards · Web Synthesis · ATS Alignment",
        badge: "Specialists",
        slotId: "project-05-cover",
        themeBg: "ivory",
        visualKind: "career-study",
        samplePrompt: "Create study flashcards for system design interviews and ATS resume tips",
        details:
          "Supports targeted knowledge workflows—from interactive concept quizzes to applicant-tracking resume alignment.",
      },
    ] satisfies ModuleShowcaseConfig[],
  },

  process: {
    id: "process",
    eyebrow: "HOW UNIAGENT WORKS",
    steps: [
      {
        numeral: "01",
        title: "Intake",
        description:
          "A natural-language task enters the unified Command Center and dispatches via POST /api/route.",
        specBadge: "RouteRequest(prompt)",
      },
      {
        numeral: "02",
        title: "Classify",
        description:
          "The FastAPI orchestrator evaluates domain keywords across Data, Code, PDF, Study, Research, Writing and Career.",
        specBadge: "router.py",
      },
      {
        numeral: "03",
        title: "Dispatch",
        description:
          "The highest-match specialist receives execution priority with scored confidence and transparent reasoning.",
        specBadge: "RouteResponse",
      },
      {
        numeral: "04",
        title: "Render",
        description:
          "Responses stream into the Dynamic Artifact Canvas—Code, Data tables, or structured PDF highlights.",
        specBadge: "Artifact Canvas",
      },
      {
        numeral: "05",
        title: "Fallback & Scale",
        description:
          "Unmatched queries default gracefully to Research Agent (0.60), structured cleanly for Phase 2 LLM routing.",
        specBadge: "LLM-Ready",
      },
    ] satisfies ProcessStepConfig[],
  },

  insights: {
    id: "insights",
    eyebrow: "ENGINEERING NOTES",
    heading: "Recent thinking",
    rightLinkLabel: "Try live router",
    articles: [
      {
        id: "note-routing",
        category: "ORCHESTRATION",
        title: "How UniAgent Routes Every Prompt Cleanly",
        excerpt:
          "How confidence-scored intent classification replaces one-size-fits-all chat prompts with deterministic agent selection.",
        authorLine: "UniAgent AI · router.py · Core Spec",
        visualVariant: "dual-orbs",
        fullBody: [
          "Generic chat interfaces treat spreadsheets, bug traces, legal PDFs, and resume reviews with identical framing. In UniAgent AI, incoming prompts pass through an explicit orchestration step first.",
          "Implemented in backend/orchestrator/router.py, the RouteRequest payload is evaluated against domain criteria and emits a typed RouteResponse containing selected_agent, confidence (up to 0.96), and human-readable reasoning.",
          "Whenever no narrow domain keyword appears, UniAgent AI falls back cleanly to the Research Agent at 0.60 confidence—guaranteeing predictable system behavior.",
        ],
      },
      {
        id: "note-canvas",
        category: "INTERFACE DESIGN",
        title: "Why Artifact Canvases Beat Linear Chat",
        excerpt:
          "Separating conversational guidance from dedicated Code, Data and PDF views keeps multi-step work structured and readable.",
        authorLine: "UniAgent AI · Next.js Workspace · UI",
        visualVariant: "workspace-lamp",
        fullBody: [
          "Linear chat feeds break down the moment an agent produces a 120-line React component, a multi-column CSV audit, or dense PDF highlights.",
          "UniAgent AI pairs a conversational Command Center with a Dynamic Artifact Canvas supporting dedicated Code, Data, and PDF tabs—letting specialists place structured output right beside your thread.",
        ],
      },
      {
        id: "note-llm-upgrade",
        category: "BACKEND ARCHITECTURE",
        title: "Upgrading From Rules to Semantic Routing",
        excerpt:
          "Why a clean FastAPI + Pydantic boundary lets UniAgent evolve from Phase 1 rules to full LLM tool routing.",
        authorLine: "UniAgent AI · FastAPI · Phase 1 → Phase 2",
        highlightOnHover: true,
        visualVariant: "laptop-canvas",
        fullBody: [
          "By keeping routing decoupled behind POST /api/route and Pydantic validation contracts, the frontend stays agnostic to whether classification uses deterministic rules or semantic embeddings.",
          "Phase 1 ships fast, zero-latency deterministic classification for all seven domain agents while maintaining exact response schemas required for Phase 2 LLM orchestrators.",
        ],
      },
    ] satisfies ArticleConfig[],
  },

  faq: {
    id: "faq",
    eyebrow: "BEFORE YOU TEST",
    headingLines: ["Questions", "we get first"],
    subtitle:
      "Inspecting how UniAgent AI classifies, routes and renders prompts? Everything is documented openly right here.",
    items: [
      {
        id: "faq-agents",
        question: "Which specialized agents are built into UniAgent AI?",
        answer:
          "UniAgent AI coordinates seven specialists: Data Agent (0.96), Coding Agent (0.95), Career Agent (0.94), PDF Agent (0.92), Research Agent (0.90), Writing Agent (0.89), and Study Agent (0.88).",
      },
      {
        id: "faq-endpoint",
        question: "How does POST /api/route classify a prompt?",
        answer:
          "Prompts enter via RouteRequest(prompt: str) on the Python FastAPI server (backend/main.py). router.py scans normalized intent keywords and returns RouteResponse(selected_agent, confidence, reasoning).",
      },
      {
        id: "faq-fallback",
        question: "What happens if a prompt has no domain-specific keywords?",
        answer:
          "If none of the seven specialist keyword sets match, the orchestrator safely defaults to the Research Agent at 0.60 confidence with clear fallback reasoning.",
      },
      {
        id: "faq-canvas",
        question: "What is the Dynamic Artifact Canvas?",
        answer:
          "It is the structured output half of UniAgent AI's split interface, organized into Code, Data, and PDF views so agent deliverables stay separate from conversational prompts.",
      },
      {
        id: "faq-stack",
        question: "What technologies power the UniAgent AI stack?",
        answer:
          "The frontend runs on Next.js 16, React 19, TypeScript, Tailwind CSS v4, and Three.js WebGL; the backend orchestrator runs on Python FastAPI with Pydantic.",
      },
    ] satisfies FAQItemConfig[],
  },

  partnersDirectory: {
    id: "directory",
    eyebrow: "ECOSYSTEM & STACK",
    heading: "Agents & core stack",
    subtitle: "7 specialized agents across 7 foundational technologies.",
    rightLinkLabel: "Test in router",
    tiles: [
      { id: "d-data", title: "Data Agent", subtitle: "CSV, Excel & Pandas · 0.96", code: "01 DATA", kind: "agent", tone: "dark", linkedServiceId: "data-agent", samplePrompt: "Analyze CSV revenue metrics and plot chart with pandas" },
      { id: "d-coding", title: "Coding Agent", subtitle: "Python & React · 0.95", code: "02 CODE", kind: "agent", tone: "purple", linkedServiceId: "coding-agent", samplePrompt: "Fix a Python async bug in our React state loader" },
      { id: "d-pdf", title: "PDF Agent", subtitle: "Docs & Highlights · 0.92", code: "03 PDF", kind: "agent", tone: "light", linkedServiceId: "pdf-agent", samplePrompt: "Read this architecture PDF document and summarize" },
      { id: "d-study", title: "Study Agent", subtitle: "Flashcards & Quiz · 0.88", code: "04 STUDY", kind: "agent", tone: "orange", linkedServiceId: "writing-study-agent", samplePrompt: "Explain neural transformers with study flashcards and a quiz" },
      { id: "d-research", title: "Research Agent", subtitle: "Search & Fallback · 0.90", code: "05 SEARCH", kind: "agent", tone: "light", linkedServiceId: "research-agent", samplePrompt: "Research the latest evaluation suites for multi-agent routers" },
      { id: "d-writing", title: "Writing Agent", subtitle: "Reports & Drafts · 0.89", code: "06 WRITE", kind: "agent", tone: "purple", linkedServiceId: "writing-study-agent", samplePrompt: "Draft an engineering email report summarizing Q4 progress" },
      { id: "d-career", title: "Career Agent", subtitle: "Resume & ATS · 0.94", code: "07 CAREER", kind: "agent", tone: "dark", linkedServiceId: "career-agent", samplePrompt: "Optimize my software engineer resume for ATS interviews" },
      { id: "d-fastapi", title: "FastAPI Engine", subtitle: "Python API Server", code: "FASTAPI", kind: "stack", tone: "purple", samplePrompt: "Inspect FastAPI Python route handler code" },
      { id: "d-pydantic", title: "Pydantic v2", subtitle: "Typed Route Schemas", code: "SCHEMA", kind: "stack", tone: "dark", samplePrompt: "Explain Pydantic data validation models with examples" },
      { id: "d-nextjs", title: "Next.js 16", subtitle: "App Router Workspace", code: "NEXT.JS", kind: "stack", tone: "light", samplePrompt: "Write clean Next.js TypeScript code for the command center" },
      { id: "d-threejs", title: "Three.js WebGL", subtitle: "3D Spatial Hero Canvas", code: "THREE.JS", kind: "stack", tone: "light", samplePrompt: "Analyze frame stability data in Three.js chart" },
      { id: "d-react", title: "React 19", subtitle: "Interactive UI State", code: "REACT 19", kind: "stack", tone: "light", samplePrompt: "Fix React 19 error boundary bug in code" },
      { id: "d-tailwind", title: "Tailwind v4", subtitle: "Design Token System", code: "TAILWIND", kind: "stack", tone: "light", samplePrompt: "Draft CSS token documentation report" },
      { id: "d-canvas", title: "+ Canvas", subtitle: "Code · Data · PDF Views", code: "+3 MODES", kind: "stack", tone: "dark", samplePrompt: "Summarize PDF spec and extract data metrics" },
    ] satisfies DirectoryTileConfig[],
  },

  closing: {
    id: "contact",
    headlineLine1: "GOT A WORKFLOW",
    headlineLine2: "WORTH ROUTING?",
    description:
      "Enter any prompt below. UniAgent AI runs your input against the FastAPI orchestrator contract—live when the API is running, or with seamless local classification parity.",
    primaryCta: "Route a prompt",
    secondaryCta: "Inspect schema",
    endpointEyebrow: "ORCHESTRATOR",
    endpointValue: "POST /api/route",
    endpointSub: "RouteRequest → RouteResponse · 7 Specialist Agents",
  },

  routerConsole: {
    eyebrow: "LIVE PROMPT ROUTER",
    placeholder:
      "Try: 'Analyze sales CSV with pandas', 'Fix Python React bug', 'Summarize PDF document', or 'Prep my resume'...",
    submitLabel: "Route Prompt",
    quickSamples: [
      { label: "CSV Analytics", prompt: "Analyze quarterly sales CSV data and render a pandas chart" },
      { label: "Python / React", prompt: "Debug this Python API error and fix React state code" },
      { label: "PDF Summary", prompt: "Read our technical PDF document and extract key specs" },
      { label: "Study Deck", prompt: "Explain FastAPI async routing with study flashcards and a quiz" },
      { label: "Career / ATS", prompt: "Review my resume for ATS keywords and interview prep" },
    ],
  },

  footer: {
    barEyebrow: "COMMAND CENTER",
    barHeadline: "POST /api/route",
    barSub: "FastAPI Backend · Dynamic Code, Data & PDF Artifact Canvas",
    barCtaLabel: "Try live router",
    positioning:
      "Unified multi-agent prompt orchestration. Built to turn fragmented prompts into structured results across seven domain specialists.",
    pagesHeading: "PAGES",
    agentsHeading: "AGENTS",
    stackHeading: "ARCHITECTURE",
    stackAddressLines: [
      "Frontend: Next.js 16 + Three.js",
      "Backend: FastAPI · router.py",
      "Config: src/config/siteConfig.ts",
    ],
    legalLinks: [
      { id: "privacy", label: "Privacy Notice", text: "UniAgent AI processes routing prompts cleanly in your browser or local FastAPI endpoint with zero tracking cookies." },
      { id: "terms", label: "System Terms", text: "Reference-inspired studio layout customized exclusively for UniAgent AI multi-agent orchestration." },
      { id: "contract", label: "API Contract", text: "POST /api/route accepts RouteRequest(prompt: str) and returns RouteResponse(selected_agent, confidence, reasoning)." },
    ],
  },
} as const;
