"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { usePrefersReducedMotion } from "@/lib/motion/reduced-motion";

const NODE_COUNT = 24;
const CONNECTION_DISTANCE = 1.1;

// Matches --color-foreground in app/globals.css.
const SCENE_COLOR = "#111111";

/** Deterministic PRNG (Mulberry32) so node distribution stays stable across StrictMode remounts. */
function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function generateNodePositions(count: number): Float32Array {
  const rand = createSeededRandom(202604);
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    // Distribute within a sphere (not a cube) for an even, non-clumped look.
    const radius = 2.4 * Math.cbrt(rand());
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);
  }
  return positions;
}

/** Connects each node to its nearby neighbors, for a network-graph look rather than a random point cloud. */
function buildConnections(positions: Float32Array, maxDistance: number): Float32Array {
  const segments: number[] = [];
  const count = positions.length / 3;
  for (let i = 0; i < count; i += 1) {
    const ix = positions[i * 3] ?? 0;
    const iy = positions[i * 3 + 1] ?? 0;
    const iz = positions[i * 3 + 2] ?? 0;
    for (let j = i + 1; j < count; j += 1) {
      const jx = positions[j * 3] ?? 0;
      const jy = positions[j * 3 + 1] ?? 0;
      const jz = positions[j * 3 + 2] ?? 0;
      const distance = Math.hypot(ix - jx, iy - jy, iz - jz);
      if (distance < maxDistance) {
        segments.push(ix, iy, iz, jx, jy, jz);
      }
    }
  }
  return new Float32Array(segments);
}

interface NodeNetworkProps {
  /** Lower particle/segment budget for low-power devices (brief §23). */
  reducedComplexity?: boolean;
}

/**
 * The primary 3D scene content (brief Phase 3: "primary scene").
 *
 * An abstract node/connection cluster — reinforces the systems/network
 * identity from brief §8 without needing real project data. This is a
 * placeholder composition, not final art direction (the Phase 2/3
 * visual rule — no locked palette/art-direction yet — still applies).
 */
export function NodeNetwork({ reducedComplexity = false }: NodeNetworkProps) {
  const groupRef = useRef<Group>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const nodeCount = reducedComplexity ? Math.round(NODE_COUNT / 2) : NODE_COUNT;
  const positions = useMemo(() => generateNodePositions(nodeCount), [nodeCount]);
  const linePositions = useMemo(
    () => buildConnections(positions, CONNECTION_DISTANCE),
    [positions],
  );

  useFrame((state, delta) => {
    if (!groupRef.current || prefersReducedMotion) return;

    const clampedDelta = Math.min(delta, 0.1);

    // Slow idle rotation.
    groupRef.current.rotation.y += clampedDelta * 0.05;

    // Subtle scroll-linked tilt (read directly from window to avoid React re-renders).
    const scrollableHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const scrollProgress =
      scrollableHeight > 0
        ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight))
        : 0;

    // Subtle pointer-reactive parallax smoothed via lerp.
    const targetX = scrollProgress * 0.4 + state.pointer.y * 0.14;
    const targetZ = -state.pointer.x * 0.08;
    groupRef.current.rotation.x +=
      (targetX - groupRef.current.rotation.x) * Math.min(1, clampedDelta * 3);
    groupRef.current.rotation.z +=
      (targetZ - groupRef.current.rotation.z) * Math.min(1, clampedDelta * 3);
  });

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.05} color={SCENE_COLOR} sizeAttenuation />
      </points>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={SCENE_COLOR} transparent opacity={0.25} />
      </lineSegments>
    </group>
  );
}
