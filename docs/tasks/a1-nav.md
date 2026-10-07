You are the `agy` worker (session A1). Read docs/worker-brief.md and src/app/globals.css first.

Create exactly TWO files and nothing else:
1. src/components/sections/ThemeToggle.tsx — client component, default export. Button (aria-label "Toggle theme", sun/moon from lucide-react) toggling `document.documentElement.dataset.theme` between "dark" and "light", persisting to localStorage key "theme". Read the initial state from the dataset after mount (avoid hydration mismatch). Round hairline border, accent on hover.
2. src/components/sections/Nav.tsx — client component, default export `Nav`. Fixed top bar, glass background `var(--glass)` + backdrop-blur, hairline bottom border. Left: mono mark "SK" with a small accent dot. Links (anchors): About #about, Projects #projects, Skills #skills, GitHub #github, Contact #contact. Right: ThemeToggle. Active-section underline via IntersectionObserver with a framer-motion `layoutId` underline (respect useReducedMotion). Mobile (<768px): hamburger toggling a full-width dropdown panel; close on link click; accessible (aria-expanded, Esc to close).

Verify: `npx tsc --noEmit` and `npx eslint` on your two files. No git, no installs. Print the files written.
