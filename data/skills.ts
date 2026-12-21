import type { SkillCategory } from "./types";

/**
 * Evidence-oriented technical skills inventory.
 *
 * Strictly avoids arbitrary skill percentages, proficiency bars, or
 * fabricated years of experience. Every `projectSlugs` relationship is
 * supported by project evidence in data/projects.ts.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "ai-genai",
    name: "AI & Generative AI",
    description:
      "Multi-agent orchestration, retrieval-augmented generation, structured outputs, and standardized tool protocols.",
    skills: [
      {
        name: "LangGraph",
        usage: "project",
        projectSlugs: ["vision", "sherlock", "athena"],
      },
      {
        name: "Google ADK",
        usage: "project",
        projectSlugs: ["neuroflow-ai", "weather-mcp-agent"],
      },
      {
        name: "Gemini",
        usage: "project",
        projectSlugs: ["neuroflow-ai", "thoughtgraph", "athena", "weather-mcp-agent"],
      },
      {
        name: "Model Context Protocol (MCP)",
        usage: "project",
        projectSlugs: ["neuroflow-ai", "weather-mcp-agent"],
      },
      {
        name: "Multi-Agent Systems",
        usage: "project",
        projectSlugs: ["vision", "sherlock", "neuroflow-ai"],
      },
      {
        name: "Retrieval-Augmented Generation",
        usage: "project",
        projectSlugs: ["athena", "telegram-youtube-summarizer"],
      },
      {
        name: "Structured AI Outputs",
        usage: "project",
        projectSlugs: ["thoughtgraph", "vision"],
      },
      {
        name: "Prompt Engineering",
        usage: "project",
        projectSlugs: ["thoughtgraph", "athena", "telegram-youtube-summarizer"],
      },
      {
        name: "LLM Workflows & Orchestration",
        usage: "project",
        projectSlugs: ["vision", "sherlock", "neuroflow-ai", "athena"],
      },
      {
        name: "Vertex AI",
        usage: "project",
        projectSlugs: ["zoo-guide-agent"],
      },
      {
        name: "Document AI",
        usage: "learning",
        note: "Applied concepts in document-ingestion workflows; managed Document AI still exploratory.",
      },
    ],
  },
  {
    id: "programming",
    name: "Programming Languages",
    description:
      "Languages used across AI systems, full-stack web apps, databases, scientific simulation, and academic coursework.",
    skills: [
      {
        name: "Python",
        usage: "project",
        projectSlugs: [
          "vision",
          "sherlock",
          "orchestrate",
          "neuroflow-ai",
          "uhos",
          "athena",
          "emscope",
          "weather-mcp-agent",
          "zoo-guide-agent",
          "online-bidding-auction-system",
          "polar-twin",
          "crimegpt-core",
        ],
      },
      {
        name: "TypeScript",
        usage: "project",
        projectSlugs: ["thoughtgraph", "sherlock", "uhos", "telegram-youtube-summarizer"],
      },
      {
        name: "SQL",
        usage: "project",
        projectSlugs: ["vision", "orchestrate", "online-bidding-auction-system", "uhos"],
      },
      { name: "C++", usage: "academic", note: "Used in OOP and systems coursework." },
      { name: "C", usage: "academic", note: "Core systems programming foundation." },
      { name: "Assembly", usage: "academic", note: "Computer architecture coursework." },
      { name: "MATLAB", usage: "academic", note: "Numerical and engineering coursework." },
      { name: "Verilog", usage: "academic", note: "Digital logic / computer architecture." },
    ],
  },
  {
    id: "application-engineering",
    name: "Application Engineering",
    description:
      "Backend APIs, real-time bidirectional communication, typed schemas, and modern React/Next.js interfaces.",
    skills: [
      {
        name: "FastAPI",
        usage: "project",
        projectSlugs: ["sherlock", "uhos", "neuroflow-ai", "athena", "weather-mcp-agent", "crimegpt-core"],
      },
      {
        name: "Next.js",
        usage: "project",
        projectSlugs: ["thoughtgraph", "uhos"],
      },
      {
        name: "React",
        usage: "project",
        projectSlugs: ["sherlock", "thoughtgraph", "uhos", "athena", "online-bidding-auction-system", "crimegpt-core"],
      },
      {
        name: "WebSockets",
        usage: "project",
        projectSlugs: ["vision", "sherlock", "uhos"],
      },
      {
        name: "Pydantic",
        usage: "project",
        projectSlugs: ["sherlock"],
      },
      {
        name: "SQLAlchemy",
        usage: "project",
        projectSlugs: ["sherlock", "uhos"],
      },
      {
        name: "Node.js",
        usage: "project",
        projectSlugs: ["telegram-youtube-summarizer"],
      },
      {
        name: "REST APIs",
        usage: "project",
        projectSlugs: ["sherlock", "uhos", "neuroflow-ai", "athena", "telegram-youtube-summarizer"],
      },
    ],
  },
  {
    id: "databases-data",
    name: "Databases & Data Systems",
    description:
      "Relational modeling, graph intelligence backends, document stores, and point-in-time analytical datasets.",
    skills: [
      {
        name: "PostgreSQL",
        usage: "project",
        projectSlugs: ["vision", "uhos", "sherlock"],
      },
      {
        name: "SQLite",
        usage: "project",
        projectSlugs: ["orchestrate", "sherlock"],
      },
      {
        name: "MySQL",
        usage: "project",
        projectSlugs: ["online-bidding-auction-system"],
      },
      {
        name: "Firestore",
        usage: "project",
        projectSlugs: ["neuroflow-ai"],
      },
      {
        name: "Neo4j",
        usage: "project",
        note: "Optional graph backend in SHERLOCK; evaluated and deferred for V1 in VISION.",
        projectSlugs: ["sherlock"],
      },
      {
        name: "NetworkX",
        usage: "project",
        projectSlugs: ["sherlock"],
      },
      {
        name: "MongoDB",
        usage: "learning",
        note: "Exposure to document data modeling outside primary flagship repos.",
      },
    ],
  },
  {
    id: "cloud-infrastructure",
    name: "Cloud & Infrastructure",
    description:
      "Containerization, serverless deployment, asynchronous messaging, and developer workflow foundations.",
    skills: [
      {
        name: "Google Cloud Platform",
        usage: "project",
        projectSlugs: ["neuroflow-ai", "weather-mcp-agent", "zoo-guide-agent"],
      },
      {
        name: "Cloud Run",
        usage: "project",
        projectSlugs: ["neuroflow-ai", "weather-mcp-agent"],
      },
      {
        name: "Docker",
        usage: "project",
        projectSlugs: ["vision", "sherlock", "neuroflow-ai"],
      },
      {
        name: "Docker Compose",
        usage: "project",
        projectSlugs: ["vision", "uhos", "polar-twin"],
      },
      {
        name: "NATS JetStream",
        usage: "project",
        note: "Messaging bus in VISION V1 architecture.",
        projectSlugs: ["vision"],
      },
      {
        name: "Git & GitHub",
        usage: "project",
      },
      {
        name: "CI/CD Fundamentals",
        usage: "project",
        projectSlugs: ["vision"],
      },
      {
        name: "Linux",
        usage: "academic",
        note: "Command-line development and security lab practice.",
      },
    ],
  },
  {
    id: "core-cs",
    name: "Core Computer Science",
    description:
      "Academic foundation anchoring practical engineering and architecture decisions.",
    skills: [
      { name: "Data Structures and Algorithms", usage: "academic" },
      { name: "Database Management Systems", usage: "academic", projectSlugs: ["online-bidding-auction-system", "vision", "orchestrate"] },
      { name: "Operating Systems", usage: "academic" },
      { name: "Computer Networks", usage: "academic" },
      { name: "Object-Oriented Programming", usage: "academic" },
      { name: "Software Architecture", usage: "project", projectSlugs: ["vision", "sherlock", "uhos", "neuroflow-ai"] },
    ],
  },
  {
    id: "security-networking",
    name: "Security & Networking Exposure",
    description:
      "Foundational security tooling and secure cloud networking exposure from labs and coursework.",
    skills: [
      { name: "Secure Networking Fundamentals", usage: "academic" },
      { name: "Nmap", usage: "learning", note: "Lab and practice exposure." },
      { name: "Wireshark", usage: "learning", note: "Packet inspection lab exposure." },
      { name: "Metasploit", usage: "learning", note: "Controlled practice-environment exposure." },
    ],
  },
  {
    id: "ongoing-learning",
    name: "Ongoing Learning & Exploration",
    description:
      "Technologies intentionally categorized as developing exposure rather than production expertise.",
    skills: [
      {
        name: "Kubernetes",
        usage: "learning",
        note: "Introductory training exposure (GCP Networking Track); deferred from VISION V1 in favor of Docker Compose.",
      },
      {
        name: "Helm & Observability Stacks",
        usage: "learning",
        note: "Scaffolding present in VISION deploy/ and docker/ configs.",
        projectSlugs: ["vision"],
      },
    ],
  },
];

export function getAllProjectTechLinks(): Map<string, string[]> {
  const map = new Map<string, string[]>();
  for (const cat of skillCategories) {
    for (const skill of cat.skills) {
      if (skill.projectSlugs?.length) {
        map.set(skill.name.toLowerCase(), skill.projectSlugs);
      }
    }
  }
  return map;
}
