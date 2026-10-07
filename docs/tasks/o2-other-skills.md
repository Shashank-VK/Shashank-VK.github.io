You are an `opencode` worker (session O2). Before anything, read these files in the project root: docs/worker-brief.md (rules + contract), src/data/projects.ts, src/data/skills.ts, src/app/globals.css.

Create exactly TWO files and nothing else:
1. src/components/sections/OtherProjects.tsx — default export `OtherProjects`, section id="other", heading "Also built". Compact bordered list of `others` from "@/data/projects": name, blurb, stack chips, arrow icon (lucide-react `ArrowUpRight`). Each row is a real link to repoUrl (stretched-link pattern); live link, when present, is a secondary link with `relative z-10`. Subtle hover (row shifts, accent arrow). whileInView reveal, respect useReducedMotion.
2. src/components/sections/Skills.tsx — default export `Skills`, section id="skills", headline "Stack, as used in the repos above". Render `skillGroups` from "@/data/skills" as a refined grid of labelled groups (mono eyebrow label, hairline rule, chips). No percentage bars, no icons that imply claims, no invented items.

Use .section/.wrap/.eyebrow/.h-display/.chip from globals.css and the Tailwind colour tokens. Verify: `npx tsc --noEmit` (ignore errors only from files owned by others that do not exist yet) and `npx eslint` on your two files. No git, no installs. Print the files written.
