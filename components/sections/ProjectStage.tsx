"use client";

import Link from "next/link";
import { useState } from "react";
import { ProjectWorld } from "@/components/3d/ProjectWorld";
import type { Project } from "@/data/types";

type Entry = Pick<Project, "slug" | "name" | "tagline" | "techStack">;

export function ProjectStage({ entries }: { entries: Entry[] }) {
  const [index, setIndex] = useState(0);
  const active = entries[index];
  if (!active) return null;
  return (
    <div className="showcase star-panel">
      <div className="switcher" aria-label="Select a featured project">
        {entries.map((p, i) => (
          <button
            key={p.slug}
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
          >
            <small>0{i + 1}</small>
            {p.name}
          </button>
        ))}
      </div>
      <div className="project-stage">
        <ProjectWorld slug={active.slug} />
        <div className="project-intro" aria-live="polite">
          <div key={active.slug}>
            <p className="micro">Case study / 0{index + 1}</p>
            <h3>{active.name}</h3>
            <p className="deck">{active.tagline}</p>
            <ul>
              {active.techStack.slice(0, 4).map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <Link className="pill primary" href={"/projects/" + active.slug}>
              View case study <span>→</span>
            </Link>
          </div>
          <div className="stage-controls">
            <button
              aria-label="Previous project"
              onClick={() =>
                setIndex((index + entries.length - 1) % entries.length)
              }
            >
              ←
            </button>
            <button
              aria-label="Next project"
              onClick={() => setIndex((index + 1) % entries.length)}
            >
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
