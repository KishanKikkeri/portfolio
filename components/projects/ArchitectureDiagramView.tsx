"use client";

import { useState } from "react";
import type { ArchitectureDiagram } from "@/data/types";

interface ArchitectureDiagramViewProps {
  diagram: ArchitectureDiagram;
}

/**
 * Interactive, keyboard-accessible monochrome architecture explorer.
 * Remains completely readable without interaction or animation.
 */
export function ArchitectureDiagramView({
  diagram,
}: ArchitectureDiagramViewProps) {
  const [focusedLayerId, setFocusedLayerId] = useState<string | null>(null);

  return (
    <figure className="rounded-lg border border-subtle bg-surface p-5 sm:p-6">
      <figcaption className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-widest text-muted">
            Architecture Diagram
          </p>
          <p className="mt-1 font-display text-base font-semibold text-foreground">
            {diagram.title}
          </p>
          {diagram.caption ? (
            <p className="mt-1 text-xs text-muted">{diagram.caption}</p>
          ) : null}
        </div>
        {focusedLayerId ? (
          <button
            type="button"
            onClick={() => setFocusedLayerId(null)}
            className="rounded-full border border-subtle bg-background px-3 py-1 text-[11px] uppercase tracking-widest text-muted hover:border-foreground hover:text-foreground"
          >
            Show all layers
          </button>
        ) : (
          <span className="text-[11px] text-muted">
            Select a layer to highlight
          </span>
        )}
      </figcaption>

      <div
        aria-label={`${diagram.title}. ${diagram.layers
          .map((l) => `${l.label}: ${l.nodes.map((n) => n.title).join(", ")}`)
          .join(". ")}`}
        className="flex flex-col gap-3 flow-layers"
      >
        {diagram.layers.map((layer, layerIndex) => {
          const isActive = focusedLayerId === layer.id;
          const isDimmed = focusedLayerId !== null && !isActive;

          return (
            <div key={layer.id} className="flex flex-col gap-3 flow-layers">
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() =>
                  setFocusedLayerId((prev) =>
                    prev === layer.id ? null : layer.id,
                  )
                }
                className={`w-full rounded-md border bg-background p-4 text-left transition-all ${
                  isActive
                    ? "border-foreground shadow-sm ring-2 ring-blue-300"
                    : "border-subtle hover:border-border-strong"
                } ${isDimmed ? "opacity-75" : "opacity-100"}`}
              >
                <p className="mb-3 text-[11px] font-medium uppercase tracking-widest text-muted">
                  {String(layerIndex + 1).padStart(2, "0")} · {layer.label}
                </p>
                <div
                  className={`grid gap-2.5 ${
                    layer.nodes.length === 1
                      ? "grid-cols-1"
                      : layer.nodes.length === 2
                        ? "grid-cols-1 sm:grid-cols-2"
                        : layer.nodes.length === 3
                          ? "grid-cols-1 sm:grid-cols-3"
                          : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                  }`}
                >
                  {layer.nodes.map((node) => (
                    <div
                      key={node.title}
                      className="rounded border border-subtle bg-surface px-3 py-2.5"
                    >
                      <p className="text-sm font-medium text-foreground">
                        {node.title}
                      </p>
                      {node.subtitle ? (
                        <p className="mt-0.5 text-xs text-muted">
                          {node.subtitle}
                        </p>
                      ) : null}
                    </div>
                  ))}
                </div>
              </button>

              {layerIndex < diagram.layers.length - 1 ? (
                <div
                  aria-hidden="true"
                  className="flex justify-center text-muted"
                >
                  <svg
                    width="20"
                    height="16"
                    viewBox="0 0 20 16"
                    fill="none"
                    className="opacity-60"
                  >
                    <line
                      x1="10"
                      y1="0"
                      x2="10"
                      y2="13"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M5 9L10 14L15 9"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </figure>
  );
}
