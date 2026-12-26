import { EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_URL } from "@/data/projects";
import { ArrowUpRight, MapPin } from "lucide-react";
import EmberField from "@/components/ui/ember-field";

function GitHubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export default function Contact() {
  const year = 2026;

  return (
    <section id="contact" className="section relative scroll-mt-20 overflow-hidden">
      <EmberField className="opacity-80" />
      <div className="wrap relative z-10">
        <div className="frosted-card relative overflow-hidden p-8 sm:p-12 md:p-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
          />
          {/* Ambient ember glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-accent/15 blur-3xl"
          />

          <div className="relative z-10 max-w-3xl">
            <p className="eyebrow">GET IN TOUCH</p>
            <h2 className="h-display mt-3 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold">
              Let&rsquo;s build something substantial.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
              Available now for AI, backend and forward-deployed engineering internships and roles, on-site in Bengaluru or remote in India. Based in Bengaluru, graduating May 2027.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <GitHubIcon className="size-4" aria-hidden="true" />
                <span>Connect on GitHub</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="btn">
                <span>LinkedIn</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <a href={`mailto:${EMAIL}`} className="btn">
                <span>{EMAIL}</span>
              </a>
              <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="btn">
                <span>Resume (PDF)</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="relative z-10 mt-16 border-t border-line/60 pt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-muted">
              <MapPin className="size-3.5 text-accent" />
              <span className="mono">Bengaluru, India · Available now</span>
            </div>
            <p className="mono text-xs tracking-wider text-muted uppercase">
              © {year} Shashankareddy Karamudi
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
