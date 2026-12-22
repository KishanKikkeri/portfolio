"use client";

import { useRef } from "react";
import Link from "next/link";
import type { Project } from "@/data/types";

export function Constellation({
  name,
  projects,
}: {
  name: string;
  projects: Project[];
}) {
  const map = useRef<HTMLDivElement>(null);
  if (!projects.length) return null;
  const stars = projects.map((project, i) => {
    const a = (2 * Math.PI * i) / projects.length - 0.55;
    return { project, x: 50 + 34 * Math.cos(a), y: 50 + 37 * Math.sin(a) };
  });
  return (
    <div
      key={name}
      className="constellation star-panel"
      data-compact={projects.length > 6}
    >
      <div
        ref={map}
        className="star-map"
        onPointerMove={(e) => {
          if (
            e.pointerType === "touch" ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
          )
            return;
          const frame = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.transform = `perspective(900px) rotateY(${((e.clientX - frame.left) / frame.width) * 12 - 6}deg) rotateX(${6 - ((e.clientY - frame.top) / frame.height) * 12}deg)`;
        }}
        onPointerLeave={() => {
          if (map.current) map.current.style.transform = "none";
        }}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <ellipse
            cx="50"
            cy="50"
            rx="34"
            ry="37"
            fill="none"
            stroke="#7187a8"
            opacity=".48"
            strokeWidth=".16"
            strokeDasharray=".5 1"
          />
          {stars.map(({ project, x, y }) => (
            <line
              key={project.slug}
              x1="50"
              y1="50"
              x2={x}
              y2={y}
              stroke="#759ddd"
              strokeWidth=".18"
            />
          ))}
        </svg>
        <strong>{name}</strong>
        {stars.map(({ project, x, y }) => (
          <Link
            key={project.slug}
            style={{ left: x + "%", top: y + "%" }}
            href={"/projects/" + project.slug}
          >
            {project.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
