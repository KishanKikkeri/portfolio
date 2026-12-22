"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/motion/reduced-motion";

const colors: Record<string, string> = {
  vision: "#88caff",
  sherlock: "#ffa679",
  thoughtgraph: "#d5a0ff",
  orchestrate: "#75ecd9",
};
const { sin, cos, PI } = Math;

// Map a common particle grid onto four surfaces so particles keep their
// identities while moving between projects.
function surface(slug: string, count: number) {
  const points = new Float32Array(count * 3);
  const columns = 90;
  for (let i = 0; i < count; i++) {
    const u = (i % columns) / columns;
    const v = Math.floor(i / columns) / (count / columns);
    const a = 2 * PI * u,
      b = 2 * PI * v;
    let x, y, z;
    switch (slug) {
      case "vision": {
        const t = a + 0.45 * sin(b);
        const r = 0.66 / Math.max(Math.abs(cos(t)), Math.abs(sin(t)));
        x = r * cos(t);
        z = r * sin(t);
        y = (v - 0.5) * 1.45;
        break;
      }
      case "sherlock": {
        const r = 0.66 + 0.24 * cos(b + 5 * a);
        x = r * cos(a);
        y = r * sin(a);
        z = 0.32 * sin(b + 5 * a) + 0.16 * cos(a * 3);
        break;
      }
      case "thoughtgraph": {
        const r = 0.68 + 0.18 * sin(5 * a + 3 * b);
        x = r * cos(a) * sin(b);
        y = r * sin(a) * sin(b);
        z = r * cos(b);
        break;
      }
      default:
        x = (u - 0.5) * 1.9;
        z = (v - 0.5) * 1.3;
        y = 0.36 * sin(a * 1.5 + b * 0.4) + 0.1 * cos(2 * b);
    }
    points.set([x, y, z], 3 * i);
  }
  return points;
}

export function ProjectWorld({ slug }: { slug: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const last = useRef<Float32Array | null>(null);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    const el = ref.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const count = el.clientWidth < 500 ? 3240 : 6300;
    const to = surface(slug, count);
    const current =
      last.current?.length === to.length ? last.current : to.slice();
    last.current = current;
    let frame = 0,
      visible = false,
      time = 0,
      previous = 0,
      px = 0,
      py = 0,
      rx = 0,
      ry = 0;
    function pointer(e: PointerEvent) {
      const rect = el!.getBoundingClientRect();
      px = (e.clientX - rect.left) / rect.width - 0.5;
      py = (e.clientY - rect.top) / rect.height - 0.5;
    }
    function reset() {
      px = py = 0;
    }
    function draw(now: number) {
      if (!el || !ctx) return;
      const dt = Math.min(0.06, (now - previous) / 1000);
      previous = now;
      const blend = reduced ? 1 : 1 - Math.exp(-6 * dt);
      rx += (px - rx) * blend;
      ry += (py - ry) * blend;
      if (!reduced) time += dt;
      const w = el.width,
        h = el.height,
        s = Math.min(w, h) * (slug === "vision" ? 0.32 : 0.415);
      const a = 0.52 + rx * 1.5 + sin(time * 0.38) * 0.48;
      const b = -0.36 + ry * 1.3 + 0.18 * sin(time * 0.29);
      const ca = cos(a),
        sa = sin(a),
        cb = cos(b),
        sb = sin(b);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = colors[slug] ?? "#a2ccff";
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < current.length; i += 3) {
        for (let j = i; j < i + 3; j++)
          current[j] = current[j]! + (to[j]! - current[j]!) * blend;
        const x = current[i]!,
          y = current[i + 1]!,
          z = current[i + 2]!;
        const depth = z * ca - x * sa;
        const k = 3 / (3 - depth * cb - y * sb);
        const r = s * 0.0075 * k * k;
        ctx.globalAlpha = Math.min(1, 0.58 * k * k);
        ctx.fillRect(
          w / 2 + s * k * (x * ca + z * sa),
          h / 2 + s * k * (y * cb - depth * sb),
          r,
          r,
        );
      }
      if (visible && !document.hidden && !reduced)
        frame = requestAnimationFrame(draw);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (visible && !document.hidden) frame = requestAnimationFrame(draw);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      sync();
    });
    const size = new ResizeObserver(() => {
      const dpr = Math.min(2, devicePixelRatio);
      el.width = el.clientWidth * dpr;
      el.height = el.clientHeight * dpr;
      sync();
    });
    size.observe(el);
    observer.observe(el);
    el.addEventListener("pointermove", pointer);
    el.addEventListener("pointerleave", reset);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      size.disconnect();
      document.removeEventListener("visibilitychange", sync);
      el.removeEventListener("pointermove", pointer);
      el.removeEventListener("pointerleave", reset);
    };
  }, [slug, reduced]);
  return (
    <canvas
      className="world"
      ref={ref}
      aria-hidden="true"
      style={{ color: colors[slug] }}
    />
  );
}
