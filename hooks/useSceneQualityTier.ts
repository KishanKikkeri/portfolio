"use client";

import { useSyncExternalStore } from "react";
import { useWebGLSupport } from "./useWebGLSupport";
import { usePrefersReducedMotion } from "@/lib/motion/reduced-motion";

export type SceneQualityTier = "high" | "balanced" | "low" | "fallback";

function subscribe() {
  return () => {};
}

function getHardwareTier(): "high" | "balanced" | "low" {
  const cores = navigator.hardwareConcurrency ?? 4;
  const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const deviceMemory = (
    navigator as Navigator & { deviceMemory?: number }
  ).deviceMemory;

  if (coarsePointer || cores <= 2 || (deviceMemory !== undefined && deviceMemory <= 2)) {
    return "low";
  }
  if (cores >= 8 && !coarsePointer && (deviceMemory === undefined || deviceMemory >= 8)) {
    return "high";
  }
  return "balanced";
}

function getServerSnapshot(): "high" | "balanced" | "low" {
  return "balanced";
}

/**
 * Conservative, non-oscillating quality tier selector for the R3F scene.
 * Falls back to static SVG whenever WebGL is unavailable or reduced motion
 * is requested.
 */
export function useSceneQualityTier(): SceneQualityTier {
  const webglSupport = useWebGLSupport();
  const prefersReducedMotion = usePrefersReducedMotion();
  const hardwareTier = useSyncExternalStore(
    subscribe,
    getHardwareTier,
    getServerSnapshot,
  );

  if (webglSupport !== "supported" || prefersReducedMotion) {
    return "fallback";
  }
  return hardwareTier;
}
