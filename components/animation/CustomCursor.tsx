"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import { useGsapContext, gsap } from "@/hooks/useGsapContext";
import { usePrefersReducedMotion } from "@/lib/motion/reduced-motion";
import { duration, ease } from "@/lib/motion/tokens";

/**
 * Custom cursor-follower ring (brief Phase 9 polish — explicitly
 * deferred by Phase 2's "STRICT DO NOTS: add custom cursors yet").
 *
 * Deliberately additive, never a replacement for the native cursor —
 * the OS cursor is never hidden. That avoids the much worse failure
 * mode of an invisible cursor if this component's JS fails, before any
 * mouse movement is observed, or for touch/keyboard-only users. The
 * ring only becomes visible after a real `mousemove` fires, so it can
 * never appear in a stray position on load and never appears at all
 * for anyone who doesn't use a mouse.
 *
 * Disabled under reduced motion and on coarse/touch pointers. Also
 * disabled on /profile — that page is deliberately kept free of any
 * cinematic chrome (brief §18), and a cursor effect is exactly that,
 * however subtle.
 *
 * Centering uses `gsap.set({ xPercent: -50, yPercent: -50 })` rather
 * than a CSS translate utility class — GSAP owns the element's
 * `transform` once it starts driving `x`/`y`, so a separately-authored
 * CSS translate would be silently overwritten the first time GSAP
 * updates position. Setting the offset through GSAP itself lets it
 * combine correctly with the per-frame x/y updates.
 */
export function CustomCursor() {
  const pathname = usePathname();
  const ringRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const isDisabledRoute = pathname === "/profile";

  useGsapContext(
    () => {
      const ring = ringRef.current;
      if (!ring) return;
      if (prefersReducedMotion || isDisabledRoute) return;
      if (window.matchMedia("(pointer: coarse)").matches) return;

      gsap.set(ring, { xPercent: -50, yPercent: -50 });

      const xTo = gsap.quickTo(ring, "x", {
        duration: duration.fast,
        ease: ease.standard,
      });
      const yTo = gsap.quickTo(ring, "y", {
        duration: duration.fast,
        ease: ease.standard,
      });

      const handleMouseMove = (event: MouseEvent) => {
        gsap.set(ring, { opacity: 1 });
        xTo(event.clientX);
        yTo(event.clientY);
      };

      const handlePointerOver = (event: PointerEvent) => {
        if (event.target instanceof Element && event.target.closest("a, button")) {
          gsap.to(ring, {
            scale: 1.8,
            duration: duration.instant,
            ease: ease.standard,
          });
        }
      };

      const handlePointerOut = (event: PointerEvent) => {
        if (event.target instanceof Element && event.target.closest("a, button")) {
          gsap.to(ring, {
            scale: 1,
            duration: duration.instant,
            ease: ease.standard,
          });
        }
      };

      window.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("pointerover", handlePointerOver);
      document.addEventListener("pointerout", handlePointerOut);

      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("pointerover", handlePointerOver);
        document.removeEventListener("pointerout", handlePointerOut);
      };
    },
    { scope: ringRef, dependencies: [prefersReducedMotion, isDisabledRoute] },
  );

  if (isDisabledRoute) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60] h-6 w-6 rounded-full border border-foreground opacity-0 mix-blend-difference"
    />
  );
}
