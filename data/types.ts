/**
 * Shared content types for the portfolio.
 *
 * Single source of truth for all content categories rendered across the
 * site. Every optional field is omitted when unconfirmed or unavailable
 * so components adapt cleanly without empty sections or fabricated data.
 */

export interface ExternalLink {
  label: string;
  url: string;
}

export interface ProjectLinks {
  github?: string;
  liveDemo?: string;
  caseStudy?: string;
  other?: ExternalLink[];
}

export type ProjectStatus =
  | "concept"
  | "in-development"
  | "prototype"
  | "shipped"
  | "archived";

export type ProjectCategory =
  | "ai-agents"
  | "full-stack"
  | "data-databases"
  | "cloud-infrastructure"
  | "scientific-computing"
  | "automation";

export const PROJECT_CATEGORY_LABELS: Record<ProjectCategory, string> = {
  "ai-agents": "AI & Multi-Agent Systems",
  "full-stack": "Full-Stack Engineering",
  "data-databases": "Data & Database Engineering",
  "cloud-infrastructure": "Cloud & Infrastructure",
  "scientific-computing": "Scientific Computing",
  automation: "Automation",
};

export interface ArchitectureLayer {
  id: string;
  label: string;
  nodes: {
    title: string;
    subtitle?: string;
  }[];
}

export interface ArchitectureDiagram {
  title: string;
  caption?: string;
  direction?: "vertical" | "horizontal";
  layers: ArchitectureLayer[];
}

export interface ProjectEvaluationMetric {
  label: string;
  score: string;
  detail?: string;
}

export interface ProjectComponentStatus {
  component: string;
  status: "implemented" | "in-progress" | "designed" | "deferred";
  note?: string;
}

export interface Project {
  /** URL-safe unique identifier, used for /projects/[slug] */
  slug: string;
  /** Short display name, e.g. "VISION" */
  name: string;
  /** Optional expanded formal name */
  fullName?: string;
  /** One-line positioning shown on cards/previews */
  tagline: string;
  /** Longer summary for the project detail page */
  summary: string;
  /** Archive filtering category */
  category: ProjectCategory;
  /** Coarse-grained, honest status label */
  status?: ProjectStatus;
  /** Distinguishes deep technical case studies from concise entries */
  detailLevel: "case-study" | "concise";
  /** The real problem this project addresses */
  problem?: string;
  /** Why the project exists / motivation */
  motivation?: string;
  /** How the problem is approached/solved */
  approach?: string;
  /** Key verified capabilities/features */
  features?: string[];
  /** High-level system architecture description */
  architecture?: string;
  /** Optional structured architecture visualization rendered as responsive SVG/DOM */
  architectureDiagram?: ArchitectureDiagram;
  /** Technologies verified or supplied */
  techStack: string[];
  /** Structured agent hierarchy/orchestration summary */
  agentArchitecture?: string;
  /** AI/agent execution flow description */
  aiFlow?: string;
  /** Notable engineering decisions and trade-offs */
  keyDecisions?: string[];
  /** Honest component-level implementation breakdown */
  implementationStatus?: ProjectComponentStatus[];
  /** Real challenges encountered */
  challenges?: string[];
  /** Testing details (unit, integration, deterministic checks) */
  testing?: string[];
  /** Structured evaluation/benchmark metrics with honest provenance */
  evaluation?: ProjectEvaluationMetric[];
  /** Optional disclaimer clarifying local/reported evaluation context */
  evaluationNote?: string;
  /** Real, truthful outcome or current state */
  outcome?: string;
  /** Lessons learned */
  lessons?: string[];
  /** Screenshot/demo asset paths (omitted when unavailable) */
  media?: string[];
  links: ProjectLinks;
  /** Related project slugs for internal cross-linking */
  relatedSlugs?: string[];
  /** Associated achievement IDs */
  relatedAchievementIds?: string[];
  /** Whether this project appears in the homepage's Selected Systems preview */
  featured: boolean;
}

export type ExperienceType =
  | "leadership"
  | "committee"
  | "internship"
  | "volunteering";

export const EXPERIENCE_TYPE_LABELS: Record<ExperienceType, string> = {
  leadership: "Institutional Leadership",
  committee: "Committee Membership",
  internship: "Research Internship",
  volunteering: "Volunteering & Mentorship",
};

export interface ExperienceItem {
  id: string;
  type: ExperienceType;
  role: string;
  organization: string;
  location?: string;
  /** Optional — never force a fake date when unconfirmed */
  startDate?: string;
  endDate?: string;
  current?: boolean;
  summary: string;
  responsibilities?: string[];
  relatedProjectSlugs?: string[];
  relatedCertificationIds?: string[];
}

export type AchievementCategory =
  | "recognition"
  | "competition"
  | "speaking"
  | "academic"
  | "technical"
  | "sports"
  | "other";

export const ACHIEVEMENT_CATEGORY_LABELS: Record<AchievementCategory, string> = {
  recognition: "Recognition",
  competition: "Competition",
  speaking: "Public Speaking & Debate",
  academic: "Academic",
  technical: "Technical Evaluation",
  sports: "Sports & Leadership",
  other: "Other",
};

export interface Achievement {
  id: string;
  title: string;
  category: AchievementCategory;
  organization?: string;
  date?: string;
  metric?: string;
  description: string;
  note?: string;
  link?: string;
  relatedProjectSlugs?: string[];
  featured?: boolean;
}

export type CertificationCategory =
  | "training"
  | "internship"
  | "volunteering"
  | "certification";

export const CERTIFICATION_CATEGORY_LABELS: Record<
  CertificationCategory,
  string
> = {
  training: "Cloud & Technical Training",
  internship: "Internship Credential",
  volunteering: "Volunteering Credential",
  certification: "Certification",
};

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  category: CertificationCategory;
  date?: string;
  cohort?: string;
  domain: string;
  competencies?: string[];
  credentialUrl?: string;
  description?: string;
  relatedProjectSlugs?: string[];
  relatedAchievementIds?: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  discipline: string;
  period: string;
  location?: string;
  status: string;
  description?: string;
  coursework: string[];
  highlights?: string[];
  relatedSkillCategoryIds?: string[];
}

export type SkillUsage = "project" | "academic" | "learning";

export const SKILL_USAGE_LABELS: Record<SkillUsage, string> = {
  project: "Project Usage",
  academic: "Academic Foundation",
  learning: "Ongoing Learning",
};

export interface SkillItem {
  name: string;
  usage: SkillUsage;
  note?: string;
  projectSlugs?: string[];
}

export interface SkillCategory {
  id: string;
  name: string;
  description: string;
  skills: SkillItem[];
}

export type SocialPlatform =
  | "github"
  | "linkedin"
  | "instagram"
  | "email"
  | "phone"
  | "whatsapp"
  | "resume"
  | "other";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  url: string;
}

export interface SiteMetadata {
  name: string;
  role: string;
  tagline: string;
  description: string;
  siteUrl: string;
  institution: string;
  degree: string;
  graduationPeriod: string;
  githubUrl: string;
}
