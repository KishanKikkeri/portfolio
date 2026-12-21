"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteMetadata } from "@/data/site";

const navItems = [
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/achievements", label: "Achievements" },
  { href: "/certifications", label: "Certifications" },
  { href: "/skills", label: "Skills" },
  { href: "/education", label: "Education" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function NavBar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    if (menuOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="site-header sticky top-0 z-30 border-b border-subtle bg-background/95 backdrop-blur-sm print:hidden">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          className="whitespace-nowrap text-sm font-semibold tracking-wide"
        >
          {siteMetadata.name}
        </Link>

        <ul className="hidden items-center gap-x-5 text-sm lg:flex">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`underline-offset-4 transition-colors hover:underline focus-visible:underline ${
                    active ? "font-medium text-foreground underline" : "text-muted hover:text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
          <li>
            <Link
              href="/profile"
              aria-current={isActive("/profile") ? "page" : undefined}
              className="rounded-full border border-subtle px-3 py-1 text-xs uppercase tracking-widest text-foreground transition-colors hover:border-foreground"
            >
              Profile
            </Link>
          </li>
        </ul>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex items-center gap-2 rounded-full border border-subtle px-3.5 py-1.5 text-xs uppercase tracking-widest lg:hidden"
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>
        </button>
      </nav>

      {menuOpen ? (
        <div
          id="mobile-nav-menu"
          data-lenis-prevent
          className="max-h-[calc(100dvh-68px)] overflow-y-auto overscroll-contain border-t border-subtle bg-background px-4 py-5 sm:px-6 lg:hidden"
        >
          <ul className="flex flex-col gap-3 text-sm">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`block py-1 ${
                      active ? "font-semibold text-foreground" : "text-muted"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li className="border-t border-subtle pt-3">
              <Link
                href="/profile"
                onClick={() => setMenuOpen(false)}
                className="block py-1 font-medium text-foreground"
              >
                Recruiter Fast-Track Profile →
              </Link>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
