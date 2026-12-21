import type { Project, ProjectCategory } from "./types";

/**
 * Single source of truth for all portfolio projects.
 *
 * Every GitHub URL, live deployment URL, technology, and repository metric
 * was either explicitly supplied in the approved directive or directly
 * verified from public repositories under https://github.com/KishanKikkeri.
 * Unverified or inaccessible projects (e.g. ENTITY, HTTP 404) are retained
 * in docs/CONTENT_VERIFICATION.md instead of being fabricated here.
 */
export const projects: Project[] = [
  {
    slug: "vision",
    name: "VISION",
    fullName: "Virtual Intelligent Software Innovation Orchestration Network",
    tagline:
      "Multi-service AI software engineering orchestration platform with durable LangGraph workflows and human approval gates",
    summary:
      "VISION is a large-scale AI-assisted software engineering orchestration platform designed to coordinate specialized AI agents across the software development lifecycle — spanning product specification, architecture, repository management, engineering, QA, security, DevOps, and monitoring under structured oversight.",
    category: "ai-agents",
    status: "in-development",
    detailLevel: "case-study",
    problem:
      "Single-prompt coding assistants struggle to sustain architectural consistency, auditability, cost control, and safe human oversight across multi-stage software delivery. VISION explores how specialized services and durable workflow graphs can coordinate lifecycle responsibilities explicitly rather than hiding them inside one monolithic prompt.",
    motivation:
      "Built to investigate production-style systems design for autonomous software engineering: hierarchical delegation, explicit failure paths, persistent state, token accounting, and approval checkpoints before consequential actions proceed.",
    approach:
      "A centralized manager service orchestrates specialized domain services across structured lifecycle stages. Rather than granting unrestricted autonomy, the platform enforces human-in-the-loop approval gates, maintains an append-only audit trail, tracks token usage in a dedicated ledger, and models artifacts in a centralized registry.",
    features: [
      "Hierarchical multi-agent orchestration via a centralized manager service",
      "Documented V1 architecture: 8 service specifications, 38 PostgreSQL tables across 10 domains, and 11 LangGraph workflow definitions",
      "Repository evolution containing 12 service directories under services/ (including docs, integration, monitoring, and incident_response)",
      "Human-in-the-loop approval gates and explicit failure/retry paths",
      "Token ledger for cost visibility and audit event tracking",
      "Artifact registry and real-time status streaming via WebSockets",
      "Alembic database migrations, Docker Compose local stack, Prometheus/Grafana configs, and CI workflows",
    ],
    architecture:
      "The documented V1 architecture specifies 8 core services backed by a single PostgreSQL schema (38 tables across 10 domains) using recursive CTEs for hierarchical data, NATS JetStream for asynchronous messaging, WebSockets for real-time updates, and Docker Compose for local orchestration. The repository has since expanded to 12 service directories alongside Alembic migrations, Helm/Kubernetes manifests reserved for future scaling, Prometheus/Grafana observability configurations, and a `tests/` suite of 27 entries.",
    architectureDiagram: {
      title: "VISION — Hierarchical Orchestration Architecture",
      caption:
        "Conceptual view of the documented V1 service topology and orchestration backbone (mix of implemented and evolving components).",
      layers: [
        {
          id: "control",
          label: "Control & Oversight",
          nodes: [
            { title: "Manager Service", subtitle: "Delegation & Lifecycle" },
            { title: "Approval Gates", subtitle: "Human-in-the-Loop" },
            { title: "WebSocket Gateway", subtitle: "Real-Time Updates" },
          ],
        },
        {
          id: "workflows",
          label: "Orchestration Layer",
          nodes: [
            { title: "LangGraph Workflows", subtitle: "11 V1 Workflow Specs" },
            { title: "NATS JetStream", subtitle: "Async Messaging Bus" },
          ],
        },
        {
          id: "services",
          label: "Domain Services (8 V1 specs · 12 repo dirs)",
          nodes: [
            { title: "Product & Docs" },
            { title: "Architecture" },
            { title: "Repository" },
            { title: "Engineering" },
            { title: "QA & Security", subtitle: "Parallel Design" },
            { title: "DevOps & Monitoring" },
          ],
        },
        {
          id: "data",
          label: "Persistence & Governance",
          nodes: [
            { title: "PostgreSQL", subtitle: "38 Tables · 10 Domains · Recursive CTEs" },
            { title: "Token Ledger", subtitle: "Cost Accounting" },
            { title: "Audit & Artifact Registry", subtitle: "Traceability" },
          ],
        },
      ],
    },
    agentArchitecture:
      "Centralized manager orchestration delegates scoped tasks to specialized service agents (product, architecture, repository, engineering, QA, security, DevOps, and monitoring) rather than letting one generalist agent own every domain. QA and security workflows are structured to run in parallel where appropriate, with durable workflow state and hierarchical approvals gating progression.",
    aiFlow:
      "User objectives enter through the manager lifecycle, progress through LangGraph state machines with explicit failure transitions, record token consumption and artifacts at each step, and pause at approval gates before downstream repository or deployment actions execute.",
    techStack: [
      "Python",
      "LangGraph",
      "PostgreSQL",
      "NATS JetStream",
      "WebSockets",
      "Docker",
      "Docker Compose",
      "Alembic",
      "Prometheus",
      "Grafana",
      "CI/CD",
    ],
    keyDecisions: [
      "Selected PostgreSQL recursive CTEs over introducing Neo4j in V1, keeping graph-like hierarchy queries inside one primary relational database.",
      "Deferred Kubernetes in favor of a Docker Compose baseline for V1 local orchestration (Helm/Kubernetes manifests exist in deploy/ as forward-looking scaffolding).",
      "Deferred Keycloak from the initial V1 architecture to keep early operational complexity manageable.",
      "Scoped the Manager service strictly to orchestration and delegation rather than implementing every domain concern directly.",
      "Designed QA and security workflows to run in parallel where dependencies allow, improving feedback throughput.",
      "Qwen3-Coder-30B-A3B has been evaluated as an intended model direction; full integration is not claimed as complete.",
    ],
    implementationStatus: [
      {
        component: "LLM Provider & Core Infrastructure",
        status: "implemented",
        note: "Core config, contracts, LLM abstraction, and runtime modules present under core/.",
      },
      {
        component: "Product, Architecture, Repository, Engineering & DevOps Services",
        status: "in-progress",
        note: "Previously documented development milestones with active service directories in repo.",
      },
      {
        component: "QA, Security, Monitoring, Incident Response & Integration Services",
        status: "in-progress",
        note: "Present in services/ directory; evolving beyond the original 8-service V1 specification.",
      },
      {
        component: "V1 Specifications (8 Services, 38 Tables, 11 LangGraph Workflows)",
        status: "designed",
        note: "Documented under docs/AASC_* and docs/workflows/.",
      },
      {
        component: "Kubernetes, Keycloak & Qwen3-Coder-30B-A3B Model Direction",
        status: "deferred",
        note: "Intentionally deferred from V1 baseline or pending full integration verification.",
      },
    ],
    challenges: [
      "Balancing ambitious multi-service lifecycle automation against realistic V1 operational complexity.",
      "Maintaining coherent schemas, workflow definitions, and auditability across evolving service boundaries.",
      "Designing durable state transitions and human approval gates without losing real-time observability.",
    ],
    testing: [
      "Repository contains a tests/ directory (27 entries), benchmarks/ runner, and GitHub Actions workflows (ci.yml and workflow-validation.yml).",
      "Note: repository README was empty at audit time; individual service maturity varies across milestones.",
    ],
    outcome:
      "Active, evolving architecture and implementation repository (706 tracked files) demonstrating deep systems design across relational modeling, durable LangGraph workflows, cost governance, and multi-service orchestration. Not represented as a production-ready autonomous company.",
    links: {
      github:
        "https://github.com/KishanKikkeri/VISION_Virtual-Intelligent-Software-Innovation-Orchestration-Network",
    },
    relatedSlugs: ["sherlock", "neuroflow-ai", "orchestrate"],
    featured: true,
  },
  {
    slug: "sherlock",
    name: "SHERLOCK",
    fullName: "Crime Intelligence Command Center",
    tagline:
      "Hierarchical multi-agent crime intelligence platform combining graph analytics, explainable findings, and bilingual voice/text interaction",
    summary:
      "SHERLOCK is an AI-assisted investigation exploration platform that transforms structured crime records into a queryable intelligence graph and coordinates specialized investigation agents through a conversational English and Kannada interface. Demonstrated with synthetic/reference datasets — not deployed by law enforcement.",
    category: "ai-agents",
    status: "in-development",
    detailLevel: "case-study",
    problem:
      "Investigation information is routinely fragmented across structured records, entity relationships, financial transactions, timelines, and conversation logs — forcing analysts to cross-reference disconnected tools instead of exploring one coherent intelligence graph.",
    motivation:
      "Designed to explore how hierarchical multi-agent reasoning, graph traversal, and explicit evidence-validation gates can support explainable, auditable data exploration while keeping humans in control of every conclusion.",
    approach:
      "Ingests structured synthetic/reference case records into a graph-backed data model (NetworkX by default for zero-setup operation, Neo4j optional) alongside relational persistence (SQLite or PostgreSQL). A Chief Investigation Officer orchestrator routes queries across specialist agents through LangGraph and surfaces findings in a React 19 command-center UI over WebSockets and SSE.",
    features: [
      "Hierarchical multi-agent orchestration led by a Chief Investigation Officer agent",
      "Dual graph backend: NetworkX (zero-setup default) or optional Neo4j with Graph Data Science",
      "Real-time WebSocket and Server-Sent Events streaming to a React 19 + TypeScript frontend",
      "Bilingual English and Kannada interface with voice and text interaction support",
      "Evidence Validation Agent acting as a verification gate before findings reach reports",
      "Deterministic template fallback when no external LLM API key is configured",
      "PDF report export via ReportLab, JWT auth, RBAC, and slowapi rate limiting",
    ],
    architecture:
      "Async FastAPI backend exposing REST, WebSocket, and SSE endpoints, backed by SQLAlchemy (SQLite default / PostgreSQL optional) and graph analytics (NetworkX / Neo4j). The frontend uses React 19, strict TypeScript, Vite, Tailwind CSS v4, Zustand, and TanStack React Query. Containerized with Docker.",
    architectureDiagram: {
      title: "SHERLOCK — Intelligence Graph & Multi-Agent Flow",
      caption:
        "Simplified view of the verified backend/frontend stack and hierarchical agent architecture.",
      layers: [
        {
          id: "ui",
          label: "Command Center Interface",
          nodes: [
            { title: "React 19 + TypeScript", subtitle: "Zustand · React Query" },
            { title: "Voice & Text (EN / KN)", subtitle: "Conversational Queries" },
          ],
        },
        {
          id: "api",
          label: "Async API Layer",
          nodes: [
            { title: "FastAPI", subtitle: "REST · WebSockets · SSE" },
            { title: "Auth & Governance", subtitle: "JWT · RBAC · Rate Limiting" },
          ],
        },
        {
          id: "agents",
          label: "LangGraph Agent Hierarchy",
          nodes: [
            { title: "Chief Investigation Officer", subtitle: "Orchestrator & Synthesizer" },
            { title: "Specialist Agents", subtitle: "Network · Financial · Pattern · Timeline · Entity · Behavioral · ..." },
            { title: "Evidence Validation Gate", subtitle: "Accept / Reject Findings" },
          ],
        },
        {
          id: "data",
          label: "Data & Graph Layer",
          nodes: [
            { title: "NetworkX / Neo4j", subtitle: "Intelligence Graph" },
            { title: "SQLAlchemy", subtitle: "SQLite (default) / PostgreSQL" },
            { title: "ReportLab", subtitle: "PDF Export" },
          ],
        },
      ],
    },
    agentArchitecture:
      "Originally documented with 1 chief orchestrator and 13 specialist agents (14 total). Repository inspection confirms the Chief Investigation Officer orchestrating an expanded catalog of specialist agent modules under backend/agents/ — including Crime Records, Network Analysis, Financial Intelligence, Pattern & MO, Prevention, Evidence Validation, Entity Resolution, Behavioral, Sociological, Case, Decision Support, Timeline, Weapon, and Officer Intelligence.",
    aiFlow:
      "User queries enter the async API, are parsed into structured investigation intents, routed through LangGraph to relevant specialist agents querying the intelligence graph and relational store, passed through the Evidence Validation Agent, and streamed back with deterministic fallback support if the optional Claude API is unset.",
    techStack: [
      "Python",
      "FastAPI",
      "Pydantic",
      "LangGraph",
      "NetworkX",
      "Neo4j",
      "SQLAlchemy",
      "SQLite",
      "PostgreSQL",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "WebSockets",
      "Docker",
      "pytest",
    ],
    keyDecisions: [
      "Supported NetworkX as the zero-setup default graph engine alongside optional Neo4j so the platform remains runnable without external graph infrastructure.",
      "Paired SQLite defaults with PostgreSQL compatibility via SQLAlchemy for flexible local development and deployment.",
      "Built deterministic template fallbacks alongside optional Anthropic Claude API narrative generation so core flows work without external API dependencies.",
      "Included an explicit Evidence Validation Agent to vet findings before synthesis rather than passing raw intermediate outputs directly to the user.",
    ],
    challenges: [
      "During development, conversation data loaded successfully while investigation record data failed to populate consistently — requiring tracing across the two separate backend/frontend data paths.",
      "Coordinating structured investigation records, graph traversal results, and streaming conversational state within a single responsive interface.",
    ],
    testing: [
      "Repository includes 14 pytest/test files using FastAPI TestClient.",
    ],
    outcome:
      "Substantial multi-agent full-stack engineering repository (537 tracked files). All demonstrations use synthetic or reference records; no claim of law enforcement, government, or real-world investigative deployment is made.",
    links: {
      github: "https://github.com/KishanKikkeri/SHERLOCK",
    },
    relatedSlugs: ["crimegpt-core", "vision", "neuroflow-ai"],
    featured: true,
  },
  {
    slug: "thoughtgraph",
    name: "ThoughtGraph",
    tagline:
      "AI pattern-discovery and journaling companion built for Google PromptWars — 98.83 / 100 automated evaluation",
    summary:
      "ThoughtGraph analyzes student journal entries to surface recurring stress patterns, emotional triggers, and actionable next steps during high-stakes exam preparation. Built with Next.js, TypeScript, Gemini 2.5 Flash, and automated Vitest coverage for the Google PromptWars main challenge. Not a medical diagnostic or treatment system.",
    category: "full-stack",
    status: "shipped",
    detailLevel: "case-study",
    problem:
      "High-stakes exam students (JEE, NEET, UPSC, CAT, GATE, CUET) often track moods superficially without seeing the recurring triggers and behavioral loops driving burnout over time.",
    motivation:
      "Developed for the Google PromptWars main challenge to move beyond generic journaling toward evidence-backed pattern discovery grounded strictly in a user's own entry history.",
    approach:
      "Combines structured journal check-ins with Gemini 2.5 Flash (accessed via OpenRouter in the current repository) to emit schema-validated JSON insights: Stress DNA, Invisible Enemy patterns, an emotional timeline, personalized action cards, and a context-aware companion chat backed by local storage.",
    features: [
      "Structured daily check-in and entry history",
      "Stress DNA and Invisible Enemy recurring-pattern cards",
      "Chronological emotional timeline visualization",
      "Personalized, structured action generation",
      "Context-aware companion chat grounded in journal entries",
      "Dedicated safety guardrail utilities (src/lib/safety.ts)",
      "Comprehensive Vitest + Testing Library unit and component suite",
    ],
    architecture:
      "Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4 full-stack application with server API routes (`/api/analyze` and `/api/chat`), typed domain models (`src/types/mental.ts`), local client persistence, and strict JSON output validation.",
    architectureDiagram: {
      title: "ThoughtGraph — Analysis & Evaluation Pipeline",
      caption:
        "Verified request flow from student journal check-in to structured dashboard output.",
      direction: "horizontal",
      layers: [
        {
          id: "input",
          label: "Client UI",
          nodes: [{ title: "Check-In Form", subtitle: "Next.js 16 · React 19" }],
        },
        {
          id: "api",
          label: "API Routes",
          nodes: [
            { title: "/api/analyze", subtitle: "Structured JSON" },
            { title: "/api/chat", subtitle: "Journal Context" },
          ],
        },
        {
          id: "llm",
          label: "AI & Guardrails",
          nodes: [
            { title: "Gemini 2.5 Flash", subtitle: "via OpenRouter" },
            { title: "Safety Utilities", subtitle: "src/lib/safety.ts" },
          ],
        },
        {
          id: "views",
          label: "Dashboard Views",
          nodes: [
            { title: "Stress DNA", subtitle: "Patterns" },
            { title: "Timeline & Actions", subtitle: "Local Storage" },
          ],
        },
      ],
    },
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Gemini",
      "OpenRouter",
      "Vitest",
    ],
    keyDecisions: [
      "Enforced strict TypeScript domain types and structured JSON contracts so UI insight cards render deterministically rather than parsing fragile prose.",
      "Prioritized security, accessibility, efficiency, and automated test coverage under competition time constraints.",
      "Kept entry history in local storage for zero-friction privacy and fast iteration without exposing user journals externally.",
    ],
    testing: [
      "64 / 64 automated tests reported passing during PromptWars evaluation.",
      "Repository verified to include Vitest 4.1.9, @testing-library/react, jsdom, and coverage tooling.",
    ],
    evaluation: [
      { label: "Overall Automated Score", score: "98.83 / 100" },
      { label: "Security", score: "100 / 100" },
      { label: "Efficiency", score: "100 / 100" },
      { label: "Alignment", score: "100 / 100" },
      { label: "Testing", score: "99 / 100" },
      { label: "Accessibility", score: "98 / 100" },
      { label: "Code Quality", score: "88 / 100" },
    ],
    evaluationNote:
      "Scores reflect the automated evaluation reported for the Google PromptWars main challenge. Overall score is 98.83 / 100 (not 100). Participant counts and competition scope are intentionally omitted.",
    outcome:
      "Reported topping the Google PromptWars leaderboard among the youngest participants with a 98.83 / 100 automated evaluation score and 64/64 passing tests. Public Vercel deployment link verified from the GitHub repository metadata. Not a clinical or medical diagnostic tool.",
    links: {
      github: "https://github.com/KishanKikkeri/ThoughtGraph",
      liveDemo: "https://thought-graph-eight.vercel.app",
    },
    relatedSlugs: ["athena", "uhos"],
    relatedAchievementIds: ["google-promptwars"],
    featured: true,
  },
  {
    slug: "orchestrate",
    name: "Orchestrate",
    fullName: "AI Marketing Agent (HackerRank Orchestrate Dec 2026)",
    tagline:
      "Constraint-aware AI marketing analysis and deterministic validation pipeline over 8 SQLite databases and 500 evaluation requests",
    summary:
      "Developed for the HackerRank Orchestrate December 2026 challenge (`interviewstreet/hackerrank-orchestrate-december26` — organizer repository, not a personal repo). Focused on relational data reconnaissance, temporal leakage prevention using `as_of` filtering, budget constraint handling, and reproducible deterministic validation.",
    category: "data-databases",
    status: "in-development",
    detailLevel: "case-study",
    problem:
      "Real-world marketing decision pipelines mix relational databases, campaign briefs, media assets, strict budgets, and point-in-time constraints. Pulling records without enforcing temporal boundaries silently introduces data leakage and invalidates evaluations.",
    motivation:
      "Approached as an exercise in rigorous data engineering, deterministic verification, and reproducible evaluation rather than ad-hoc prompting.",
    approach:
      "Started with exhaustive dataset reconnaissance before building modular Python analysis and validation modules. Every record lookup filters against the request's `as_of` date before selecting snapshots, preventing future information from leaking into historical decisions.",
    features: [
      "Relational data reconnaissance across 8 SQLite databases, 30 briefs, and 88 media files",
      "Strict temporal leakage prevention via `as_of` snapshot filtering",
      "Marketing objective interpretation and budget constraint reconciliation",
      "Creative/media asset inspection integrated into evaluation workflow",
      "Deterministic validation harness regenerating evaluation outputs byte-for-byte",
    ],
    architecture:
      "Modular Python pipeline (71 compiled modules) separating SQLite ingestion and temporal snapshot filtering from brief parsing, constraint reconciliation, deterministic evaluation, and CSV report emission (500 validated rows).",
    architectureDiagram: {
      title: "Orchestrate — Temporal Integrity & Validation Pipeline",
      caption:
        "Conceptual pipeline illustrating dataset reconnaissance, as_of filtering, constraint checks, and deterministic validation.",
      direction: "horizontal",
      layers: [
        {
          id: "sources",
          label: "Challenge Inputs",
          nodes: [
            { title: "8 SQLite DBs", subtitle: "Relational History" },
            { title: "30 Briefs & 88 Media", subtitle: "500 Scored · 37 Sample" },
          ],
        },
        {
          id: "temporal",
          label: "Temporal Gate",
          nodes: [
            { title: "as_of Filter", subtitle: "Leakage Prevention" },
            { title: "Snapshot Selection", subtitle: "Point-in-Time State" },
          ],
        },
        {
          id: "engine",
          label: "Decision & Constraints",
          nodes: [
            { title: "Budget Reconciliation", subtitle: "Constraint Solver" },
            { title: "71 Python Modules", subtitle: "Deterministic Logic" },
          ],
        },
        {
          id: "validation",
          label: "Verification",
          nodes: [
            { title: "99 Automated Tests", subtitle: "500 / 500 Local Eval" },
            { title: "Byte-for-Byte CSV", subtitle: "Reproducible Output" },
          ],
        },
      ],
    },
    techStack: ["Python", "SQLite", "SQL", "Data Engineering"],
    keyDecisions: [
      "Filtered every relational query by the request's `as_of` date prior to snapshot selection to guarantee zero temporal leakage.",
      "Prioritized deterministic computation and byte-for-byte reproducible outputs over non-deterministic LLM guesswork where exact budget math applied.",
      "Validated every row of the 500-row output CSV automatically before finalizing local runs.",
    ],
    testing: [
      "99 automated tests passed in local validation.",
      "71 Python modules compiled successfully.",
      "500 deterministic evaluation cases passed with zero failures.",
      "Output CSV contained 500 validated rows and passed budget reconciliation.",
      "Evaluation regeneration matched the saved report byte-for-byte.",
    ],
    evaluation: [
      { label: "Scored Requests (Dataset)", score: "500" },
      { label: "Sample Requests", score: "37" },
      { label: "Campaign Briefs", score: "30" },
      { label: "SQLite Databases", score: "8" },
      { label: "Media Files", score: "88" },
      { label: "Local Automated Tests", score: "99 passed" },
      { label: "Local Deterministic Eval", score: "500 / 500" },
    ],
    evaluationNote:
      "Important: These figures are local development and deterministic evaluation results only — NOT an official HackerRank score, ranking, prize, or confirmed submission status. Challenge-restricted datasets and organizer solution files are intentionally excluded.",
    outcome:
      "Demonstrated end-to-end engineering discipline across data reconnaissance, temporal correctness, constraint handling, and reproducible validation. Official competition outcome and submission status remain unconfirmed.",
    links: {
      other: [
        {
          label: "Organizer Challenge Repo (interviewstreet — not personal)",
          url: "https://github.com/interviewstreet/hackerrank-orchestrate-december26",
        },
      ],
    },
    relatedSlugs: ["vision", "online-bidding-auction-system"],
    relatedAchievementIds: ["orchestrate-local-validation"],
    featured: true,
  },
  {
    slug: "neuroflow-ai",
    name: "NeuroFlow AI",
    tagline:
      "Cloud-native multi-agent productivity system built with Google ADK, Gemini 2.5 Flash, Firestore, and MCP",
    summary:
      "NeuroFlow AI coordinates four specialized productivity agents (tasks, notes, calendar, and smart day planning) under a root coordinator agent powered by Google ADK and Gemini 2.5 Flash. State persists in Firestore, external tools connect via Model Context Protocol (MCP), and the FastAPI service is containerized for Google Cloud Run.",
    category: "ai-agents",
    status: "in-development",
    detailLevel: "case-study",
    problem:
      "Single general-purpose assistants mix unrelated concerns — intent parsing, CRUD persistence, calendar scheduling, and weather-aware planning — into brittle monolithic prompts without clear tool boundaries.",
    motivation:
      "Built during the Google Cloud Gen AI Academy APAC Edition to demonstrate clean multi-agent delegation, MCP tool integration, and persistent cloud-backed state in a containerized Cloud Run architecture.",
    approach:
      "Uses Google ADK's `LlmAgent` root coordinator (`NeuroFlowCoordinator`) to detect intent and delegate work across four scoped sub-agents: `TaskAgent`, `NotesAgent`, `CalendarAgent`, and `SmartDayPlannerAgent`.",
    features: [
      "Root intent-routing coordinator (`NeuroFlowCoordinator`) using Google ADK and Gemini 2.5 Flash",
      "TaskAgent and NotesAgent persisting structured records in Firestore",
      "CalendarAgent connecting to Google Calendar via StreamHTTP MCP integration",
      "SmartDayPlannerAgent synthesizing schedules from Firestore, Calendar MCP, and Weather data",
      "FastAPI HTTP server (`api/main.py`) with ADK `InMemoryRunner` session handling on port 8080",
      "Dockerfile ready for Google Cloud Run deployment",
    ],
    architecture:
      "FastAPI (port 8080) hosts the ADK `InMemoryRunner`, forwarding HTTP requests into `NeuroFlowCoordinator`, which routes to `TaskAgent`, `NotesAgent`, `CalendarAgent`, or `SmartDayPlannerAgent`. Persistent state lives in Firestore; external tool calls traverse Google Calendar MCP and Weather MCP/API wrappers.",
    architectureDiagram: {
      title: "NeuroFlow AI — Multi-Agent Delegation Topology",
      caption:
        "Verified directly from the Neuroflow-AI repository README and folder structure.",
      layers: [
        {
          id: "entry",
          label: "Cloud Run API Layer",
          nodes: [
            { title: "FastAPI (api/main.py)", subtitle: "Port 8080 · Docker" },
            { title: "ADK InMemoryRunner", subtitle: "Session Orchestration" },
          ],
        },
        {
          id: "coordinator",
          label: "Root Coordinator",
          nodes: [
            {
              title: "NeuroFlowCoordinator",
              subtitle: "Google ADK · Gemini 2.5 Flash · Intent Routing",
            },
          ],
        },
        {
          id: "subagents",
          label: "Specialized Sub-Agents",
          nodes: [
            { title: "TaskAgent", subtitle: "Add / List / Update" },
            { title: "NotesAgent", subtitle: "Save / Retrieve" },
            { title: "CalendarAgent", subtitle: "Create / Fetch Events" },
            { title: "SmartDayPlannerAgent", subtitle: "Unified Synthesis" },
          ],
        },
        {
          id: "integrations",
          label: "Persistence & MCP Tools",
          nodes: [
            { title: "Firestore", subtitle: "tasks & notes" },
            { title: "Google Calendar MCP", subtitle: "StreamHTTP" },
            { title: "Weather API / MCP", subtitle: "Real-Time Context" },
          ],
        },
      ],
    },
    agentArchitecture:
      "One root coordinator (`NeuroFlowCoordinator`) delegates to four specialized sub-agents (`TaskAgent`, `NotesAgent`, `CalendarAgent`, `SmartDayPlannerAgent`), keeping Firestore CRUD, calendar scheduling, and cross-source planning decoupled.",
    aiFlow:
      "HTTP requests reach FastAPI → ADK `InMemoryRunner` invokes `NeuroFlowCoordinator` → coordinator classifies intent and calls one or more sub-agents → sub-agents execute FunctionTools or MCP tool calls → synthesized context-aware response returns to the caller.",
    techStack: [
      "Python",
      "Google ADK",
      "Gemini",
      "Firestore",
      "MCP",
      "FastAPI",
      "Docker",
      "Cloud Run",
      "Google Cloud Platform",
    ],
    keyDecisions: [
      "Separated task, note, calendar, and day-planning logic into scoped ADK sub-agents instead of one mega-prompt with undifferentiated tools.",
      "Used Model Context Protocol (MCP) for external Google Calendar and Weather tool integration to keep tool contracts standardized and replaceable.",
      "Persisted tasks and notes in Firestore while keeping the API stateless and container-ready for Cloud Run.",
    ],
    outcome:
      "Associated with Kishan's Google Cloud Gen AI Academy APAC Edition graduation and Top Builder recognition across the Asia-Pacific Google Cloud region.",
    links: {
      github: "https://github.com/KishanKikkeri/Neuroflow-AI",
    },
    relatedSlugs: ["weather-mcp-agent", "zoo-guide-agent", "vision"],
    relatedAchievementIds: ["gcp-apac-top-builder"],
    featured: false,
  },
  {
    slug: "uhos",
    name: "UHOS",
    fullName: "Unified Healthcare Operating System",
    tagline:
      "Multilingual, event-driven healthcare operations platform for PHC, CHC, and district-level visibility",
    summary:
      "UHOS unifies healthcare facility operational visibility — bed availability, PHC/CHC medicine stock, doctor attendance, referrals, and live event timelines — behind a single FastAPI + PostgreSQL backend and a multilingual Next.js 15 frontend. Built as an engineering platform prototype; no claim of hospital adoption, patient outcomes, or clinical effectiveness is made.",
    category: "full-stack",
    status: "in-development",
    detailLevel: "case-study",
    problem:
      "Operational healthcare views — doctor prescriptions, citizen referral tracking, and district bed/stock dashboards — frequently live in disconnected systems that drift out of sync.",
    motivation:
      "Explored an event-driven 'single backend, three lenses' model where domain actions write once and update the district command center, doctor workspace, and citizen portal in real time over WebSockets.",
    approach:
      "Pairs an async-capable FastAPI + SQLAlchemy 2.0 + PostgreSQL 16 backend with a Next.js 15 + React 19 + TypeScript 5.7 frontend supporting four languages (English, Hindi, Kannada, and Gujarati).",
    features: [
      "District Command Center with facility health scores, critical stock alerts, and 'Why?' explanation drawer",
      "Real-time Live Event Timeline delivered over WebSockets",
      "Doctor Workspace with multi-item prescriptions and dispensing outcome tracking",
      "Bed management, ward-wise status, doctor attendance, patient footfall, and referral analytics",
      "Four-language internationalization (EN | HI | KN | GU)",
      "Docker Compose setup and deterministic, explainable alert rules",
    ],
    architecture:
      "Single FastAPI 0.115 backend backed by SQLAlchemy 2.0 and PostgreSQL 16 serving REST APIs and WebSocket event streams to a Next.js 15 / React 19 / TypeScript 5.7 / Tailwind CSS 3.4 frontend.",
    architectureDiagram: {
      title: "UHOS — Single Backend, Three Lenses",
      caption:
        "Verified architecture from the UHOS repository README (operational prototype, synthetic data).",
      layers: [
        {
          id: "lenses",
          label: "Multilingual Frontend (Next.js 15 · EN / HI / KN / GU)",
          nodes: [
            { title: "District Dashboard", subtitle: "Beds · Stock · Health Scores" },
            { title: "Doctor Workspace", subtitle: "Prescriptions · Dispensing" },
            { title: "Citizen Portal", subtitle: "Referrals & Visibility" },
          ],
        },
        {
          id: "transport",
          label: "Real-Time API Layer",
          nodes: [
            { title: "FastAPI 0.115", subtitle: "REST + RBAC" },
            { title: "WebSockets", subtitle: "Live Event Timeline" },
          ],
        },
        {
          id: "persistence",
          label: "Data & Event Backbone",
          nodes: [
            { title: "SQLAlchemy 2.0", subtitle: "ORM & Domain Logic" },
            { title: "PostgreSQL 16", subtitle: "Append-Only Event Stream" },
          ],
        },
      ],
    },
    techStack: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "WebSockets",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Docker Compose",
    ],
    keyDecisions: [
      "Designed around one append-only event backbone feeding all three operational views so stock, bed, and referral updates stay consistent in real time.",
      "Built explicit internationalization across EN, HI, KN, and GU for public-health accessibility.",
      "Note: Unlike VISION, the PostgreSQL recursive CTE vs Neo4j evaluation is NOT attributed to UHOS — that decision belongs specifically to VISION.",
    ],
    testing: [
      "Repository contains 21 backend pytest test files under backend/tests/ (covering auth, RBAC, beds, inventory, forecasting, redistribution, referrals, WebSockets, and more) and 18 frontend test files.",
      "Previously reported test-run totals: 40 backend tests and 54 frontend tests (re-verification against current HEAD pending; CI badges in README note CI is not yet configured).",
    ],
    outcome:
      "Full-stack operational platform prototype with a public Vercel deployment URL listed on GitHub. Not deployed in hospitals and makes no clinical or patient-outcome claims.",
    links: {
      github:
        "https://github.com/KishanKikkeri/UHOS-Unified-Healthcare-Operating-System",
      liveDemo: "https://uhos-unified-healthcare-operating-s.vercel.app",
    },
    relatedSlugs: ["thoughtgraph", "polar-twin"],
    featured: false,
  },
  {
    slug: "athena",
    name: "Athena",
    fullName: "AI Study Intelligence System",
    tagline:
      "Document-grounded RAG study companion transforming uploaded material into notes, flashcards, quizzes, and Q&A",
    summary:
      "Athena is a NotebookLM-inspired AI study companion built with LangGraph, FastAPI, and React + Vite. Students upload PDFs, notes, or slides and receive structured notes, 3D flip flashcards, exam-oriented questions (MCQs, short and long answers), auto-scored quizzes, and document-grounded chat. Does not claim zero hallucinations or guaranteed factual accuracy.",
    category: "ai-agents",
    status: "in-development",
    detailLevel: "case-study",
    problem:
      "Generic AI chat interfaces often answer study questions from broad pretraining knowledge instead of the syllabus, slides, or PDFs a student actually uploaded.",
    motivation:
      "Focused on grounding generated study material and Q&A inside user-supplied documents, paired with active-recall formats like flashcards and auto-scored quizzes.",
    approach:
      "Combines a FastAPI document ingestion and generation backend with a LangGraph `StateGraph` agent (`agent/graph.py` using `ChatOllama` with `llama3.2:3b` and tool binding) and a React 18 + Vite 5 frontend offering a model selector (Gemini / Groq / Ollama) and demo-mode fallback.",
    features: [
      "Drag-and-drop document upload supporting PDF, TXT, MD, and DOCX with ingest progress",
      "Structured markdown study notes generation (`POST /generate/notes`)",
      "Interactive 3D flip-card flashcards (`POST /generate/flashcards`)",
      "Exam-oriented MCQs, short answers, and long answers (`POST /generate/questions`)",
      "Auto-scored quiz flow with progress tracking (`POST /generate/quiz`)",
      "Document-grounded RAG chat (`POST /chat`) with model selector (Gemini / Groq / Ollama)",
      "Keyboard-accessible UI (ARIA + focus management) and offline demo-mode fallback",
    ],
    architecture:
      "React 18 + Vite 5 frontend (CSS Modules, Axios, react-markdown) communicates with a FastAPI backend (`app/main.py`) and a LangGraph `StateGraph` agent (`agent/graph.py`, `agent/state.py`, `agent/tools.py`) instructed to answer strictly from retrieved database content or report unavailability.",
    architectureDiagram: {
      title: "Athena — Document Ingestion & Grounded RAG Flow",
      caption:
        "Verified workflow connecting uploaded learning materials to LangGraph tool-bound retrieval and study outputs.",
      direction: "horizontal",
      layers: [
        {
          id: "ingest",
          label: "Document Upload",
          nodes: [
            { title: "PDF / TXT / MD / DOCX", subtitle: "POST /upload" },
            { title: "Processing & Indexing", subtitle: "Structured DB" },
          ],
        },
        {
          id: "agent",
          label: "LangGraph Agent",
          nodes: [
            { title: "StateGraph", subtitle: "agent/graph.py" },
            { title: "Bound Tools", subtitle: "Strict Grounding Prompt" },
          ],
        },
        {
          id: "models",
          label: "Model Layer",
          nodes: [
            { title: "Ollama (llama3.2:3b)", subtitle: "Default in graph.py" },
            { title: "Gemini / Groq", subtitle: "Frontend Selector" },
          ],
        },
        {
          id: "outputs",
          label: "Study Artifacts",
          nodes: [
            { title: "Notes & Flashcards", subtitle: "Active Recall" },
            { title: "Questions, Quiz & Chat", subtitle: "Auto-Scored" },
          ],
        },
      ],
    },
    aiFlow:
      "Uploaded documents are processed into structured storage. When a student asks a question, the LangGraph `StateGraph` binds retrieval tools to the LLM under a system prompt that explicitly requires querying stored content and declining when requested information is absent. Reliability improves via grounding, though absolute hallucination prevention is never claimed.",
    techStack: [
      "Python",
      "LangGraph",
      "FastAPI",
      "React",
      "JavaScript",
      "REST APIs",
      "Ollama",
      "Gemini",
    ],
    keyDecisions: [
      "Constrained the LangGraph agent prompt to refuse answering when retrieved records lack the requested information rather than improvising unsupported answers.",
      "Built a multi-provider model selector (Gemini / Groq / Ollama) and demo-mode fallback so the frontend stays usable offline or with local models.",
      "Generated multiple active-recall formats (notes, flashcards, MCQs, short/long answers, quizzes) from a single ingested source.",
    ],
    outcome:
      "Working study intelligence repository uniting document ingestion, LangGraph retrieval workflows, and an accessible React + Vite interface. No formal accuracy benchmark or hallucination rate is claimed.",
    links: {
      github:
        "https://github.com/KishanKikkeri/Athena-AI-Study-Intelligence-System",
    },
    relatedSlugs: ["thoughtgraph", "telegram-youtube-summarizer"],
    featured: false,
  },
  {
    slug: "telegram-youtube-summarizer",
    name: "Telegram YouTube Summarizer",
    fullName: "Telegram YouTube Summarizer & Q&A Bot",
    tagline:
      "Modular OpenClaw Telegram skill for YouTube transcript summarization and grounded Q&A",
    summary:
      "A TypeScript Telegram bot built as a modular OpenClaw skill that extracts YouTube transcripts, generates structured summaries (overview, key points, takeaway), and answers follow-up questions restricted to transcript content. Created for an SDE internship preliminary selection round.",
    category: "automation",
    status: "prototype",
    detailLevel: "concise",
    architecture:
      "User → Telegram Bot → OpenClaw Gateway → Custom Skill (Transcript Layer → Summarizer Layer → Q&A Layer) → LLM Response.",
    features: [
      "Automated YouTube transcript extraction with error-safe handling",
      "Structured summary output (overview, key points, takeaway)",
      "Transcript-grounded follow-up Q&A inside Telegram",
      "Clean layered TypeScript architecture inside a pnpm workspace",
    ],
    techStack: ["TypeScript", "Node.js", "REST APIs"],
    outcome:
      "Completed as an SDE internship preliminary selection round project. No usage metrics or live production deployment status are claimed.",
    links: {
      github: "https://github.com/KishanKikkeri/Telegram-Youtube-Summarizer",
    },
    relatedSlugs: ["athena"],
    featured: false,
  },
  {
    slug: "online-bidding-auction-system",
    name: "BidSnap — Auction System",
    fullName: "Online Bidding & Auction System",
    tagline:
      "Database-focused auction platform demonstrating normalized relational modeling and transactional integrity",
    summary:
      "An online bidding and auction platform centered on relational database engineering fundamentals — third normal form (3NF) schema design, primary/foreign key constraints, triggers, views, stored procedures, ACID transactions, and concurrent bid validation.",
    category: "data-databases",
    status: "prototype",
    detailLevel: "concise",
    features: [
      "User authentication (sign up, login, logout) and profile management",
      "Item listing, bidding flow, and bid history tracking",
      "3NF relational schema with primary/foreign keys, views, triggers, and stored procedures",
      "ACID transactions for concurrent bid validation and auction closure logic",
    ],
    techStack: ["MySQL", "SQL", "Python", "React", "JavaScript", "Tailwind CSS"],
    outcome:
      "Demonstrates core DBMS and transactional systems fundamentals alongside full-stack integration (React + Vite + Tailwind CSS client, Flask + MySQL server).",
    links: {
      github: "https://github.com/KishanKikkeri/Auction-and-Bidding-System",
    },
    relatedSlugs: ["orchestrate"],
    featured: false,
  },
  {
    slug: "emscope",
    name: "EMScope",
    fullName: "EMScope — Electromagnetic Subsurface Imaging Simulator",
    tagline:
      "GUI-based 1D FDTD electromagnetic wave propagation and subsurface reflection simulator inspired by GPR",
    summary:
      "EMScope is a Python GUI simulation tool that models 1D Finite Difference Time Domain (FDTD) electromagnetic wave propagation across configurable layered media to detect concealed objects from reflection time delay and amplitude.",
    category: "scientific-computing",
    status: "prototype",
    detailLevel: "concise",
    features: [
      "1D FDTD solver enforcing CFL stability across configurable layered media",
      "Lossy media modeling with conductivity and attenuation parameters",
      "Hidden target insertion, peak detection, noise modeling, and depth estimation",
      "Interactive GUI control panel with real-time wave propagation animation",
      "Unit tests covering FDTD solver and reflection calculations",
    ],
    techStack: ["Python"],
    testing: ["Includes tests/test_fdtd.py and tests/test_reflection.py."],
    outcome:
      "Modular research- and education-oriented scientific simulation tool organized into core/, physics/, signal_processing/, visualization/, gui/, and config/ packages.",
    links: {
      github:
        "https://github.com/KishanKikkeri/EMScope-Electromagnetic-Subsurface-Imaging-Simulator",
    },
    featured: false,
  },
  {
    slug: "polar-twin",
    name: "PolarTwin",
    fullName: "Antarctic Research Station Digital Twin (SIH 2026 — SIH26060)",
    tagline:
      "Full-stack digital twin platform for monitoring and simulating India's Maitri & Bharati Antarctic stations",
    summary:
      "Built for Smart India Hackathon 2026 (Problem Statement SIH26060, Ministry of Earth Sciences / NCPOR theme). Combines infrastructure telemetry with causal dependency simulation, ML intelligence, and remote contingency decision support for India's Maitri and Bharati Antarctic research stations.",
    category: "full-stack",
    status: "in-development",
    detailLevel: "concise",
    techStack: ["JavaScript", "Python", "Docker Compose"],
    outcome:
      "Verified public repository (244 tracked files) with a live Vercel preview URL listed in repository metadata.",
    links: {
      github: "https://github.com/KishanKikkeri/Polar-Twin",
      liveDemo: "https://polar-twin-three.vercel.app",
    },
    relatedSlugs: ["uhos"],
    featured: false,
  },
  {
    slug: "crimegpt-core",
    name: "CrimeGPT-Core",
    tagline:
      "Related investigation-copilot prototype transforming unstructured case documents into structured timelines and audit workspaces",
    summary:
      "A companion repository to SHERLOCK exploring unstructured document ingestion (officer notes, witness statements, evidence logs) into structured timelines, contradiction checks, and compliance reports. Listed concisely to avoid duplicating SHERLOCK's core multi-agent case study.",
    category: "ai-agents",
    status: "prototype",
    detailLevel: "concise",
    techStack: ["Python", "FastAPI", "React"],
    outcome:
      "Related prototype repository (126 tracked files) separate from SHERLOCK's graph command-center work; no law enforcement adoption claimed.",
    links: {
      github: "https://github.com/KishanKikkeri/CrimeGPT-Core",
    },
    relatedSlugs: ["sherlock"],
    featured: false,
  },
  {
    slug: "weather-mcp-agent",
    name: "Weather MCP Agent",
    tagline:
      "Cloud Run weather assistant connecting Google ADK and Gemini 2.5 Flash to live weather APIs via MCP",
    summary:
      "A focused cloud-native experiment demonstrating Model Context Protocol (MCP) tool integration with Google ADK, Gemini 2.5 Flash, and FastAPI for real-time weather queries and contextual suggestions.",
    category: "cloud-infrastructure",
    status: "prototype",
    detailLevel: "concise",
    techStack: [
      "Python",
      "Google ADK",
      "Gemini",
      "MCP",
      "FastAPI",
      "Cloud Run",
      "Google Cloud Platform",
    ],
    links: {
      github: "https://github.com/KishanKikkeri/Weather-MCP-Agent",
    },
    relatedSlugs: ["neuroflow-ai", "zoo-guide-agent"],
    featured: false,
  },
  {
    slug: "zoo-guide-agent",
    name: "Zoo Guide Agent",
    tagline:
      "Google Cloud & Vertex AI assistant demonstrating service accounts, IAM roles, and cloud-native agent structure",
    summary:
      "A cloud-native AI assistant built with Google Cloud and Vertex AI for interactive visitor guidance, created to practice secure service-account authentication and IAM role configuration.",
    category: "cloud-infrastructure",
    status: "prototype",
    detailLevel: "concise",
    techStack: ["Python", "Vertex AI", "Google Cloud Platform"],
    links: {
      github: "https://github.com/KishanKikkeri/Zoo-Guide-Agent",
    },
    relatedSlugs: ["neuroflow-ai", "weather-mcp-agent"],
    featured: false,
  },
  {
    slug: "bol-khata",
    name: "Bol Khata",
    tagline:
      "Voice-first product prototype built for an India-focused voice-interaction challenge",
    summary:
      "Bol Khata is associated with a voice-first product prototype challenge for India, exploring speech-driven primary user workflows rather than conventional typing and form inputs. Represented concisely pending public repository access.",
    category: "ai-agents",
    status: "prototype",
    detailLevel: "concise",
    techStack: [],
    outcome:
      "Concise entry retained from supplied challenge context. Specific product workflow details, stack, and repository links are omitted until verified.",
    links: {},
    featured: false,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getProjectsByCategory(category: ProjectCategory): Project[] {
  return projects.filter((project) => project.category === category);
}

export function getProjectsByTech(techName: string): Project[] {
  const target = techName.toLowerCase();
  return projects.filter((project) =>
    project.techStack.some((tech) => tech.toLowerCase() === target),
  );
}

export function getRelatedProjects(slugs: string[]): Project[] {
  return slugs
    .map((slug) => getProjectBySlug(slug))
    .filter((project): project is Project => Boolean(project));
}
