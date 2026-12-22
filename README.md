# KISHAN N PRASAD — Engineering Portfolio

Production-ready portfolio website for **KISHAN N PRASAD** — AI & Software Engineering, Intelligent Systems, and Multi-Agent Architectures.

Built with Next.js 16.5.3 (App Router, Turbopack), React 19, TypeScript 5.9 (strict), Tailwind CSS v4, GSAP 3 + ScrollTrigger, Lenis smooth scroll, and Three.js / React Three Fiber.

## Documentation

- [docs/PHASE_7_TO_10_CLOSURE.md](docs/PHASE_7_TO_10_CLOSURE.md) — Complete Phases 7–10 implementation & verification report
- [docs/PHASE_1_TO_6_CLOSURE.md](docs/PHASE_1_TO_6_CLOSURE.md) — Approved Phases 1–6 baseline report
- [docs/CONTENT_VERIFICATION.md](docs/CONTENT_VERIFICATION.md) — Repository provenance & verification status
- [docs/ASSET_REQUIREMENTS.md](docs/ASSET_REQUIREMENTS.md) — Pending optional media and documents
- [docs/TESTING.md](docs/TESTING.md) — Unit, E2E, accessibility, and browser test guide
- [docs/ACCESSIBILITY_REPORT.md](docs/ACCESSIBILITY_REPORT.md) — WCAG 2.2 AA audit findings & fixes
- [docs/PERFORMANCE_REPORT.md](docs/PERFORMANCE_REPORT.md) — Bundle, 3D tier, and runtime optimization notes
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) — Vercel deployment, env vars, and rollback guide
- [docs/RELEASE_CHECKLIST.md](docs/RELEASE_CHECKLIST.md) — Pre-launch & owner action checklist

## Quick Start

```bash
npm install
cp .env.example .env.local   # optional; runs cleanly without external secrets
npm run dev                  # http://localhost:3000
```

## Scripts

```bash
npm run typecheck    # tsc --noEmit
npm run lint         # eslint .
npm run test:unit    # Node built-in integrity & content tests
npm run build        # Production build (35 static/SSG/dynamic routes)
npm run start        # Serve production build
npm run test:e2e     # Playwright desktop + mobile Chrome E2E & axe-core audits
npm run test:all     # Full local quality gate pipeline
```

## Routes

- `/` — Homepage narrative (Arrival → Identity → Engineering → Selected Systems → Impact → Human Side → Connect)
- `/projects` — Filterable project archive (15 entries, 7 full case studies)
- `/projects/[slug]` — Adaptive case studies with interactive architecture diagrams, conceptual flagship motifs, and repository metadata
- `/experience` — Leadership, committee membership, research internship, and volunteering timeline
- `/achievements` — Recognitions, competitions, debate honors, technical validations, academics, and sports
- `/certifications` — Cloud training completions, internship credential, and volunteering credential
- `/skills` — Interactive evidence-oriented skills explorer linked to projects
- `/education` — B.Tech CSE at IIIT Vadodara — International Campus Diu (2024–2028)
- `/about` — Narrative background
- `/profile` — Zero-animation, 30–90 second recruiter fast-track overview
- `/resume` — Print-friendly HTML résumé (auto-enables PDF download when `public/documents/kishan-resume.pdf` is added)
- `/contact` — Confirmed external links + server-validated contact form (honestly disabled until email credentials are set)
- `/api/contact` — Hardened POST endpoint (validation, header-injection guard, honeypot, rate limiting, Resend adapter)
- `/icon.svg`, `/opengraph-image`, `/sitemap.xml`, `/robots.txt`

Internal test benches (`noindex, nofollow`, unlinked): `/motion-lab`, `/scene-lab`.
