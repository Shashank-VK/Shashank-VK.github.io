// Single source of truth for portfolio content.
// Claims traceable to ~/workspace/goals/job-search-v2/FACTS.md (checked 24-25 Dec 2026)
// and public repos at github.com/Shashank-VK. No invented metrics.

export type Project = {
  slug: string;
  name: string;
  tag: string;
  problem: string;
  summary: string;
  features: string[];
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  year: string;
};

export const GITHUB_USER = "Shashank-VK";
export const GITHUB_URL = "https://github.com/Shashank-VK";
export const LINKEDIN_URL = "https://www.linkedin.com/in/shashankareddy-karamudi";
export const EMAIL = "shashankvkaramudi51@gmail.com";
export const RESUME_URL = "/resume.pdf";

export const featured: Project[] = [
  {
    slug: "talent-market-scout",
    name: "Talent Market Scout",
    tag: "AI agents · LangGraph",
    problem: "A vague job-search ask gets wrong results, and model-written numbers cannot be trusted unchecked.",
    summary: "Assessment build. LangGraph agent that pauses for 1-3 clarifying questions, resumes the same thread, and calls a jobs API by tool calling. The LLM labels, Python computes all numbers, and an audit checks the prose. Proof: 13/15 relevance, 14/15 seniority hand-checked on 15 live Bangalore Data Analyst postings; 20/20 clarification golden set.",
    features: ["Pause/resume clarification in one thread", "LLM labels, Python computes every number", "Audit pass checks generated prose"],
    stack: ["Python", "LangGraph", "LangChain", "LLM tool calling"],
    repoUrl: "https://github.com/Shashank-VK/talent-market-scout",
    year: "2026",
  },
  {
    slug: "karbon",
    name: "Karbon",
    tag: "AI finance · Verified answers",
    problem: "Finance answers cannot be trusted if the LLM writes the numbers itself.",
    summary: "Assessment build on synthetic restaurant-chain data, the model plans the lookup and never writes a number. Deterministic code checks the plan, runs it, second-checks it, and shows source rows with each answer. Balances reconcile across 2,086 bank ledger rows; custom SQL is labelled not double-checked.",
    features: ["Model plans, code computes", "Source rows shown with every answer", "Synthetic data, stated plainly"],
    stack: ["Python", "SQL", "LLM APIs"],
    repoUrl: "https://github.com/Shashank-VK/karbon",
    year: "2026",
  },
  {
    slug: "evalforge",
    name: "EvalForge",
    tag: "LLM evaluation",
    problem: "LLM changes ship blind when quality, latency, token use and cost are not measured the same way every time.",
    summary: "Provider-agnostic LLM evaluation harness with a CLI, standalone HTML reports, a deterministic offline mock/fixture CI gate, and a spending-cap preflight. 58 tests passed in a fresh run.",
    features: ["Quality, latency, tokens and cost in one report", "Offline CI gate, no live model call", "Spending-cap preflight"],
    stack: ["Python", "LLM evaluation", "CLI", "HTML reports"],
    repoUrl: "https://github.com/Shashank-VK/evalforge",
    year: "2026",
  },
  {
    slug: "voicepilot",
    name: "VoicePilot",
    tag: "Voice AI agent",
    problem: "A voice agent needs speech in, reasoning with tools, and speech out in one flow, with bad audio handled safely.",
    summary: "Speech-to-text, LangGraph LLM agent with tools, and text-to-speech pipeline served with FastAPI, with defensive audio validation and latency telemetry. Full flow runs in a Gradio browser UI; 43 tests passed in a fresh run.",
    features: ["STT to agent to TTS end to end", "Defensive audio validation", "Latency telemetry"],
    stack: ["Python", "LangGraph", "FastAPI", "Gradio"],
    repoUrl: "https://github.com/Shashank-VK/voicepilot",
    year: "2026",
  },
  {
    slug: "green-grid-ai",
    name: "Green Grid AI",
    tag: "Location intelligence",
    problem: "EV charging demand in Bengaluru is uneven, and planners had no single view of where a charging site makes sense.",
    summary: "React and TypeScript dashboard with a FastAPI backend in Python, NumPy and SQL. Locations are ranked with a 1-10 Viability Index per 500m x 500m cell so candidate sites can be compared on one score.",
    features: ["1-10 Viability Index per 500m x 500m cell", "React/TypeScript dashboard", "FastAPI, NumPy, SQL scoring backend"],
    stack: ["React", "TypeScript", "FastAPI", "Python", "NumPy", "SQL"],
    repoUrl: "https://github.com/Shashank-VK/green-grid-ai",
    year: "2026",
  },
  {
    slug: "projectflow",
    name: "ProjectFlow",
    tag: "Full-stack backend",
    problem: "Teams need a task board where permissions and concurrent moves cannot silently corrupt state.",
    summary: "Django REST API with a React Kanban board and PostgreSQL storage. JWT authentication, Owner/Member/Viewer role-based access, fractional ordering, and HTTP 409 responses on stale moves.",
    features: ["JWT auth and RBAC", "Fractional ordering for board moves", "HTTP 409 on stale concurrent moves"],
    stack: ["Django REST", "React", "TypeScript", "PostgreSQL", "Docker"],
    repoUrl: "https://github.com/Shashank-VK/projectflow",
    year: "2026",
  },
];

export type OtherProject = {
  name: string;
  blurb: string;
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
};

export const others: OtherProject[] = [
  {
    name: "GroundedQA",
    blurb: "RAG question answering with FastAPI and pgvector: dense and full-text retrieval fused by reciprocal rank fusion, answers with citations.",
    stack: ["Python", "FastAPI", "PostgreSQL", "pgvector", "RAG"],
    repoUrl: "https://github.com/Shashank-VK/groundedqa",
  },
  {
    name: "MCP Agent Demo",
    blurb: "Model Context Protocol server exposing tools to a LangGraph agent client, with runtime tool discovery.",
    stack: ["Python", "MCP", "LangGraph"],
    repoUrl: "https://github.com/Shashank-VK/mcp-agent-demo",
  },
  {
    name: "Gnani Kirana Voice Agent",
    blurb: "Hinglish kirana ordering voice agent built for a challenge: Gnani Prisma speech-to-text and Timbre text-to-speech with LangGraph, on a synthetic catalog. 111 tests passed in a fresh run.",
    stack: ["Python", "LangGraph", "Voice AI"],
    repoUrl: "https://github.com/Shashank-VK/gnani-voicepilot",
  },
  {
    name: "GridCast",
    blurb: "EV fleet growth forecasting for 39 Washington State counties with scikit-learn Gradient Boosting: 9.65% MAPE against a 19.28% seasonal-naive baseline on a 12-month holdout.",
    stack: ["Python", "scikit-learn", "Forecasting"],
    repoUrl: "https://github.com/Shashank-VK/gridcast-ev-forecast",
  },
  {
    name: "CaseGate",
    blurb: "Local Python CLI that extracts structured, redacted facts from Salesforce Apex debug logs and checks a diagnosis draft with 3 deterministic contradiction rules. No network, no LLM; tested on synthetic cases.",
    stack: ["Python", "CLI", "Deterministic rules"],
    repoUrl: "https://github.com/Shashank-VK/casegate",
  },
  {
    name: "ApertureID",
    blurb: "Event-driven SCIM 2.0 provisioning gateway: HR webhooks in, downstream identity providers provisioned with idempotency, HMAC verification and a Merkle audit chain.",
    stack: ["Node.js", "PostgreSQL", "Redis", "SCIM 2.0"],
    repoUrl: "https://github.com/Shashank-VK/apertureID",
  },
  {
    name: "SEO & SERP Inspector",
    blurb: "Technical SEO auditor and Google SERP simulator: fetches a page, checks meta, OpenGraph, headings and indexability, returns a 0-100 health score.",
    stack: ["Next.js", "Cheerio", "CSS"],
    repoUrl: "https://github.com/Shashank-VK/seo-inspector-saas",
  },
];
