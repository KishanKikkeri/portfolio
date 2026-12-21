"use client";

import type { RefObject } from "react";
import { useGsapContext, gsap } from "@/hooks/useGsapContext";
import { usePrefersReducedMotion } from "@/lib/motion/reduced-motion";
import { duration, ease } from "@/lib/motion/tokens";

/**
 * Cursor-following magnetic pull, extracted out of MagneticButton so it
 * can be shared with MagneticLink (Phase 4) — same hover physics, two
 * different host elements (`<button>` vs a Next.js `<Link>`/`<a>`),
 * without duplicating the GSAP setup.
 *
 * Mouse-only by design, and disabled under reduced motion — see
 * MagneticButton's file comment for the full reasoning, which still
 * applies here unchanged.
 */
export function useMagneticHover(ref: RefObject<HTMLElement | null>, strength: number) {
  const prefersReducedMotion = usePrefersReducedMotion();

  useGsapContext(
    () => {
      const el = ref.current;
      if (!el) return;
      if (prefersReducedMotion) return;
      if (window.matchMedia("(pointer: coarse)").matches) return;

      const xTo = gsap.quickTo(el, "x", {
        duration: duration.instant,
        ease: ease.standard,
      });
      const yTo = gsap.quickTo(el, "y", {
        duration: duration.instant,
        ease: ease.standard,
      });

      const handleMouseMove = (event: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        const relativeX = event.clientX - (rect.left + rect.width / 2);
        const relativeY = event.clientY - (rect.top + rect.height / 2);
        xTo((relativeX / rect.width) * strength);
        yTo((relativeY / rect.height) * strength);
      };

      const handleMouseLeave = () => {
        xTo(0);
        yTo(0);
      };

      el.addEventListener("mousemove", handleMouseMove);
      el.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        el.removeEventListener("mousemove", handleMouseMove);
        el.removeEventListener("mouseleave", handleMouseLeave);
      };
    },
    { scope: ref, dependencies: [strength, prefersReducedMotion] },
  );
}
