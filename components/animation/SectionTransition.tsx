"use client";

import { useRef, type ReactNode } from "react";
import { useGsapContext, gsap } from "@/hooks/useGsapContext";
import { usePrefersReducedMotion } from "@/lib/motion/reduced-motion";
import { duration, ease, reducedMotion } from "@/lib/motion/tokens";

interface SectionTransitionProps {
  /** Whether the transition overlay is covering the screen right now. */
  active: boolean;
  children?: ReactNode;
  className?: string;
}

/**
 * Full-screen cinematic wipe (brief Phase 2, Step 6). Driven by a
 * boolean rather than owning any state itself — the caller decides when
 * it's active (in a later phase, the experience-state phase; in the
 * Motion Lab, a demo button).
 *
 * Kept non-interactive (`pointer-events-none`, `aria-hidden`) for now —
 * real page-transition orchestration that needs to actually block
 * interaction and manage focus during a route change is Phase 4/5
 * territory, once it's tied to real navigation. This primitive only
 * proves the wipe animation itself works.
 */
export function SectionTransition({
  active,
  children,
  className,
}: SectionTransitionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useGsapContext(
    () => {
      if (!ref.current) return;

      gsap.to(ref.current, {
        clipPath: active ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 100% 0%)",
        duration: prefersReducedMotion ? reducedMotion.duration : duration.slow,
        ease: prefersReducedMotion ? reducedMotion.ease : ease.cinematic,
      });
    },
    { scope: ref, dependencies: [active, prefersReducedMotion] },
  );

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-40 bg-foreground text-background ${className ?? ""}`}
      style={{ clipPath: "inset(0% 0% 100% 0%)" }}
    >
      {children}
    </div>
  );
}
