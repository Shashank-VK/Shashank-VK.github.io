# Design Note — Portfolio site (Gate 3, FCAR target)

Sources used throughout: [S1] GitHub REST API snapshot of `Shashank-VK` taken 2026-10-07 (13 public repos). [S2] Repo READMEs fetched the same day (saved in `docs/sources/`). [S3] Component usage notes in `usable componets/1.md` (Glyph Portal) and `2,md` (Waves shader). [S4] `create-next-app --help` output, Next.js 16.4.0 installed 2026-10-07.

## Problem and success metric
Problem: the GitHub profile has an empty `bio` and 9 of 13 repos have `description: null` [S1], so a recruiter cannot see the strongest work quickly.
Success metrics (all measured on the production build, `npm run build && npm start`):
- `npm run build` and `npm run lint` exit with code 0.
- Lighthouse desktop: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95.
- 100% of project links resolve with HTTP 200 and match a repo name returned by [S1] (link-check script).
- No horizontal scroll at 390, 768 and 1440 px viewport widths.

## Non-Goals
- No blog, CMS, or login.
- No contact form backend; GitHub link only, because no email address was supplied by the owner.
- No education, experience, certificate or metrics sections; no verified source data exists [S1: profile has no bio/company].
- Forked repositories (`awesome-nextjs`, `awesome-landing-pages`) are not presented as the owner's work [S1: `fork: true`].
- No Three.js or Spline scenes; only the two supplied components are used for heavy visuals.

## Architecture
Next.js 16 App Router, one route (`/`), statically rendered. Only the GitHub activity section fetches data (`fetch(..., { next: { revalidate: 3600 } })`) and renders without numbers if the request fails; it never substitutes invented values. Content is held in typed files `src/data/projects.ts` and `src/data/skills.ts`, every field traceable to [S2].

## Alternatives considered
| Option | Verdict | Reason |
|---|---|---|
| Plain HTML/CSS/JS | **Rejected** | Both supplied components are React TSX using hooks (`useLayoutEffect`, `useRef`, `useId`) [S3]; a manual port risks breaking the scroll maths. |
| Vite + React SPA | **Rejected** | No built-in metadata/OpenGraph API; SEO score ≥ 95 would need extra tooling. |
| Astro | **Rejected** | Components are React; Astro adds an islands layer without benefit on one page. |
| Next.js + Tailwind + `components/ui/` | **Chosen** | The component instructions in [S3] state "shadcn project structure, Tailwind CSS, TypeScript" and `/components/ui`; [S4] scaffolds exactly this. |

## Failure modes
| Failure | Impact | Mitigation |
|---|---|---|
| WebGL unavailable | Blank hero letters | Glyph Portal ships a no-JS/static fallback [S3]; page background stays `var(--bg)`; canvas is decorative |
| `prefers-reduced-motion` | Motion discomfort | Portal has a built-in reduced-motion branch [S3]; global CSS shortens transitions |
| GitHub API rate limit / offline at render | Stats missing | Section renders heading and link only; no fake numbers |
| Display font not loaded when portal measures glyphs | Misaligned clip | Portal is mounted only after `document.fonts.ready`; H1 text rendered before that (Glyph Portal measures glyphs on a canvas [S3]) |
| Repo renamed or deleted | Dead link | Link-check script (success metric 3) |
| Low contrast over animated background | Accessibility failure | Body text sits on solid `var(--bg)`; Lighthouse accessibility ≥ 95 gate |

## Security / privacy
No secrets and no analytics. The `brute-force` README publishes an admin email and password [S2]; they are deliberately not reproduced on the site.
