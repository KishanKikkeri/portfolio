"use client";

import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { TextureLoader, Vector2, type ShaderMaterial } from "three";
import { useEffect, useMemo, useRef, useState } from "react";
import { planetShader } from "./planet";

function Planet() {
  const terrain = useLoader(TextureLoader, "/space/lunar.jpg");
  const target = useRef({ aim: new Vector2(), spin: 0, travel: 0 });
  const material = useRef<ShaderMaterial>(null);
  const initial = useMemo(
    () => ({
      terrain: { value: terrain },
      spin: { value: 0 },
      time: { value: 0 },
      aim: { value: new Vector2() },
      travel: { value: 0 },
    }),
    [terrain],
  );
  useEffect(() => {
    const state = target.current;
    const art = document.getElementById("orbit");
    let last: number | null = null;
    function move(e: PointerEvent) {
      if (last !== null) {
        state.spin += (e.clientX - last) * 0.012;
        last = e.clientX;
      }
      state.aim.set(
        (2 * e.clientX) / innerWidth - 1,
        1 - (2 * e.clientY) / innerHeight,
      );
    }
    const down = (e: PointerEvent) => {
      last = e.clientX;
    };
    const up = () => {
      last = null;
    };
    const scroll = () => {
      state.travel = Math.min(1, Math.max(0, scrollY / innerHeight));
    };
    scroll();
    art?.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      art?.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  useFrame((_, dt) => {
    if (!material.current) return;
    const uniforms = material.current.uniforms as typeof initial;
    const f = 1 - Math.exp(-6 * dt);
    uniforms.time.value += Math.min(dt, 0.08);
    uniforms.aim.value.lerp(target.current.aim, f);
    uniforms.travel.value +=
      (target.current.travel - uniforms.travel.value) * f;
    uniforms.spin.value += (target.current.spin - uniforms.spin.value) * f;
  });
  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={material}
        uniforms={initial}
        vertexShader="varying vec2 coord; void main(){coord=position.xy; gl_Position=vec4(coord,0.,1.);}"
        fragmentShader={planetShader}
      />
    </mesh>
  );
}

export function Orbit({ low }: { low: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);
  const [lost, setLost] = useState(false);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let visible = true;
    function sync() {
      setActive(visible && !document.hidden);
    }
    const observer = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
      sync();
    });
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  return (
    <div ref={box} className="absolute inset-0">
      {!lost && (
        <Canvas
          dpr={low ? 0.85 : [1, 1.35]}
          frameloop={active ? "always" : "never"}
          gl={{ antialias: false, powerPreference: "low-power", alpha: true }}
          onCreated={({ gl }) =>
            gl.domElement.addEventListener(
              "webglcontextlost",
              () => setLost(true),
              { once: true },
            )
          }
        >
          <Planet />
        </Canvas>
      )}
    </div>
  );
}
