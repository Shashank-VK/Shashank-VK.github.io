// Single source of truth for portfolio content.
// Every field is derived from the public READMEs / GitHub API of github.com/Shashank-VK
// (snapshot 2026-10-07). Do not add claims that are not traceable to a repo.

export type Project = {
  slug: string;
  name: string;
  tag: string; // short category label
  problem: string;
  summary: string;
  features: string[];
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  year: string; // last push year from GitHub API
};

export const GITHUB_USER = "Shashank-VK";
export const GITHUB_URL = "https://github.com/Shashank-VK";

export const featured: Project[] = [
  {
    slug: "apertureid",
    name: "ApertureID",
    tag: "Identity infrastructure",
    problem:
      "HR systems and downstream apps (Entra ID, Okta, Google Workspace) fall out of sync when provisioning events are duplicated, reordered or lost.",
    summary:
      "An event-driven SCIM 2.0 provisioning gateway that ingests HR webhooks and provisions accounts to downstream identity providers with exactly-once semantics.",
    features: [
      "Byte-exact raw-body capture with timing-safe HMAC-SHA256 verification",
      "Atomic two-tier idempotency using a single-statement PostgreSQL CTE upsert",
      "Per-target BullMQ queues with Redis sliding-window circuit breakers",
      "AES-256-GCM envelope encryption and an append-only SHA-256 Merkle audit chain",
    ],
    stack: ["Node.js", "JavaScript", "PostgreSQL", "Redis", "BullMQ", "Docker", "SCIM 2.0"],
    repoUrl: "https://github.com/Shashank-VK/apertureID",
    year: "2026",
  },
  {
    slug: "truestate",
    name: "True State",
    tag: "Identity governance",
    problem:
      "Event-driven provisioning misses things: leavers keep accounts, unmanaged accounts appear, attributes drift. Someone has to audit the actual state.",
    summary:
      "An access-drift reconciliation engine that audits downstream account catalogs against the authoritative HR baseline and gates remediation behind safety controls.",
    features: [
      "Memory-bounded cursor streaming into ephemeral PostgreSQL staging tables",
      "Classifies Orphaned Leavers, Shadow IT, Deactivated Active Workers and Attribute Drift",
      "Dynamic anomaly circuit breaker (min floor / max ceiling) against mass deprovisioning",
      "Dual-custody approval, ReDoS-safe rule validation, Merkle-tree receipts",
    ],
    stack: ["TypeScript", "Node.js", "PostgreSQL 16", "Docker", "GitHub Actions"],
    repoUrl: "https://github.com/Shashank-VK/truestate",
    year: "2026",
  },
  {
    slug: "green-grid-ai",
    name: "EV GridSense",
    tag: "Applied AI · Location intelligence",
    problem:
      "Charging stations in Bangalore are placed by intuition, not by demand, flood risk or grid cost.",
    summary:
      "A planning tool that scores any 500 m × 500 m grid cell in Bangalore from 1 to 10 for EV charging viability, combining satellite imagery analysed by a local Gemma model with RTO registration, flood-zone and tariff data.",
    features: [
      "Satellite imagery analysis with a locally-run Gemma model",
      "Fuses RTO registration, BBMP flood-zone, Google Maps and BESCOM cost inputs",
      "Per-cell viability score on a 1–10 scale",
      "Next.js frontend with a FastAPI backend, runs fully locally",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "Gemma"],
    repoUrl: "https://github.com/Shashank-VK/green-grid-ai",
    year: "2026",
  },
  {
    slug: "ai-solar-panel",
    name: "Solar Defect Mapping",
    tag: "Machine learning · Computer vision",
    problem:
      "Cell-level defects in solar panels are hard to spot and quantify by eye in electroluminescence (EL) images.",
    summary:
      "A U-Net segmentation model that predicts a pixel-level defect mask on EL images, wrapped in a Streamlit dashboard that shows the mask, an overlay and an estimated efficiency loss.",
    features: [
      "U-Net training notebook built on segmentation-models, saves best weights",
      "Streamlit dashboard with adjustable defect-confidence threshold",
      "Computes defect area and estimated efficiency loss (%)",
      "Keras Sequence data generator and KaggleHub dataset downloader",
    ],
    stack: ["Python", "TensorFlow / Keras", "U-Net", "Streamlit", "Jupyter"],
    repoUrl: "https://github.com/Shashank-VK/Ai-solar-panel",
    year: "2026",
  },
  {
    slug: "brute-force",
    name: "Brute Force",
    tag: "Full-stack · Realtime",
    problem:
      "A university tech club had no single place for members, challenges, events and rankings.",
    summary:
      "The digital hub for the CMR University technical club, built for Web Weave '26: member management, a challenge engine, a realtime leaderboard and an admin grading console.",
    features: [
      "Supabase realtime leaderboard that updates when an admin approves a submission",
      "Role-guarded admin panel with split-pane grading and Recharts analytics",
      "Row-level security on every table, middleware-protected /admin and /dashboard",
      "Member dashboard with a 52-week activity heatmap and streaks",
    ],
    stack: ["Next.js 14", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "Framer Motion"],
    repoUrl: "https://github.com/Shashank-VK/brute-force",
    liveUrl: "https://brute-force-two.vercel.app",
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
    name: "SEO & SERP Inspector",
    blurb:
      "Technical SEO auditor and Google SERP simulator: fetches a page, checks meta, OpenGraph, headings and indexability, and returns a 0–100 health score.",
    stack: ["Next.js 16", "Cheerio", "CSS"],
    repoUrl: "https://github.com/Shashank-VK/seo-inspector-saas",
  },
  {
    name: "NAVIQON",
    blurb: "Scroll-driven brand experience built around a 96-frame cinematic image sequence.",
    stack: ["Next.js", "TypeScript"],
    repoUrl: "https://github.com/Shashank-VK/3d_commercial_ad",
  },
  {
    name: "Annapurneshwari Clinic",
    blurb: "Website for a clinic, deployed on Vercel.",
    stack: ["Next.js", "TypeScript", "HTML"],
    repoUrl: "https://github.com/Shashank-VK/annapurneshwari-clinic",
    liveUrl: "https://annapurneshwari-clinic.vercel.app",
  },
  {
    name: "NAVIQON Landing",
    blurb: "Single-page landing page for the NAVIQON brand.",
    stack: ["HTML", "CSS"],
    repoUrl: "https://github.com/Shashank-VK/naviqon-landing",
    liveUrl: "https://naviqon-landing.vercel.app",
  },
];
