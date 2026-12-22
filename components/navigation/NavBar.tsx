"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { siteMetadata } from "@/data/site";

const routes = [
  ["/", "Home"],
  ["/projects", "Projects"],
  ["/experience", "Experience"],
  ["/about", "About"],
  ["/skills", "Skills"],
  ["/achievements", "Achievements"],
  ["/certifications", "Certifications"],
  ["/education", "Education"],
  ["/profile", "Recruiter profile"],
  ["/resume", "Résumé"],
  ["/contact", "Contact"],
] as const;

export function NavBar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const head = useRef<HTMLElement>(null);
  useEffect(() => {
    const bar = head.current;
    function scroll() {
      bar?.classList.toggle("scrolled", window.scrollY > 30);
      const range = document.documentElement.scrollHeight - innerHeight;
      bar?.style.setProperty(
        "--progress",
        String(range > 0 ? scrollY / range : 0),
      );
    }
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, [path]);
  useEffect(() => {
    if (!open) return;
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    function outside(e: Event) {
      if (e.target instanceof Node && !head.current?.contains(e.target))
        setOpen(false);
    }
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);
  function item([url, name]: (typeof routes)[number], i: number) {
    const active = path === url || path.startsWith(url + "/");
    return (
      <Link
        key={url}
        href={url}
        onClick={() => setOpen(false)}
        aria-current={active ? "page" : undefined}
      >
        <small> {String(i + 1).padStart(2, "0")} </small>
        {name}
      </Link>
    );
  }
  return (
    <header
      ref={head}
      className="site-header print:hidden"
      data-home={path === "/"}
      data-open={open}
    >
      <nav aria-label="Primary" className="topbar">
        <Link
          href="/"
          aria-label={"KNP — " + siteMetadata.name + " home"}
          className="brand"
          onClick={() => setOpen(false)}
        >
          <svg
            viewBox="0 0 42 36"
            width="39"
            height="36"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M1 34 10 2h7L8 34zm11-15L32 2h9L21 19l11 15h-9z" />
          </svg>
          <span>KNP</span>
        </Link>
        <div className="nav-center">{routes.slice(0, 4).map(item)}</div>
        <div className="nav-right">
          <Link
            className="contact-pill"
            href="/contact"
            onClick={() => setOpen(false)}
          >
            Let’s talk{" "}
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M2 14 14 2M3 2h11v11" />
            </svg>
          </Link>
          <button
            ref={toggle}
            type="button"
            className="menu-button"
            aria-expanded={open}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-controls={open ? "menu" : undefined}
            onClick={() => setOpen(!open)}
          >
            <i />
            <i />
          </button>
        </div>
      </nav>
      {open && (
        <div id="menu" data-lenis-prevent>
          {routes.map(item)}
        </div>
      )}
      <div className="progress" />
    </header>
  );
}
