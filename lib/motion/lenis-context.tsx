"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/motion/gsap";
import { getPrefersReducedMotion } from "@/lib/motion/reduced-motion";

interface LenisContextValue {
  lenis: Lenis | null;
}

const LenisContext = createContext<LenisContextValue>({ lenis: null });

/** Access the live Lenis instance, e.g. for a custom scroll-progress indicator. Returns null under reduced motion (no instance exists) or before mount. */
export function useLenis(): Lenis | null {
  return useContext(LenisContext).lenis;
}

/**
 * Smooth-scroll provider (brief Phase 2, Step 4).
 *
 * Renders children directly with no wrapping DOM element — Lenis (v1.3+)
 * drives the native `documentElement` scroll rather than requiring a
 * fixed-position wrapper, so this provider's JSX output is identical
 * whether or not Lenis ends up initializing. Nothing here can cause a
 * server/client hydration mismatch: the actual Lenis instance is only
 * ever created inside a `useEffect`, after mount.
 *
 * Disabled entirely under `prefers-reduced-motion: reduce` — native
 * scrolling takes over, which already gets `scroll-behavior: auto` from
 * the global reduced-motion rule in app/globals.css.
 *
 * Bridged to GSAP's ticker (the pattern GSAP and Lenis both document as
 * the correct integration) so ScrollTrigger-driven animations read
 * Lenis's eased scroll position rather than the raw native scroll event.
 *
 * The Lenis instance itself is exposed to consumers via
 * useSyncExternalStore instead of useState: the instance is created and
 * torn down imperatively inside the effect (it's a real external
 * resource with its own lifecycle, not derived state), and
 * useSyncExternalStore is the correct way to make an external mutable
 * reference reactive to consumers without calling a state setter
 * synchronously inside the effect body.
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const listenersRef = useRef(new Set<() => void>());

  const subscribe = (callback: () => void) => {
    listenersRef.current.add(callback);
    return () => listenersRef.current.delete(callback);
  };
  const getSnapshot = () => lenisRef.current;
  const getServerSnapshot = () => null;

  const lenis = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    const listeners = listenersRef.current;

    if (getPrefersReducedMotion()) {
      return;
    }

    const instance = new Lenis({
      // We drive the RAF loop from gsap.ticker below instead.
      autoRaf: false,
      // Built-in smooth handling for <a href="#section"> clicks.
      anchors: true,
    });
    lenisRef.current = instance;
    listeners.forEach((notify) => notify());

    const onTick = (time: number) => {
      instance.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    instance.on("scroll", ScrollTrigger.update);

    // Respect a deep link's hash on first load once Lenis is ready.
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        instance.scrollTo(target as HTMLElement, { immediate: true });
      }
    }

    return () => {
      gsap.ticker.remove(onTick);
      instance.destroy();
      lenisRef.current = null;
      listeners.forEach((notify) => notify());
    };
  }, []);

  return (
    <LenisContext.Provider value={{ lenis }}>{children}</LenisContext.Provider>
  );
}
