"use client";

import { useRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { useMagneticHover } from "@/hooks/useMagneticHover";

interface MagneticButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  /** How far the button travels toward the cursor, in px. */
  strength?: number;
}

/**
 * Cursor-following hover interaction (brief Phase 2, Step 6).
 *
 * Mouse-only by design — magnetic pull has no equivalent on touch, so
 * this is a progressive enhancement layered on a perfectly normal
 * <button>: keyboard focus, click, and touch all work identically with
 * or without the effect. Disabled under reduced motion and on
 * coarse/touch pointers (button just behaves like a normal button).
 *
 * This is a purely local hover effect — it never dispatches to the
 * global experience state (brief Phase 2, Step 7: "individual hover
 * effects should not unnecessarily mutate global state").
 *
 * The hover physics themselves live in hooks/useMagneticHover.ts,
 * shared with MagneticLink (Phase 4) for navigational CTAs.
 */
export function MagneticButton({
  children,
  strength = 16,
  className,
  ...buttonProps
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  useMagneticHover(ref, strength);

  return (
    <button ref={ref} className={className} {...buttonProps}>
      {children}
    </button>
  );
}
