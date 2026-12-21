export interface RepoSnapshot {
  slug: string;
  repoName: string;
  url: string;
  language: string | null;
  trackedFiles?: number;
  updatedAt: string;
  homepage?: string | null;
  description?: string | null;
  source: "snapshot" | "live";
}

export const GITHUB_SNAPSHOT_DATE = "2026-12-21";

/**
 * Curated, verified static snapshot captured directly from the public GitHub
 * API during Phase 5 repository discovery. Ensures the portfolio never fails
 * or depends on live GitHub API availability or rate limits.
 */
export const GITHUB_REPO_SNAPSHOTS: Record<string, RepoSnapshot> = {
  vision: {
    slug: "vision",
    repoName: "VISION_Virtual-Intelligent-Software-Innovation-Orchestration-Network",
    url: "https://github.com/KishanKikkeri/VISION_Virtual-Intelligent-Software-Innovation-Orchestration-Network",
    language: "Python",
    trackedFiles: 706,
    updatedAt: "2026-10-10",
    source: "snapshot",
  },
  sherlock: {
    slug: "sherlock",
    repoName: "SHERLOCK",
    url: "https://github.com/KishanKikkeri/SHERLOCK",
    language: "Python",
    trackedFiles: 537,
    updatedAt: "2026-09-26",
    source: "snapshot",
  },
  thoughtgraph: {
    slug: "thoughtgraph",
    repoName: "ThoughtGraph",
    url: "https://github.com/KishanKikkeri/ThoughtGraph",
    language: "TypeScript",
    trackedFiles: 60,
    updatedAt: "2026-09-26",
    homepage: "https://thought-graph-eight.vercel.app",
    source: "snapshot",
  },
  "neuroflow-ai": {
    slug: "neuroflow-ai",
    repoName: "Neuroflow-AI",
    url: "https://github.com/KishanKikkeri/Neuroflow-AI",
    language: "Python",
    trackedFiles: 27,
    updatedAt: "2026-09-26",
    source: "snapshot",
  },
  uhos: {
    slug: "uhos",
    repoName: "UHOS-Unified-Healthcare-Operating-System",
    url: "https://github.com/KishanKikkeri/UHOS-Unified-Healthcare-Operating-System",
    language: "TypeScript",
    trackedFiles: 216,
    updatedAt: "2026-09-26",
    homepage: "https://uhos-unified-healthcare-operating-s.vercel.app",
    source: "snapshot",
  },
  athena: {
    slug: "athena",
    repoName: "Athena-AI-Study-Intelligence-System",
    url: "https://github.com/KishanKikkeri/Athena-AI-Study-Intelligence-System",
    language: "JavaScript",
    trackedFiles: 55,
    updatedAt: "2026-09-26",
    source: "snapshot",
  },
  "telegram-youtube-summarizer": {
    slug: "telegram-youtube-summarizer",
    repoName: "Telegram-Youtube-Summarizer",
    url: "https://github.com/KishanKikkeri/Telegram-Youtube-Summarizer",
    language: "TypeScript",
    trackedFiles: 14,
    updatedAt: "2026-09-26",
    source: "snapshot",
  },
  "online-bidding-auction-system": {
    slug: "online-bidding-auction-system",
    repoName: "Auction-and-Bidding-System",
    url: "https://github.com/KishanKikkeri/Auction-and-Bidding-System",
    language: "JavaScript",
    trackedFiles: 143,
    updatedAt: "2026-09-26",
    source: "snapshot",
  },
  emscope: {
    slug: "emscope",
    repoName: "EMScope-Electromagnetic-Subsurface-Imaging-Simulator",
    url: "https://github.com/KishanKikkeri/EMScope-Electromagnetic-Subsurface-Imaging-Simulator",
    language: "Python",
    trackedFiles: 33,
    updatedAt: "2026-09-26",
    source: "snapshot",
  },
  "polar-twin": {
    slug: "polar-twin",
    repoName: "Polar-Twin",
    url: "https://github.com/KishanKikkeri/Polar-Twin",
    language: "JavaScript",
    trackedFiles: 244,
    updatedAt: "2026-10-07",
    homepage: "https://polar-twin-three.vercel.app",
    source: "snapshot",
  },
  "crimegpt-core": {
    slug: "crimegpt-core",
    repoName: "CrimeGPT-Core",
    url: "https://github.com/KishanKikkeri/CrimeGPT-Core",
    language: "Python",
    trackedFiles: 126,
    updatedAt: "2026-09-26",
    source: "snapshot",
  },
  "weather-mcp-agent": {
    slug: "weather-mcp-agent",
    repoName: "Weather-MCP-Agent",
    url: "https://github.com/KishanKikkeri/Weather-MCP-Agent",
    language: "Python",
    trackedFiles: 7,
    updatedAt: "2026-09-26",
    source: "snapshot",
  },
  "zoo-guide-agent": {
    slug: "zoo-guide-agent",
    repoName: "Zoo-Guide-Agent",
    url: "https://github.com/KishanKikkeri/Zoo-Guide-Agent",
    language: "Python",
    trackedFiles: 8,
    updatedAt: "2026-09-26",
    source: "snapshot",
  },
};
