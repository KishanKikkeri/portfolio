/**
 * Centralized motion tokens (brief Phase 2, Step 2).
 *
 * No component should hardcode a raw duration/ease/stagger value. Import
 * from here so the motion language stays consistent, and so a future
 * "make everything feel slower/snappier" change is a token edit, not a
 * grep across the codebase.
 *
 * Feel target: deliberate, cinematic, controlled — not bouncy or playful.
 * That's why every ease below is a controlled power/expo curve rather
 * than an elastic/back/bounce ease.
 */

export const duration = {
  /** Micro-interactions: hover states, magnetic pull */
  instant: 0.2,
  /** Small reveals: a single card, a button */
  fast: 0.5,
  /** Standard content reveal: a heading, a paragraph block */
  base: 0.9,
  /** Section-level transitions, camera-style movement */
  slow: 1.4,
  /** Full sequences: the loading screen */
  sequence: 1.8,
} as const;

export const ease = {
  /** Default for reveals — decelerates smoothly, no overshoot */
  standard: "power3.out",
  /** Entrances that should feel weighted, not snappy */
  enter: "power2.out",
  /** Exits — accelerate away, mirrors real camera motion better than a plain fade */
  exit: "power2.in",
  /** Section/camera-style transitions */
  cinematic: "power4.inOut",
} as const;

export const stagger = {
  /** Word-by-word text reveals */
  words: 0.045,
  /** Line-by-line text reveals */
  lines: 0.09,
  /** Card grids, list items */
  items: 0.08,
} as const;

/** Standard travel distance (px) for translate-based reveals */
export const distance = {
  small: 12,
  base: 24,
  large: 48,
} as const;

/**
 * Reduced-motion equivalents. When `prefers-reduced-motion: reduce` is
 * set, every primitive should read from here instead: near-zero duration,
 * no travel distance, linear ease. This keeps content hierarchy intact
 * (things still "arrive" in the right order) without any large motion.
 */
export const reducedMotion = {
  duration: 0.01,
  ease: "none",
  distance: 0,
} as const;
