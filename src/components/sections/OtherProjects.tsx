import {
  ArrowUpRight,
  Clapperboard,
  ExternalLink,
  HeartPulse,
  Rocket,
  Search,
} from "lucide-react";
import { others } from "@/data/projects";
import EmberField from "@/components/ui/ember-field";

const CARD_ICONS = [Search, Clapperboard, HeartPulse, Rocket] as const;
const GLOW_POSITIONS = [
  "-top-16 -right-16",
  "-top-16 -left-16",
  "-bottom-16 -right-16",
  "-bottom-16 -left-16",
] as const;

export default function OtherProjects() {
  return (
    <section
      id="other"
      className="section relative scroll-mt-20 overflow-hidden"
      aria-labelledby="other-heading"
    >
      <EmberField className="opacity-70" />

      <div className="wrap relative z-10">
        <div>
          <p className="eyebrow">EXPLORATIONS</p>
          <h2 id="other-heading" className="h-display mt-3 text-3xl sm:text-4xl md:text-5xl">
            Additional Codebases
          </h2>
          <p className="mt-3 max-w-2xl text-base text-muted">
            Utilities, prototypes, and production tooling.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:gap-6">
          {others.map((project, i) => {
            const Icon = CARD_ICONS[i % CARD_ICONS.length];
            const glowPos = GLOW_POSITIONS[i % GLOW_POSITIONS.length];
            return (
            <article
              key={project.repoUrl}
              className="frosted-card frosted-interactive group relative flex flex-col justify-between overflow-hidden p-6"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
              />
              {/* per-card ember texture — alternating corner glow + faint grid */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute ${glowPos} h-48 w-48 rounded-full bg-accent/15 blur-3xl transition-opacity duration-300 opacity-70 group-hover:opacity-100`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.05] [background-image:linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(70%_70%_at_50%_30%,black,transparent)]"
              />
              {/* ember top glow on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <div className="relative z-10">
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-black/40 text-accent">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="mono text-xs font-medium tracking-widest text-white/30 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                  <h3 className="mt-4 text-lg font-bold text-fg sm:text-xl">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 hover:text-accent focus-visible:outline-accent"
                      aria-label={`${project.name} — repository on GitHub`}
                    >
                      <span>{project.name}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                      />
                    </a>
                  </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {project.blurb}
                </p>

              <div className="mt-6 pt-4 border-t border-line/60">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span key={tech} className="chip bg-surface/40 text-[0.7rem] px-2.5 py-0.5">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mono inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                    >
                      <span>Live</span>
                      <ExternalLink className="size-3" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>
              </div>
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
