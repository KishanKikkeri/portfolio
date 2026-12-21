# Deployment Guide (Vercel)

Production deployment guide for Kishan Kikkeri's portfolio. No external Vercel project or custom domain has been provisioned automatically — follow these steps once ready to publish.

## Prerequisites

- Repository pushed to `https://github.com/KishanKikkeri/portfolio.git` (`main` branch).
- Node.js 22+ (Vercel automatically detects Next.js 16 and installs via `package-lock.json`).

## Environment Variables

Configure in Vercel → Project Settings → Environment Variables (see `.env.example` for full reference):

| Variable | Required | Scope | Purpose |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | **Yes (Production)** | Public | Canonical domain (e.g. `https://kishankikkeri.com`). Controls sitemap, robots, OpenGraph, JSON-LD, and `index: true`. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional | Public | Displays direct email + copy-email button on `/contact` and `/resume`. |
| `NEXT_PUBLIC_LINKEDIN_URL` | Optional | Public | Adds LinkedIn destination across footer, `/contact`, `/profile`, and JSON-LD. |
| `NEXT_PUBLIC_ANALYTICS_PROVIDER` | Optional | Public | Set to `plausible` to enable privacy-conscious event tracking. |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Optional | Public | Domain registered with Plausible. |
| `NEXT_PUBLIC_PLAUSIBLE_SCRIPT_URL` | Optional | Public | Override self-hosted Plausible script URL. |
| `GITHUB_TOKEN` | Optional | Server-only | Enables live cached GitHub metadata refresh in `lib/github.ts`. Safe to omit (uses verified static snapshot). |
| `RESEND_API_KEY` | Optional | Server-only | Enables `/api/contact` email delivery via Resend REST API. |
| `CONTACT_TO_EMAIL` | Optional | Server-only | Recipient email for contact submissions. |
| `CONTACT_FROM_EMAIL` | Optional | Server-only | Verified sender address in Resend. |
| `ERROR_WEBHOOK_URL` | Optional | Server-only | Optional JSON webhook for server error metadata (never includes message body). |

Never prefix server-only secrets (`GITHUB_TOKEN`, `RESEND_API_KEY`, `ERROR_WEBHOOK_URL`) with `NEXT_PUBLIC_`.

## Deployment Steps

1. Sign in to Vercel and click **Add New → Project**.
2. Import `KishanKikkeri/portfolio` from GitHub.
3. Confirm Framework Preset: **Next.js** (Build Command: `npm run build`, Output Directory: default `.next`).
4. Set `NEXT_PUBLIC_SITE_URL` and any desired optional variables.
5. Deploy a **Preview** build first and verify:
   - Homepage, `/projects`, flagship case studies, `/skills`, `/profile`, `/resume`, `/contact`.
   - Security headers via browser DevTools (`Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`).
   - `/api/contact` returns `503` honestly if Resend isn't configured, or delivers mail if configured.
6. Promote to **Production** and attach a custom domain if desired.
7. Enable DNS records provided by Vercel and verify HTTPS + canonical redirects.

## Adding the Approved Résumé PDF

Place the approved PDF at:

```text
public/documents/kishan-resume.pdf
```

Commit and push — the **Download PDF Résumé** button on `/resume` and `/profile` appears automatically at build time (`lib/assets.ts`).

## Rollback Procedure

In Vercel → **Deployments**, select the previous healthy deployment and click **Instant Rollback**. For code rollbacks, revert the offending commit on `main` (`git revert <sha>`) and push.

## Scaling Note on Contact Rate Limiting

`app/api/contact/route.ts` uses an in-memory sliding-window rate limiter suitable for low-traffic single-instance deployments. For high-traffic serverless scaling across multiple regions, swap `isRateLimited()` to a shared KV store (e.g., Upstash Redis).
