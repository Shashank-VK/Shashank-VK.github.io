# Worker brief (manager → opencode / agy)

Project: single-page portfolio for Shashankareddy Karamudi. Next.js 16 App Router, TypeScript, Tailwind v4, framer-motion, lucide-react. Project root: this folder.

## Read first
- `src/app/globals.css` — tokens + utilities. Use Tailwind colour utilities `bg-bg bg-surface bg-surface-2 text-fg text-muted border-line text-accent bg-accent text-accent-ink`, and classes `.wrap .section .eyebrow .h-display .mono .chip .btn .btn-primary .rule`. Fonts: `font-display`, `font-sans`, `font-mono`.
- `src/data/projects.ts`, `src/data/skills.ts` — the ONLY content source. **Never invent or edit facts.** Import, don't copy text.
- `docs/design-note.md` (architecture), `docs/pitch.md` (non-goals).

## Rules (non-negotiable)
1. Do NOT touch files you do not own. Do NOT run `git` commands. Do NOT run `npm install` (ask manager if a dep is missing).
2. Every project card is fully clickable and opens its `repoUrl` in a new tab (`target="_blank" rel="noopener noreferrer"`). Cards must be a real `<a>` (or contain a stretched link) – keyboard accessible, visible focus.
3. `liveUrl`, when present, is a separate secondary link and must NOT nest an `<a>` inside an `<a>` (use a stretched-link pattern with `after:absolute after:inset-0`).
4. Respect `prefers-reduced-motion` (framer-motion `useReducedMotion`). Sections reveal with a subtle fade/translate on scroll (`whileInView`, `once: true`).
5. Add `"use client"` only where needed. Unique `id`s on sections: `about projects skills other github contact`.
6. No placeholder images, no lorem ipsum, no emoji, no fake stats, no buzzwords ("passionate", "innovative", "results-driven").
7. Responsive 390 / 768 / 1440. No horizontal overflow.
8. TypeScript strict; run `npx tsc --noEmit` and `npx eslint <your files>` before reporting done. Report which files you wrote.

## Ownership
### agy
- `src/components/sections/Nav.tsx` — sticky top bar, blurred glass (`--glass`), logo "SK" mono mark, anchor links (About, Projects, Skills, GitHub, Contact), `ThemeToggle`. Mobile: compact menu.
- `src/components/sections/ThemeToggle.tsx` — toggles `document.documentElement.dataset.theme` between `dark`/`light`, persists to `localStorage('theme')`.
- `src/components/sections/Hero.tsx` — wraps `GlyphPortal` from `@/components/ui/glyph-portal` with `word="SHASHANK"`, `background={<ShaderBackground className="h-full w-full" />}` from `@/components/ui/waves-shader`, `fontWeight 800`, `fontFamily` = the CSS `--font-display` family (read computed style on mount, fall back to Arial Black), CSS vars `--gp-paper: var(--bg)`, `--gp-ink`, `--gp-field`, `--gp-foreground: var(--fg)`. `front` = small overlay: eyebrow "Software engineer · Bengaluru", one-line headline "Building identity infrastructure and applied-AI products.", CTAs `View projects` (`#projects`, .btn-primary) and `GitHub` (GITHUB_URL). `children` = `<About />` (imported from `./About`, owned by opencode — create nothing yourself for it; if it doesn't exist yet use a temporary stub that you delete). Mount portal after `document.fonts.ready`. Provide a sensible reduced-motion/no-JS path (component has one built in).
### opencode
- `src/components/sections/About.tsx` — default export, no props. 3–4 plain sentences. Facts allowed: based in Bengaluru; builds identity/provisioning backends (ApertureID, True State) and applied-AI tools (EV GridSense, solar defect segmentation); full-stack work incl. a realtime club platform; uses TypeScript, Python, PostgreSQL. No claims about jobs, degrees, or years of experience. Includes a small mono row: "Bengaluru · IST".
- `src/components/sections/Projects.tsx` — `id="projects"`; heading "Selected work"; render `featured` as large editorial case-study rows (not a 3-col generic grid): index number `01`, name, tag, problem (label "Problem"), summary, features list, stack chips, `View code` link + live link when `liveUrl`. Hover: accent line slides, arrow nudges. Whole card links to repo.
- `src/components/sections/OtherProjects.tsx` — `id="other"`; compact bordered list of `others` (name, blurb, stack, arrow), each row links to repo; live link secondary.
- `src/components/sections/Skills.tsx` — `id="skills"`; render `skillGroups` as a refined grid of labeled groups with chips. Headline "Stack, as used in the repos above".
- `src/components/sections/GitHubActivity.tsx` — `id="github"`; async server component: `fetch("https://api.github.com/users/Shashank-VK/repos?per_page=100", { next: { revalidate: 3600 } })`, wrapped in try/catch; filter out forks and the profile repo `Shashank-VK`; show public repo count (originals), last push date of newest repo, and a language bar computed from each repo's `language` field (count of repos per language). On failure render the section without numbers (no invented fallback). Include a prominent link to GITHUB_URL.
- `src/components/sections/Contact.tsx` — `id="contact"`; large heading "Let's talk." (no email exists; use GitHub profile link and "Open an issue or message via GitHub"). Footer line with © current year, name.
