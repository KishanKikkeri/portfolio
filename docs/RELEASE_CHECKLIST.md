# Production Release Checklist

## Pre-Launch Engineering Checks (Completed Locally)

- [x] Git repository initialized with Phase 1–6 checkpoint commit (`30712e9`)
- [x] Critical `next` security advisory patched (`16.3.0` → `16.5.3`)
- [x] Production security headers configured (`CSP`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`)
- [x] `poweredByHeader: false` configured
- [x] `.env.example` created; zero secrets committed
- [x] Centralized external link registry (`data/links.ts`)
- [x] Honest contact API (`503` when unconfigured; validation, CR/LF stripping, honeypot, rate limiting)
- [x] Dedicated print-friendly `/resume` route (PDF button hidden until real PDF exists)
- [x] SEO metadata, `sitemap.xml`, `robots.txt`, `icon.svg`, `opengraph-image.tsx`, and JSON-LD structured data
- [x] `npm run typecheck`, `npm run lint`, `npm run test:unit`, and `npm run build` passing
- [x] Real Chrome Playwright E2E + `axe-core` WCAG 2.2 AA verification executed (mobile scrollable table finding fixed)
- [x] GitHub Actions CI workflow (`.github/workflows/ci.yml`) configured

## Owner Action Checklist (Before / At Public Launch)

| Item | Priority | Required / Optional | Destination | Blocks Launch? |
|---|---|---|---|---|
| Set `NEXT_PUBLIC_SITE_URL` to real domain | **P1** | Required for production SEO | Vercel Env Vars | Yes (for canonical/indexing) |
| Confirm direct email (`NEXT_PUBLIC_CONTACT_EMAIL`) and/or LinkedIn (`NEXT_PUBLIC_LINKEDIN_URL`) | **P1** | Strongly recommended | Vercel Env Vars | Recommended before recruiter sharing |
| Configure Resend keys (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`) if online contact form is desired | P2 | Optional | Vercel Env Vars | No (form fails honestly when disabled) |
| Add approved résumé PDF | P2 | Optional | `public/documents/kishan-resume.pdf` | No (print-friendly `/resume` active) |
| Capture real project screenshots (synthetic data for SHERLOCK) | P2 | Optional | `public/images/projects/` | No (architecture diagrams active) |
| Add professional portrait & certificate scans | P2 | Optional | `public/images/profile/`, `public/images/certifications/` | No |
| Confirm canonical name (`Kishan Kikkeri` vs `Kishan N Prasad`), Avanti Fellows year, and BidSnap template attribution | P2 | Optional | `data/` + `docs/CONTENT_VERIFICATION.md` | No |
| Enable Plausible analytics (`NEXT_PUBLIC_ANALYTICS_PROVIDER=plausible`) | P2 | Optional | Vercel Env Vars | No |
