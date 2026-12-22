import type { SiteMetadata } from "./types";

/**
 * Core professional identity sourced directly from the approved portfolio
 * directive. `siteUrl` stays environment-driven until a custom production
 * domain is configured (Phase 7).
 */
export const siteMetadata: SiteMetadata = {
  name: "KISHAN N PRASAD",
  role: "AI & Software Engineering",
  tagline: "Intelligent Systems · Multi-Agent Architectures · Backend Engineering",
  description:
    "Portfolio of KISHAN N PRASAD — AI and software engineering projects, multi-agent systems, technical architecture, leadership, and verified credentials.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  institution: "Indian Institute of Information Technology Vadodara — International Campus Diu",
  degree: "B.Tech in Computer Science and Engineering",
  graduationPeriod: "2024–2028",
  githubUrl: "https://github.com/KishanKikkeri",
};
