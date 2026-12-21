"use client";

import { useSyncExternalStore } from "react";

type WebGLSupport = "checking" | "supported" | "unsupported";

let cached: WebGLSupport | null = null;

function detectWebGL(): WebGLSupport {
  if (cached) return cached;
  try {
    const canvas = document.createElement("canvas");
    const context =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    cached = context ? "supported" : "unsupported";
  } catch {
    cached = "unsupported";
  }
  return cached;
}

function subscribe() {
  // WebGL support doesn't change mid-session — nothing to subscribe to.
  return () => {};
}

function getSnapshot(): WebGLSupport {
  return detectWebGL();
}

function getServerSnapshot(): WebGLSupport {
  return "checking";
}

/**
 * One-time WebGL availability check (brief Phase 3: "responsive
 * fallback", "device capability detection").
 *
 * Returns "checking" during SSR and the very first client render
 * (before it's safe to touch the DOM) — React's useSyncExternalStore
 * handles that transition to the real client value without a hydration
 * mismatch warning, which is exactly the case it was designed for.
 * Callers should treat "checking" the same as "unsupported" for layout
 * purposes (render the fallback) to avoid a flash of the 3D canvas
 * mounting and immediately unmounting.
 */
export function useWebGLSupport(): WebGLSupport {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
