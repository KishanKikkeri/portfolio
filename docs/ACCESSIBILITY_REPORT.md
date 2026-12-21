# Accessibility Report (WCAG 2.2 AA)

## Automated Checks Performed

Tool: **`@axe-core/playwright`** inside headless Google Chrome (`channel: "chrome"`) against the production Next.js 16.5.3 build under `prefers-reduced-motion: reduce`.

Tags tested: `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`.

| Route | Desktop (`1440×900`) | Mobile (`390×844`) | Critical / Serious Issues |
|---|---|---|---|
| `/` | PASS | PASS | 0 |
| `/projects` | PASS | PASS | 0 |
| `/projects/vision` | PASS | **PASS (after fix)** | 0 |
| `/skills` | PASS | PASS | 0 |
| `/profile` | PASS | PASS | 0 |
| `/contact` | PASS | PASS | 0 |
| `/resume` | PASS | PASS | 0 |

## Issue Discovered & Resolved

- **`/projects/vision` (Mobile `390×844`)**: The horizontally scrollable `Implementation Status Breakdown` table wrapper (`overflow-x-auto` with `min-w-[540px]`) was flagged by axe-core (`scrollable-region-focusable`, serious) because keyboard users could not focus and scroll the container horizontally on narrow viewports.
  - **Fix applied** (`app/projects/[slug]/page.tsx`): Added `tabIndex={0}`, `role="region"`, `aria-labelledby="status-breakdown-heading"`, and visible focus outline styling.
  - **Re-verification**: Re-ran axe-core on `390×844` mobile Chrome → **`MOBILE_VISION_AXE_SERIOUS: 0`**.

## Structural Accessibility Controls Verified

- Skip navigation link (`SkipLink.tsx`) targeting `#main-content`.
- Global `:focus-visible` outlines never suppressed.
- Semantic landmarks (`<header>`, `<nav aria-label="Primary">`, `<main>`, `<footer>`).
- Active route state via `aria-current="page"`.
- Mobile navigation drawer (`aria-expanded`, `aria-controls`, Escape dismissal).
- Non-blocking loading overlay (`pointer-events-none`, `aria-hidden="true"`, Escape skip, CSS fallback fade).
- Reduced-motion compliance across GSAP, Lenis, CustomCursor, and Three.js (`HeroScene` switches to static SVG).
- Interactive architecture diagram layers implemented as native `<button aria-pressed>` elements.
- Skills Explorer chips implemented as native `<button aria-pressed>` elements.
- Decorative flagship SVGs marked `aria-hidden="true"`.
- Media gallery enlargement dialog (`role="dialog"`, `aria-modal="true"`, Escape/Arrow keys).

## Remaining Limitations

- Automated `axe-core` checks do not establish full WCAG 2.2 AA conformance.
- Manual screen-reader walkthroughs (NVDA/JAWS/VoiceOver) and physical touch-device audits remain recommended post-deployment.
