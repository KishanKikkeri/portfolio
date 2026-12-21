"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { BufferGeometry, Group, LineBasicMaterial, PointsMaterial } from "three";
import { usePrefersReducedMotion } from "@/lib/motion/reduced-motion";
import type { SceneQualityTier } from "@/hooks/useSceneQualityTier";

const SCENE_COLOR = "#111111";

const TIER_CONFIG = {
  high: { nodes: 32, connectionDistance: 1.15, pointSize: 0.055, lineOpacity: 0.28 },
  balanced: { nodes: 22, connectionDistance: 1.1, pointSize: 0.05, lineOpacity: 0.24 },
  low: { nodes: 12, connectionDistance: 1.25, pointSize: 0.05, lineOpacity: 0.2 },
} as const;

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
    const radius = 2.4 * Math.cbrt(rand());
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);
  }
  return positions;
}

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
  qualityTier?: Exclude<SceneQualityTier, "fallback">;
  reducedComplexity?: boolean;
}

export function NodeNetwork({
  qualityTier,
  reducedComplexity = false,
}: NodeNetworkProps) {
  const groupRef = useRef<Group>(null);
  const pointsGeoRef = useRef<BufferGeometry>(null);
  const linesGeoRef = useRef<BufferGeometry>(null);
  const pointsMatRef = useRef<PointsMaterial>(null);
  const linesMatRef = useRef<LineBasicMaterial>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const resolvedTier: Exclude<SceneQualityTier, "fallback"> =
    qualityTier ?? (reducedComplexity ? "low" : "balanced");
  const config = TIER_CONFIG[resolvedTier];

  const positions = useMemo(
    () => generateNodePositions(config.nodes),
    [config.nodes],
  );
  const linePositions = useMemo(
    () => buildConnections(positions, config.connectionDistance),
    [positions, config.connectionDistance],
  );

  // Explicit GPU resource disposal on unmount / tier change
  useEffect(() => {
    const pGeo = pointsGeoRef.current;
    const lGeo = linesGeoRef.current;
    const pMat = pointsMatRef.current;
    const lMat = linesMatRef.current;
    return () => {
      pGeo?.dispose();
      lGeo?.dispose();
      pMat?.dispose();
      lMat?.dispose();
    };
  }, [positions, linePositions]);

  useFrame((state, delta) => {
    if (!groupRef.current || prefersReducedMotion) return;

    const clampedDelta = Math.min(delta, 0.1);
    groupRef.current.rotation.y += clampedDelta * 0.045;

    const scrollableHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const scrollProgress =
      scrollableHeight > 0
        ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight))
        : 0;

    // Gentle deterministic depth choreography linked to scroll + pointer
    const targetDepthZ = -scrollProgress * 1.1;
    groupRef.current.position.z +=
      (targetDepthZ - groupRef.current.position.z) *
      Math.min(1, clampedDelta * 2.5);

    const targetX = scrollProgress * 0.38 + state.pointer.y * 0.12;
    const targetRotZ = -state.pointer.x * 0.07;
    groupRef.current.rotation.x +=
      (targetX - groupRef.current.rotation.x) * Math.min(1, clampedDelta * 3);
    groupRef.current.rotation.z +=
      (targetRotZ - groupRef.current.rotation.z) * Math.min(1, clampedDelta * 3);
  });

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry ref={pointsGeoRef}>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          ref={pointsMatRef}
          size={config.pointSize}
          color={SCENE_COLOR}
          sizeAttenuation
        />
      </points>
      <lineSegments>
        <bufferGeometry ref={linesGeoRef}>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          ref={linesMatRef}
          color={SCENE_COLOR}
          transparent
          opacity={config.lineOpacity}
        />
      </lineSegments>
    </group>
  );
}
