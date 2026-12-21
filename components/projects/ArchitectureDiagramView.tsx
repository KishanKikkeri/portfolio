import type { ArchitectureDiagram } from "@/data/types";

interface ArchitectureDiagramViewProps {
  diagram: ArchitectureDiagram;
}

/**
 * Responsive monochrome editorial architecture visualization built from
 * verified structured layer data. Renders cleanly on mobile with vertical
 * flow arrows and avoids any fabricated imagery or unlabelled complexity.
 */
export function ArchitectureDiagramView({
  diagram,
}: ArchitectureDiagramViewProps) {
  return (
    <figure className="rounded-lg border border-subtle bg-surface p-5 sm:p-6">
      <figcaption className="mb-5">
        <p className="text-xs uppercase tracking-widest text-muted">
          Architecture Diagram
        </p>
        <p className="mt-1 font-display text-base font-semibold text-foreground">
          {diagram.title}
        </p>
        {diagram.caption ? (
          <p className="mt-1 text-xs text-muted">{diagram.caption}</p>
        ) : null}
      </figcaption>

      <div
        role="img"
        aria-label={`${diagram.title}. ${diagram.layers
          .map((l) => `${l.label}: ${l.nodes.map((n) => n.title).join(", ")}`)
          .join(". ")}`}
        className="flex flex-col gap-3"
      >
        {diagram.layers.map((layer, layerIndex) => (
          <div key={layer.id} className="flex flex-col gap-3">
            <div className="rounded-md border border-subtle bg-background p-4">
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
            </div>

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
        ))}
      </div>
    </figure>
  );
}
