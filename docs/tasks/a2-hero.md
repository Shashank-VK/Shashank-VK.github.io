You are the `agy` worker (session A2). Read docs/worker-brief.md and src/app/globals.css, then src/components/ui/glyph-portal.tsx (props and the data-gp-* hooks) and src/components/ui/waves-shader.tsx. Also read the demo section at the bottom of "usable componets/1.md" for how `front` content is positioned with --gp-word-top / --gp-word-bottom and how [data-gp-enter] is styled.

Create exactly ONE file and nothing else: src/components/sections/Hero.tsx (client component, default export `Hero`).

Design intent: a huge word SHASHANK in the display font; the ember WebGL waves show only through the letter shapes on the ink page (this is what GlyphPortal does with `background`). Scrolling enters the portal into the About content.
- `<GlyphPortal word="SHASHANK" fontWeight={800} fontFamily={…} background={<ShaderBackground className="h-full w-full" />} front={…} enterLabel="Step inside" scrollLength={2.2}>` with `<About />` as children, imported from "./About" (owned by another worker; it will exist — do NOT create it).
- fontFamily: read the computed value of the CSS var `--font-display` on mount (document.fonts.ready first), fall back to '"Arial Black", Arial, sans-serif'. Mount the portal only after that is resolved (render a plain-text H1 "Shashankareddy Karamudi" as the pre-mount/SSR content so there is a real <h1> for SEO and a no-JS path).
- Style vars on the portal: `--gp-paper: var(--bg)`, `--gp-foreground: var(--fg)`, `--gp-ink`/`--gp-field` as the component expects (inspect it), so both themes work.
- `front` overlay: mono eyebrow "Software engineer · Bengaluru"; headline "Building identity infrastructure and applied-AI products." (font-display, balanced wrap); two CTAs: "View projects" → #projects (.btn .btn-primary) and "GitHub" → GITHUB_URL from "@/data/projects" (.btn, target _blank rel noopener noreferrer); small mono hint "Scroll to enter". Restyle the built-in [data-gp-enter] with a scoped <style> using our tokens (accent text, hairline border, mono).
- The content panel after the portal must be var(--bg) / var(--fg).
- Reduced motion: rely on the component's built-in fallback.

Verify: `npx tsc --noEmit` (ignore errors only from the missing ./About) and `npx eslint src/components/sections/Hero.tsx`. No git, no installs. Print the file written.
