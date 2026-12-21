# Performance Report

## Testing Environment

- **Build:** Next.js 16.5.3 (Turbopack production build, 35 routes generated statically / SSG / dynamic `/api/contact`)
- **Runtime:** Local production server (`next start -p 3139 -H 127.0.0.1`)
- **Browser:** Headless Google Chrome (`1440×900` desktop viewport, unthrottled loopback — **laboratory measurements, NOT real-user field CrUX data**)
- **Date:** 2026-12-21

## Measured Lab Metrics

| Route | TTFB | DOM Ready | FCP | CLS | Transfer JS (session) |
|---|---|---|---|---|---|
| `/` (cold load, includes 3D + motion stack) | 8 ms | 176 ms | 204 ms | **0** | 426 KB |
| `/projects` (warm cache) | 29 ms | 96 ms | 168 ms | **0** | 8 KB |
| `/projects/vision` (warm cache) | 9 ms | 62 ms | 136 ms | **0** | 0 KB |
| `/skills` (warm cache) | 10 ms | 61 ms | 112 ms | **0** | 0 KB |
| `/profile` (warm cache, zero animation) | 7 ms | 48 ms | 100 ms | **0** | 1 KB |

Note: `/projects`, `/projects/vision`, `/skills`, and `/profile` reflect warm-cache navigation within the same browser context, showing incremental per-route JS overhead rather than full cold transfer.

## Optimizations Implemented

1. **Lazy-loaded 3D bundle (`HeroScene.tsx`)**: Three.js / React Three Fiber are loaded dynamically (`ssr: false`) and skipped entirely when WebGL is unsupported or `prefers-reduced-motion: reduce` is enabled.
2. **Adaptive 3D quality tiers (`hooks/useSceneQualityTier.ts`, `NodeNetwork.tsx`, `Scene.tsx`)**:
   - `high`: 32 nodes, DPR `[1, 1.75]`, antialias on.
   - `balanced`: 22 nodes, DPR `[1, 1.5]`, antialias on.
   - `low`: 12 nodes, DPR `1`, antialias off (`coarse` pointer, low cores, or low `deviceMemory`).
   - `fallback`: static SVG (0 WebGL overhead).
3. **Offscreen & hidden-tab frame suspension**: `IntersectionObserver` + `document.visibilitychange` switches R3F `frameloop` between `"always"` and `"never"`.
4. **Explicit GPU resource disposal**: `BufferGeometry` and `Material` refs disposed on unmount or tier change.
5. **Zero-bloat integrations**: Resend email adapter, Plausible analytics loader, and observability hook implemented with zero additional heavy runtime packages.
6. **Zero-animation `/profile` route**: Recruiter fast-track ships no GSAP/Lenis/R3F choreography.
7. **Image optimization ready**: `next.config.ts` configured with `images: { formats: ["image/avif", "image/webp"] }`.

## Remaining Limitations

- Full throttled mobile Lighthouse CLI audit (4G CPU throttling / INP field metrics) was not executed in this local sandbox.
- Once real screenshots and production domain are deployed to Vercel, capture real-user Core Web Vitals (LCP, INP, CLS) in production.
