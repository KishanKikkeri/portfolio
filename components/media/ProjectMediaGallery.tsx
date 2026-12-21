"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export interface ProjectMediaItem {
  type: "image" | "video";
  src: string;
  alt: string;
  caption?: string;
  poster?: string;
  credit?: string;
}

interface ProjectMediaGalleryProps {
  items: ProjectMediaItem[];
  projectName: string;
}

/**
 * Reusable accessible project-media gallery with explicit aspect ratios
 * (zero CLS), keyboard-accessible lightbox enlargement, Escape dismissal,
 * and video controls without forced autoplay.
 */
export function ProjectMediaGallery({
  items,
  projectName,
}: ProjectMediaGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      } else if (event.key === "ArrowRight") {
        setActiveIndex((idx) =>
          idx === null ? null : (idx + 1) % items.length,
        );
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((idx) =>
          idx === null ? null : (idx - 1 + items.length) % items.length,
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, items.length]);

  if (items.length === 0) return null;

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section aria-label={`${projectName} media gallery`}>
      <h2 className="font-display text-xl font-semibold">Media & Artifacts</h2>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {items.map((item, index) => (
          <figure
            key={item.src}
            className="overflow-hidden rounded-lg border border-subtle bg-surface"
          >
            <div className="relative aspect-video w-full bg-surface">
              {item.type === "image" ? (
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Enlarge ${item.alt}`}
                  className="block h-full w-full cursor-zoom-in"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover"
                  />
                </button>
              ) : (
                <video
                  src={item.src}
                  poster={item.poster}
                  controls
                  preload="metadata"
                  playsInline
                  aria-label={item.alt}
                  className="h-full w-full object-cover"
                />
              )}
            </div>
            {item.caption || item.credit ? (
              <figcaption className="px-4 py-3 text-xs text-muted">
                {item.caption}
                {item.credit ? ` (${item.credit})` : ""}
              </figcaption>
            ) : null}
          </figure>
        ))}
      </div>

      {activeItem && activeItem.type === "image" ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.alt}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/85 p-4"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-lg border border-subtle bg-background"
          >
            <div className="relative aspect-video w-full">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-subtle px-4 py-3 text-xs text-muted">
              <span>{activeItem.caption ?? activeItem.alt}</span>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="rounded-full border border-subtle px-3 py-1 text-foreground hover:border-foreground"
              >
                Close (Esc)
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
