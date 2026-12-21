"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(callback: () => void) {
  const mediaQuery = window.matchMedia(QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getSnapshot(): boolean {
  return window.matchMedia(QUERY).matches;
}

function getServerSnapshot(): boolean {
  // Unknown during SSR — components using this hook must not render
  // large motion synchronously on first paint anyway (see the animation
  // primitives, which always gate actual GSAP tweens behind a mount
  // effect), so defaulting to "no preference" here never causes a
  // visible flash of the wrong motion state.
  return false;
}

/**
 * Reads the user's reduced-motion preference and stays in sync if it
 * changes mid-session. Built on useSyncExternalStore — the correct
 * primitive for subscribing to external, non-React state like a media
 * query — rather than useState+useEffect, which trips React's
 * set-state-in-effect rule and causes an extra render pass.
 */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/**
 * Non-reactive, synchronous read for use inside GSAP callbacks/utilities
 * where a hook isn't available. Only safe to call client-side (guard with
 * `typeof window !== "undefined"` at the call site, which every caller in
 * lib/motion already does since they're inside useGSAP/useEffect bodies).
 */
export function getPrefersReducedMotion(): boolean {
  return window.matchMedia(QUERY).matches;
}
