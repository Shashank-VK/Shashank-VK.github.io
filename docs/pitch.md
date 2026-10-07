# Pitch — Portfolio (Gate 2: Appetite Locked)

## Problem
The GitHub profile has no bio and most repos have no description, so a recruiter cannot see the strongest work quickly (source: GitHub API snapshot 2026-10-07: `bio` empty; 9 of 13 repos have `description: null`).

## Appetite
One focused build session (single day). Single page, static content, no backend, no CMS.

## Solution outline
Next.js static single page: Hero (Waves shader) → Glyph Portal transition → About → Featured Projects (5) → Skills → Other Projects → GitHub activity → Contact. Content lives in one typed data file, `src/data/projects.ts`.

## Success metrics (measurable)
- `npm run build` and `npm run lint` exit 0.
- Lighthouse (desktop, production build): Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95.
- 100% of project links resolve with HTTP 200 and map to a repo returned by the GitHub API (script check).
- Layout has no horizontal scroll at 390, 768 and 1440 px widths.

## Non-Goals
- No blog, CMS, or login.
- No contact form backend (a `mailto`/GitHub link only; no email address was supplied).
- No education, experience, certificate, or metric sections — none has verified source data.
- Does not display forked repositories as the owner's work.
- No Three.js / Spline scenes; the two supplied components are the only heavy visuals.

## Rabbit holes / risks
- WebGL unsupported or reduced-motion → static gradient fallback.
- Glyph Portal uses canvas text measurement → needs the display font loaded before mount.
