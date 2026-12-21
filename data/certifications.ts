import type { Certification } from "./types";

/**
 * Training completions, internship credentials, and volunteering
 * credentials. Intentionally avoids presenting training completions as
 * formal industry licensing or fabricating verification URLs/images.
 *
 * NOTE: Google Cloud credential ID `2025H2S10GENAI-SR300129` is kept
 * strictly in internal docs (docs/CONTENT_VERIFICATION.md) rather than
 * exposed publicly until confirmed for public verification.
 */
export const certifications: Certification[] = [
  {
    id: "gcp-genai-serverless",
    name: "Gen AI Academy 2.0 — Serverless Track",
    issuer: "Google Cloud",
    category: "training",
    date: "January 15, 2026",
    domain: "Serverless & Cloud-Native Engineering",
    competencies: [
      "Cloud Run",
      "Serverless Applications",
      "Cloud Storage",
      "Pub/Sub",
      "REST APIs",
      "Firebase",
      "Firestore",
      "Cloud Build",
    ],
    description:
      "Completed Google Cloud training track covering serverless deployment, managed persistence, event-driven messaging, and CI build workflows.",
    relatedProjectSlugs: ["neuroflow-ai", "weather-mcp-agent"],
  },
  {
    id: "gcp-genai-networking",
    name: "Gen AI Academy 2.0 — Networking Track",
    issuer: "Google Cloud",
    category: "training",
    date: "January 15, 2026",
    domain: "Cloud Networking & Security",
    competencies: [
      "Virtual Private Cloud (VPC)",
      "Compute Engine",
      "IAM Roles",
      "Secure Networking",
      "Kubernetes Application Deployment",
    ],
    description:
      "Completed Google Cloud training track focused on VPC fundamentals, Compute Engine networking, IAM access control, and introductory Kubernetes deployment.",
    relatedProjectSlugs: ["zoo-guide-agent"],
  },
  {
    id: "gcp-genai-apac",
    name: "Gen AI Academy — APAC Edition (Cohort 1)",
    issuer: "Google Cloud",
    category: "training",
    cohort: "Cohort 1",
    domain: "Generative AI & Multi-Agent Systems",
    competencies: ["Google ADK", "Gemini", "MCP", "Cloud Run", "Multi-Agent Systems"],
    description:
      "Graduated from Cohort 1 of the Google Cloud Gen AI Academy APAC Edition. Associated Top Builder recognition is documented under Achievements.",
    relatedProjectSlugs: ["neuroflow-ai"],
    relatedAchievementIds: ["gcp-apac-top-builder"],
  },
  {
    id: "orbitx-atal-yaan",
    name: "Research Internship Completion — Atal Yaan",
    issuer: "OrbitX India Aerospace",
    category: "internship",
    date: "October 2022",
    domain: "Aerospace Research Exposure",
    competencies: [
      "Reusable Launch Vehicle Concepts",
      "Propulsion Fundamentals",
      "Launch Mechanisms",
    ],
    description:
      "Internship completion credential associated with research exposure on Project Atal Yaan in Jaipur, India.",
  },
  {
    id: "avanti-fellows-mentorship",
    name: "Admission Mentorship & Volunteering Credential",
    issuer: "Avanti Fellows",
    category: "volunteering",
    domain: "Mentorship & Education Support",
    competencies: ["Student Mentorship", "Admission Guidance", "Communication"],
    description:
      "Volunteering credential recognizing admission mentorship support for Jawahar Navodaya Vidyalaya students.",
  },
];
