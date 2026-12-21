# Kishan Kikkeri — Portfolio (Phases 1–6 Complete)

Personal engineering portfolio built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, GSAP + ScrollTrigger, Lenis smooth scroll, and Three.js / React Three Fiber.

All Phases 1 through 6 are implemented and documented under `docs/`:
- [docs/PHASE_1_TO_6_CLOSURE.md](docs/PHASE_1_TO_6_CLOSURE.md) — Phase closure, verification results, and technical summary
- [docs/CONTENT_VERIFICATION.md](docs/CONTENT_VERIFICATION.md) — Repository discovery and provenance tracking
- [docs/ASSET_REQUIREMENTS.md](docs/ASSET_REQUIREMENTS.md) — Pending media, documents, and Phase 7 external links

## Stack

- Next.js 16.3.0 (App Router, SSG/Static)
- React 19.2.8 & TypeScript 5.9.3 (strict)
- Tailwind CSS 4.3.3
- GSAP 3.15.0 + `@gsap/react` 2.1.2 + ScrollTrigger
- Lenis 1.3.26
- Three.js 0.185.1 + `@react-three/fiber` 9.7.0 (lazy-loaded, WebGL/reduced-motion gated, visibility paused)

## Commands

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm run lint       # eslint .
npm run build      # production static/SSG build
npm run start      # serve production build
```

## Routes

- `/` — Homepage narrative (Arrival → Identity → Engineering → Selected Systems → Impact → Human Side → Connect)
- `/projects` — Filterable archive (15 projects, 7 detailed case studies)
- `/projects/[slug]` — Adaptive technical case study pages with responsive architecture diagrams
- `/experience` — Leadership, committee membership, research internship, and volunteering timeline
- `/achievements` — Recognitions, competitions, debate honors, technical validations, academics, and sports
- `/certifications` — Cloud training completions, internship credential, and volunteering credential
- `/skills` — Interactive evidence-oriented skills explorer linked directly to projects
- `/education` — B.Tech CSE at IIIT Vadodara — International Campus Diu (2024–2028)
- `/about` — Narrative background covering engineering, research, leadership, speaking, mentorship, and sports
- `/profile` — Zero-animation, 30–90 second recruiter fast-track profile
- `/contact` — Confirmed public destinations (additional profiles & form delivery reserved for Phase 7)

Internal test benches (unlinked, `noindex`): `/motion-lab`, `/scene-lab`.
