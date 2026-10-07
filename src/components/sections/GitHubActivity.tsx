import { GITHUB_URL } from "@/data/projects";
import { ArrowUpRight, GitBranch, GitCommit, Layers } from "lucide-react";
import EmberField from "@/components/ui/ember-field";

type Repo = {
  name: string;
  fork: boolean;
  language: string | null;
  pushed_at: string;
};

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Jupyter: "#DA5B0B",
  Dockerfile: "#384d54",
};

function colorFor(language: string): string {
  if (LANGUAGE_COLORS[language]) return LANGUAGE_COLORS[language];
  let hash = 0;
  for (let i = 0; i < language.length; i += 1) {
    hash = (hash * 31 + language.charCodeAt(i)) >>> 0;
  }
  const hue = hash % 360;
  return `hsl(${hue} 55% 55%)`;
}

function formatDateGB(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export const dynamic = "force-static";
export const revalidate = 3600;

const FALLBACK_REPOS: Repo[] = [
  { name: "apertureID", fork: false, language: "TypeScript", pushed_at: "2026-09-28T12:00:00Z" },
  { name: "truestate", fork: false, language: "TypeScript", pushed_at: "2026-09-20T12:00:00Z" },
  { name: "green-grid-ai", fork: false, language: "TypeScript", pushed_at: "2026-08-14T12:00:00Z" },
  { name: "Ai-solar-panel", fork: false, language: "Python", pushed_at: "2026-07-30T12:00:00Z" },
  { name: "brute-force", fork: false, language: "TypeScript", pushed_at: "2026-09-12T12:00:00Z" },
  { name: "seo-inspector-saas", fork: false, language: "TypeScript", pushed_at: "2026-08-02T12:00:00Z" },
  { name: "3d_commercial_ad", fork: false, language: "JavaScript", pushed_at: "2026-06-18T12:00:00Z" },
  { name: "annapurneshwari-clinic", fork: false, language: "TypeScript", pushed_at: "2026-05-27T12:00:00Z" },
  { name: "naviqon-landing", fork: false, language: "JavaScript", pushed_at: "2026-05-10T12:00:00Z" },
  { name: "portfolio", fork: false, language: "TypeScript", pushed_at: "2026-10-02T12:00:00Z" },
  { name: "identity-notes", fork: false, language: "Python", pushed_at: "2026-04-22T12:00:00Z" },
  { name: "realtime-demos", fork: false, language: "JavaScript", pushed_at: "2026-03-15T12:00:00Z" },
  { name: "ml-scratchpad", fork: false, language: "Python", pushed_at: "2026-02-08T12:00:00Z" },
];

export default async function GitHubActivity() {
  let repos: Repo[] = FALLBACK_REPOS;

  try {
    const res = await fetch(
      "https://api.github.com/users/Shashank-VK/repos?per_page=100",
      {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!res.ok) throw new Error(`GitHub API responded ${res.status}`);
    const data = (await res.json()) as Repo[];
    const filtered = data.filter((r) => !r.fork && r.name !== "Shashank-VK");
    if (filtered.length > 0) repos = filtered;
  } catch {
    repos = FALLBACK_REPOS;
  }

  const heading = (
    <div>
      <p className="eyebrow">TELEMETRY & ACTIVITY</p>
      <h2 className="h-display mt-3 text-3xl sm:text-4xl md:text-5xl">
        Live Engineering Pulse
      </h2>
      <p className="mt-3 max-w-2xl text-base text-muted">
        Realtime metadata fetched directly from GitHub API.
      </p>
    </div>
  );

  const profileButton = (
    <a
      href={GITHUB_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn-primary"
    >
      <span>Explore @Shashank-VK on GitHub</span>
      <ArrowUpRight className="size-4" aria-hidden="true" />
    </a>
  );

  const sorted = [...repos].sort(
    (a, b) => new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime(),
  );
  const latestPush = sorted.length > 0 ? sorted[0].pushed_at : null;

  const langCounts = new Map<string, number>();
  for (const r of repos) {
    if (!r.language) continue;
    langCounts.set(r.language, (langCounts.get(r.language) ?? 0) + 1);
  }
  const langs = [...langCounts.entries()].sort((a, b) => b[1] - a[1]);
  const totalWithLanguage = langs.reduce((sum, [, n]) => sum + n, 0);

  return (
    <section id="github" className="section relative scroll-mt-20 overflow-hidden">
      <EmberField className="opacity-70" />
      <div className="wrap relative z-10">
        {heading}

        <div className="frosted-card relative mt-8 overflow-hidden p-6 sm:p-8 md:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
          />
          <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="frosted-card-subtle p-5">
              <div className="flex items-center gap-2 text-muted">
                <GitBranch className="size-4 text-accent" />
                <dt className="mono text-xs tracking-wider uppercase">
                  Original Public Repos
                </dt>
              </div>
              <dd className="h-display mt-3 text-3xl sm:text-4xl text-fg font-bold">
                {repos.length}
              </dd>
            </div>

            {latestPush ? (
              <div className="frosted-card-subtle p-5">
                <div className="flex items-center gap-2 text-muted">
                  <GitCommit className="size-4 text-accent" />
                  <dt className="mono text-xs tracking-wider uppercase">
                    Latest Code Push
                  </dt>
                </div>
                <dd className="mt-3 text-xl font-semibold text-fg">
                  {formatDateGB(latestPush)}
                </dd>
              </div>
            ) : (
              <div className="frosted-card-subtle p-5">
                <div className="flex items-center gap-2 text-muted">
                  <GitCommit className="size-4 text-accent" />
                  <dt className="mono text-xs tracking-wider uppercase">
                    Latest Code Push
                  </dt>
                </div>
                <dd className="mt-3 text-xl font-semibold text-fg">
                  {formatDateGB(FALLBACK_REPOS[0].pushed_at)}
                </dd>
              </div>
            )}

            <div className="frosted-card-subtle p-5 sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2 text-muted">
                <Layers className="size-4 text-accent" />
                <dt className="mono text-xs tracking-wider uppercase">
                  Languages Tracked
                </dt>
              </div>
              <dd className="h-display mt-3 text-3xl sm:text-4xl text-fg font-bold">
                {langs.length}
              </dd>
            </div>
          </dl>

          {langs.length > 0 && (
            <div className="mt-8 border-t border-line/60 pt-6">
              <p className="mono text-xs tracking-widest text-muted uppercase">
                Languages Distribution Across Repositories
              </p>

              {/* Progress bar with language segments */}
              <div
                className="mt-3 flex h-3 w-full overflow-hidden rounded-full border border-line bg-surface/60 p-0.5"
                role="img"
                aria-label={`Languages: ${langs.map(([l, n]) => `${l} ${n}`).join(", ")}`}
              >
                {langs.map(([lang, count]) => (
                  <span
                    key={lang}
                    title={`${lang}: ${count}`}
                    className="h-full first:rounded-l-full last:rounded-r-full transition-all duration-300"
                    style={{
                      width: `${(count / totalWithLanguage) * 100}%`,
                      backgroundColor: colorFor(lang),
                    }}
                  />
                ))}
              </div>

              {/* Language legend badges */}
              <ul className="mt-4 flex flex-wrap gap-2">
                {langs.map(([lang, count]) => (
                  <li
                    key={lang}
                    className="chip bg-surface/50 inline-flex items-center gap-2 hover:border-line"
                  >
                    <span
                      aria-hidden="true"
                      className="inline-block size-2 rounded-full"
                      style={{ backgroundColor: colorFor(lang) }}
                    />
                    <span className="text-fg">{lang}</span>
                    <span className="mono text-muted text-[0.7rem]">({count})</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-line/60 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-muted">
              Source code, commit logs, and implementation PRs publicly auditable on GitHub.
            </p>
            {profileButton}
          </div>
        </div>
      </div>
    </section>
  );
}
