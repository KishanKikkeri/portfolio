import type { Achievement } from "./types";

/**
 * Verified and conservatively worded recognitions, competition outcomes,
 * speaking honors, academic milestones, technical validations, and sports
 * leadership. Local evaluations are explicitly separated from official
 * rankings or awards.
 */
export const achievements: Achievement[] = [
  {
    id: "gcp-apac-top-builder",
    title: "Google Cloud APAC Top Builder",
    category: "recognition",
    organization: "Google Cloud Gen AI Academy — APAC Edition",
    metric: "APAC Top Builder",
    description:
      "Recognized as a Top Builder across the Asia-Pacific Google Cloud region during the Google Cloud Gen AI Academy APAC Edition, associated with the NeuroFlow AI multi-agent productivity system.",
    relatedProjectSlugs: ["neuroflow-ai"],
    featured: true,
  },
  {
    id: "google-promptwars",
    title: "Google PromptWars — Main Challenge",
    category: "competition",
    organization: "Google PromptWars",
    metric: "98.83 / 100",
    description:
      "Reported topping the leaderboard while among the youngest participants with ThoughtGraph. Automated evaluation scored 98.83 / 100 overall (Security 100, Efficiency 100, Alignment 100, Testing 99, Accessibility 98, Code Quality 88) with 64 / 64 reported automated tests passing.",
    note: "Overall evaluation score is 98.83 / 100, not 100. Participant counts and competition scope are intentionally omitted.",
    relatedProjectSlugs: ["thoughtgraph"],
    featured: true,
  },
  {
    id: "debate-champion",
    title: "Two-Time Institute Debate Champion & Best Speaker",
    category: "speaking",
    organization: "Institute Debate Championships",
    metric: "2× Champion",
    description:
      "Earned two institute debate championships alongside Best Speaker recognitions, reflecting structured reasoning, argumentation, and public-speaking clarity under pressure.",
    featured: true,
  },
  {
    id: "orchestrate-local-validation",
    title: "Orchestrate — Deterministic Validation Suite",
    category: "technical",
    organization: "HackerRank Orchestrate (Dec 2026 Challenge)",
    metric: "500 / 500 local eval",
    description:
      "Completed local development and validation across 8 SQLite databases and 500 scored requests: 99 automated tests passed, 71 Python modules compiled, 500 deterministic evaluation cases passed with zero failures, and regenerated CSV outputs matched byte-for-byte with budget reconciliation.",
    note: "Local development and deterministic evaluation result only — not an official HackerRank competition score, ranking, prize, or confirmed submission status.",
    relatedProjectSlugs: ["orchestrate"],
    featured: true,
  },
  {
    id: "mun-russia",
    title: "Model United Nations — Delegate Representing Russia",
    category: "speaking",
    organization: "Model United Nations",
    description:
      "Participated in Model United Nations as a delegate representing Russia, building diplomatic negotiation, structured argumentation, and public-speaking experience.",
  },
  {
    id: "academic-perfect-scores",
    title: "Reported Perfect Scores in Core CS Coursework",
    category: "academic",
    organization: "IIIT Vadodara — International Campus Diu",
    description:
      "Previously reported perfect scores in Design and Analysis of Algorithms (DAA) and Object-Oriented Programming (OOP).",
    note: "Supporting academic transcript documentation is pending confirmation.",
  },
  {
    id: "sports-leadership",
    title: "Campus Team Captaincy & Multi-Sport Participation",
    category: "sports",
    organization: "IIIT Vadodara — International Campus Diu",
    description:
      "Campus team captaincy alongside active participation in cricket (bowling) and basketball (point guard).",
    featured: false,
  },
];

export function getFeaturedAchievements(): Achievement[] {
  return achievements.filter((item) => item.featured);
}
