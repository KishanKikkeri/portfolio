"use client";

import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/motion/gsap";

/**
 * Centralized GSAP context hook (brief Phase 2, Step 5).
 *
 * `useGSAP` (the official @gsap/react hook) already provides everything
 * the brief asks for here:
 * - a scoped `gsap.context()` per component, so selector-based tweens
 *   (`gsap.to(".foo", ...)`) only ever match within that component
 * - automatic `context.revert()` cleanup on unmount, which also kills
 *   any ScrollTrigger created inside the context — this is what
 *   prevents orphaned ScrollTriggers across route changes
 * - safe double-invocation under React Strict Mode / dev mode
 *
 * No component should call `gsap.context()`, `ScrollTrigger.create()`
 * outside of this hook, or write its own cleanup function — animations
 * belong inside a `useGsapContext(() => { ... }, { scope, dependencies })`
 * callback so the automatic revert can find and clean them up.
 *
 * Re-exporting `gsap`/`ScrollTrigger` from here too so every animation
 * primitive has a single import path (`@/hooks/useGsapContext`) instead
 * of separately importing from `@/lib/motion/gsap`.
 */
export { useGSAP as useGsapContext, gsap, ScrollTrigger };
