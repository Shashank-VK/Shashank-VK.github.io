import { ArrowUpRight, MapPin } from "lucide-react";
import EmberField from "@/components/ui/ember-field";

const stats = [
  { value: "06", label: "Featured projects" },
  { value: "8.9/10", label: "CGPA" },
  { value: "May 2027", label: "B.Tech CSE graduation" },
  { value: "Bengaluru", label: "Based In" },
] as const;

const chips = ["AI Agents", "LangGraph", "LLM Evaluation", "Backend"] as const;

/**
 * About — two frosted cards.
 * Card 1: positioning + meta + stat strip.
 * Card 2: currently-building spotlight linking to projects.
 */
export default function About() {
  return (
    <section id="about" className="relative scroll-mt-20 overflow-hidden py-8 sm:py-10">
      <EmberField className="opacity-80" />
      <div className="wrap relative z-10">
      {/* ── Card 1: positioning ── */}
      <div className="frosted-card relative overflow-hidden p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-0 h-44 w-72 rounded-full bg-accent/15 blur-3xl"
        />
        <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <p className="eyebrow">About</p>
            <p className="mt-3 max-w-2xl text-[0.95rem] leading-relaxed text-fg">
              Final-year B.Tech CSE student at CMR University, Bengaluru
              (graduating May 2027, CGPA 8.9/10), available now for AI,
              backend and forward-deployed engineering roles. Experience:
              Development Intern at JB Arrow Star, Jun-Jul 2025 (Java, SCIM 2.0,
              OAuth 2.0, REST) and Interface Specialist at Infyntrek Systems,
              Sep-Dec 2025 remote (Figma
              neo-banking screens). Certifications: NPTEL Advanced Data
              Structures and Algorithms, NPTEL ML Intro, Growth School GenAI.
            </p>
          </div>
          <div className="mono shrink-0 text-left sm:text-right">
            <p className="inline-flex items-center gap-1.5 text-[0.7rem] tracking-wider text-muted uppercase sm:justify-end">
              <MapPin className="size-3.5 text-accent" aria-hidden="true" />
              Bengaluru · IST
            </p>
            <p className="mt-2 inline-flex items-center gap-2 text-[0.7rem] tracking-wider text-muted uppercase sm:justify-end">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-emerald-400"
              />
              Available now
            </p>
          </div>
        </div>
        <dl className="relative z-10 mt-6 grid grid-cols-2 gap-6 border-t border-line/60 pt-6 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <dd className="h-display order-1 text-2xl font-bold text-accent">
                {stat.value}
              </dd>
              <dt className="mono order-2 mt-1 text-xs text-muted uppercase">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>

      {/* ── Card 2: currently building ── */}
      <div className="frosted-card relative mt-5 overflow-hidden p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/hero-portrait.jpg"
              alt=""
              aria-hidden="true"
              className="h-14 w-14 rounded-xl border border-white/15 object-cover brightness-90"
            />
            <div>
              <p className="eyebrow">Latest flagship</p>
              <h3 className="mt-1.5 text-xl font-bold text-fg">Talent Market Scout</h3>
              <p className="mt-0.5 text-sm text-muted">
                LangGraph agent: clarifies the ask, calls tools, Python computes the numbers
              </p>
            </div>
          </div>
          <ul className="flex flex-wrap gap-2" aria-label="Focus areas">
            {chips.map((chip) => (
              <li key={chip} className="chip uppercase">
                {chip}
              </li>
            ))}
          </ul>
          <a
            href="#projects"
            className="mono inline-flex shrink-0 items-center gap-1.5 rounded-full border border-accent/60 px-5 py-3 text-xs tracking-wider text-accent uppercase transition hover:bg-accent hover:text-accent-ink"
          >
            View projects
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
      </div>
    </section>
  );
}
