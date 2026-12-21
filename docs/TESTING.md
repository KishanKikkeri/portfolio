# Testing Guide

## Available Commands

```bash
npm run typecheck    # TypeScript strict check (tsc --noEmit)
npm run lint         # ESLint (eslint-config-next 16.5.3 + Core Web Vitals)
npm run test:unit    # Node built-in test runner (tests/unit/*.test.mjs)
npm run build        # Production Next.js Turbopack build
npm run test:e2e     # Playwright real browser suite (desktop & mobile Chrome)
npm run test:all     # Full local quality gate sequence
```

## Test Architecture

### 1. Unit & Content Integrity (`tests/unit/integrity.test.mjs`)
- Project slug uniqueness (15 entries) and internal cross-reference resolution across `projects.ts`, `achievements.ts`, `certifications.ts`, `skills.ts`, and `experience.ts`.
- Static leak scan ensuring zero exposed private credential IDs, zero `href="#"`, and zero `TODO(Kishan)` leftovers in UI code.
- Key content integrity guardrails (`ThoughtGraph` exact `98.83 / 100`, `Orchestrate` local eval disclaimer, `UHOS` architectural correction, `ENTITY` exclusion).
- Presence of required release configs and documentation.

### 2. Real Browser E2E, Accessibility & Visual Checks (`tests/e2e/portfolio.spec.ts`)
- Runs against the **production build** (`next start`) on both `chromium-desktop` (`1440×900`) and `chromium-mobile` (`390×844`).
- Uses locally installed Google Chrome (`channel: "chrome"`) locally, and Playwright's Chromium binary in GitHub Actions CI.
- Covers:
  - 15 primary routes returning HTTP 200 with zero unexpected console/page/hydration errors and zero horizontal overflow.
  - Project archive category filters and detailed-case-study toggle.
  - Interactive, keyboard-accessible architecture diagram layer toggling.
  - Skills Explorer revealing linked portfolio projects.
  - Mobile navigation menu opening and Escape-key dismissal.
  - Honest `503` behavior on `/api/contact` when email delivery is unconfigured.
  - `404` responses for unknown project slugs and unknown routes.
  - Presence of production security headers (`CSP`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`).
  - `axe-core` WCAG 2.2 AA scans on `/`, `/projects`, `/projects/vision`, `/skills`, `/profile`, `/contact`, and `/resume` under `prefers-reduced-motion: reduce`.
  - Representative screenshot captures written to `test-results/screenshots/`.

## Known Environment Limitations

- Firefox and WebKit browser binaries are not installed in the local Windows environment; CI targets Chromium cleanly.
- Automated `axe-core` scans catch many WCAG 2.2 AA defects but do not replace full manual screen-reader (NVDA/VoiceOver) audits.
- Windows `next start` subprocess pipes can linger after Playwright finishes; if needed locally, run against a separately started server or kill the lingering node server process.
