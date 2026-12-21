import { EmptyState } from "@/components/ui/EmptyState";
import { socials } from "@/data/socials";

/**
 * Renders only confirmed external destinations from data/socials.ts.
 * Reused across /contact, /profile, and the homepage Connect section.
 */
export function ContactDetails() {
  if (socials.length === 0) {
    return (
      <EmptyState
        title="Contact links are being added."
        description="Confirmed GitHub, LinkedIn, and email destinations will appear here."
      />
    );
  }

  return (
    <ul className="flex flex-wrap gap-3">
      {socials.map((social) => (
        <li key={social.platform}>
          <a
            href={social.url}
            target={social.url.startsWith("http") ? "_blank" : undefined}
            rel={
              social.url.startsWith("http")
                ? "noopener noreferrer"
                : undefined
            }
            className="inline-flex items-center gap-2 rounded-full border border-subtle bg-surface px-5 py-2.5 text-sm transition-colors hover:border-foreground"
          >
            <span>{social.label}</span>
            {social.url.startsWith("http") ? (
              <span aria-hidden="true" className="text-muted">
                ↗
              </span>
            ) : null}
          </a>
        </li>
      ))}
    </ul>
  );
}
