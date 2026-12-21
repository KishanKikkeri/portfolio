"use client";

import { useRef } from "react";
import { useGsapContext, gsap } from "@/hooks/useGsapContext";
import { usePrefersReducedMotion } from "@/lib/motion/reduced-motion";
import { duration, ease, stagger } from "@/lib/motion/tokens";

const SYSTEMS = ["SYSTEMS", "ENGINEERING", "AI", "CREATIVITY"];
const SESSION_KEY = "kishan-portfolio:intro-played";

interface LoadingSequenceProps {
  onComplete: () => void;
}

/**
 * Loading sequence prototype (brief Phase 2, Step 9).
 *
 * Deliberately NOT a gate: `pointer-events-none` and `aria-hidden="true"`
 * at all times, so it never blocks mouse clicks, keyboard focus, or
 * screen readers. Real content underneath is already fully rendered and
 * interactive the instant it exists in the DOM — this is a purely
 * visual, non-blocking layer on top of it, which is what makes it safe
 * to skip the usual focus-trap/inert handling a real modal would need.
 *
 * Graceful degradation: the `data-loading-fallback` attribute is matched
 * by a plain CSS `@keyframes` animation in globals.css that fades the
 * overlay out on its own after ~1.6s, with no JS required. So even if
 * this component's script fails to run, the overlay can never get stuck
 * on screen. Once this effect successfully runs, it explicitly cancels
 * that CSS animation (`style.animation = "none"`) and GSAP takes over
 * with the richer staggered sequence below.
 *
 * Skips straight to the end (no animated sequence) if the user prefers
 * reduced motion, or if this session has already played it once — see
 * SESSION_KEY. Because Next's App Router keeps the root layout mounted
 * across client-side navigations, this component only ever mounts once
 * per real page load anyway; the session check specifically covers a
 * hard refresh mid-session.
 *
 * Visual design is intentionally plain — this is a technical prototype,
 * not the final art direction (brief Phase 2 visual rule).
 */
function hasPlayedIntro(): boolean {
  try {
    return (
      typeof window !== "undefined" &&
      window.sessionStorage.getItem(SESSION_KEY) === "1"
    );
  } catch {
    return false;
  }
}

function markIntroPlayed(): void {
  try {
    window.sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
}

export function LoadingSequence({ onComplete }: LoadingSequenceProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useGsapContext(
    () => {
      if (!rootRef.current) return;

      rootRef.current.style.animation = "none";

      if (prefersReducedMotion || hasPlayedIntro()) {
        gsap.set(rootRef.current, { opacity: 0 });
        markIntroPlayed();
        onComplete();
        return;
      }

      const timeline = gsap.timeline({
        onComplete: () => {
          markIntroPlayed();
          onComplete();
        },
      });

      timeline
        .set(rootRef.current, { opacity: 1 })
        .from("[data-loading-title]", {
          opacity: 0,
          y: 8,
          duration: duration.fast,
          ease: ease.enter,
        })
        .from(
          "[data-loading-row]",
          {
            opacity: 0,
            x: -8,
            duration: duration.fast,
            ease: ease.enter,
            stagger: stagger.items,
          },
          "-=0.2",
        )
        .to(rootRef.current, {
          opacity: 0,
          duration: duration.base,
          ease: ease.exit,
          delay: 0.3,
        });
    },
    { scope: rootRef, dependencies: [] },
  );

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-loading-fallback
      className="pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 bg-background font-display text-foreground"
    >
      <p data-loading-title className="text-sm uppercase tracking-[0.3em]">
        Initializing Experience
      </p>
      <div className="flex flex-col gap-1 text-xs uppercase tracking-widest text-muted">
        {SYSTEMS.map((system) => (
          <p key={system} data-loading-row className="flex gap-8">
            <span>{system}</span>
            <span>Online</span>
          </p>
        ))}
      </div>
    </div>
  );
}
