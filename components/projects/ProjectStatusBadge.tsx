import type { ProjectStatus } from "@/data/types";

const STATUS_LABELS: Record<ProjectStatus, string> = {
  concept: "Concept / Architecture",
  "in-development": "In Development",
  prototype: "Prototype",
  shipped: "Shipped",
  archived: "Archived",
};

export function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className="inline-flex items-center rounded-full border border-subtle px-2.5 py-0.5 text-[11px] uppercase tracking-widest text-muted">
      {STATUS_LABELS[status]}
    </span>
  );
}
