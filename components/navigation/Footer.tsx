import Link from "next/link";
import { socials } from "@/data/socials";
import { siteMetadata } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-subtle print:hidden">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 text-sm text-muted sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-medium text-foreground">{siteMetadata.name}</p>
            <p className="mt-1 text-xs">{siteMetadata.tagline}</p>
          </div>
          <Link
            href="/profile"
            className="inline-flex w-fit items-center rounded-full border border-subtle px-4 py-2 text-xs uppercase tracking-widest text-foreground transition-colors hover:border-foreground"
          >
            Short on time? View Engineering Profile →
          </Link>
        </div>

        <div className="flex flex-col gap-4 border-t border-subtle pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {siteMetadata.name}. {siteMetadata.degree} ({siteMetadata.graduationPeriod}).
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/projects" className="hover:text-foreground hover:underline">
              Projects
            </Link>
            <Link href="/skills" className="hover:text-foreground hover:underline">
              Skills
            </Link>
            <Link href="/education" className="hover:text-foreground hover:underline">
              Education
            </Link>
            <Link href="/about" className="hover:text-foreground hover:underline">
              About
            </Link>
            <Link href="/resume" className="hover:text-foreground hover:underline">
              Résumé
            </Link>
            {socials.map((social) => (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground hover:underline"
              >
                {social.platform === "github" ? "GitHub" : social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
