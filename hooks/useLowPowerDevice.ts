"use client";

import { useSyncExternalStore } from "react";

function subscribe() {
  return () => {};
}

function getSnapshot(): boolean {
  const cores = navigator.hardwareConcurrency ?? 8;
  const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
  return cores <= 4 || coarsePointer;
}

function getServerSnapshot(): boolean {
  return false;
}

/**
 * Cheap, honest heuristic for "should the 3D scene use a lower quality
 * budget" (brief §23: "reduced particle counts on low-end devices",
 * "device capability detection"). Not real GPU benchmarking — just core
 * count and coarse-pointer (touch) detection, a reasonable proxy without
 * pulling in a benchmarking dependency for a Phase 3 prototype.
 */
export function useLowPowerDevice(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
