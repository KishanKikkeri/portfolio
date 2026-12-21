"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import type { SceneQualityTier } from "@/hooks/useSceneQualityTier";
import { knotRings } from "./knot";

interface NodeNetworkProps {
  qualityTier?: Exclude<SceneQualityTier, "fallback">;
  reducedComplexity?: boolean;
}

const density = { high: 204, balanced: 156, low: 108 };

export function NodeNetwork({
  qualityTier,
  reducedComplexity = false,
}: NodeNetworkProps) {
  const group = useRef<Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const tier = qualityTier ?? (reducedComplexity ? "low" : "balanced");
  const { lines, nodes } = useMemo(() => {
    const segments: number[] = [];
    const points: number[] = [];
    const rings = knotRings(density[tier], tier === "low" ? 24 : 48);
    rings.forEach((ring, i) => {
      ring.slice(1).forEach((end, j) => segments.push(...ring[j]!, ...end));
      if (i % 6 === 0) points.push(...ring[0]!);
    });
    return { lines: new Float32Array(segments), nodes: new Float32Array(points) };
  }, [tier]);

  useEffect(() => {
    // Observe the viewport without intercepting links or touch scrolling.
    function move(e: PointerEvent) {
      if (e.pointerType === "touch") return;
      pointer.current.x = 2 * e.clientX / window.innerWidth - 1;
      pointer.current.y = 2 * e.clientY / window.innerHeight - 1;
    }
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useFrame(({ clock, viewport }, delta) => {
    const mesh = group.current;
    if (!mesh) return;
    const blend = 1 - Math.exp(-5 * Math.min(delta, 0.1));
    const scroll = Math.min(1, Math.max(0, window.scrollY / window.innerHeight));
    const time = clock.elapsedTime;
    mesh.scale.setScalar(Math.min(viewport.width, viewport.height) / 8.2);
    mesh.rotation.x += (pointer.current.y * 0.32 + scroll * 0.9 - mesh.rotation.x) * blend;
    mesh.rotation.y += (pointer.current.x * 0.46 + Math.sin(time * 0.32) * 0.24 - mesh.rotation.y) * blend;
    mesh.rotation.z = time * 0.055 + scroll * 0.65;
  });

  return (
    <group ref={group}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[lines, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#111111" transparent opacity={0.48} depthWrite={false} />
      </lineSegments>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodes, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#111111" size={0.065} />
      </points>
    </group>
  );
}
