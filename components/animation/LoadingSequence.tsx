"use client";

import { useEffect, useRef } from "react";
import { useGsapContext, gsap } from "@/hooks/useGsapContext";
import { usePrefersReducedMotion } from "@/lib/motion/reduced-motion";
import { duration, ease, stagger } from "@/lib/motion/tokens";

const SYSTEMS = ["SYSTEMS", "ARCHITECTURE", "AI", "ENGINEERING"];
const SESSION_KEY = "kishan-portfolio:intro-played";

interface LoadingSequenceProps {
  onComplete: () => void;
}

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

/**
 * Brief, non-blocking cinematic opening sequence (pointer-events-none,
 * aria-hidden="true", session-aware, reduced-motion-safe, CSS fallback fade).
 * Supports Escape-key skip without blocking interaction with underlying DOM.
 */
export function LoadingSequence({ onComplete }: LoadingSequenceProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  const finishOnce = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    markIntroPlayed();
    onComplete();
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        finishOnce();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  useGsapContext(
    () => {
      if (!rootRef.current) return;
      rootRef.current.style.animation = "none";

      if (prefersReducedMotion || hasPlayedIntro()) {
        gsap.set(rootRef.current, { opacity: 0 });
        finishOnce();
        return;
      }

      const timeline = gsap.timeline({
        onComplete: () => finishOnce(),
      });

      timeline
        .set(rootRef.current, { opacity: 1 })
        .from("[data-loading-title]", {
          opacity: 0,
          y: 6,
          duration: 0.35,
          ease: ease.enter,
        })
        .from(
          "[data-loading-row]",
          {
            opacity: 0,
            x: -6,
            duration: 0.3,
            ease: ease.enter,
            stagger: stagger.items * 0.7,
          },
          "-=0.15",
        )
        .to(rootRef.current, {
          opacity: 0,
          duration: duration.fast,
          ease: ease.exit,
          delay: 0.15,
        });
    },
    { scope: rootRef, dependencies: [] },
  );

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-loading-fallback
      className="pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 bg-background font-display text-foreground print:hidden"
    >
      <p data-loading-title className="text-xs uppercase tracking-[0.3em] text-foreground">
        Kishan Kikkeri
      </p>
      <div className="flex flex-col gap-1 text-[11px] uppercase tracking-widest text-muted">
        {SYSTEMS.map((system) => (
          <p key={system} data-loading-row className="flex justify-between gap-10">
            <span>{system}</span>
            <span>Ready</span>
          </p>
        ))}
      </div>
    </div>
  );
}
