# Content Verification & Provenance Report

Internal tracking document recording provenance, repository evidence, verification status, and missing supporting material for all public-facing portfolio claims. This document is internal and is not exposed on public pages.

## Status Definitions

- **Repository verified** — Confirmed directly against public source code, README, file tree, manifests, or repository metadata under `https://github.com/KishanKikkeri`.
- **User supplied** — Provided in the approved master directive.
- **Previously reported result** — Supplied as a historical development/evaluation/competition metric not independently re-executed in this environment.
- **Requires confirmation** — Needs additional evidence, date, URL, or credential confirmation.
- **Omitted** — Deliberately excluded from public display due to missing access, insufficient evidence, or public-disclosure caution.

---

## Identity & Profile

| Content Item | Source | Status | Public Display | Notes / Missing Material |
|---|---|---|---|---|
| Display Name: `Kishan Kikkeri` vs repo title `Kishan N Prasad` | Directive §3 (`Kishan Kikkeri`); initial `data/site.ts` (`Kishan N Prasad`) | Requires confirmation | `Kishan Kikkeri` (per §3) | Confirm preferred canonical full name for public display and metadata. |
| Positioning: AI & Software Engineering / Intelligent Systems / Multi-Agent Architectures | Directive §3 | User supplied | Yes | Avoids fabricated corporate job title. |
| Education: B.Tech CSE, IIIT Vadodara — International Campus Diu (2024–2028) | Directive §3 & §27 | User supplied | Yes | No CGPA, GPA, or rank invented. |
| GitHub Profile: `https://github.com/KishanKikkeri` | Directive §3 + GitHub API (200 OK, 20 public repos) | Repository verified | Yes | — |
| LinkedIn, Email, Instagram, Résumé PDF | Not supplied | Omitted | No | Reserved for Phase 7. |

---

## Projects — Repository Discovery & Verification

| Project | Repo URL | Accessibility | Verification Status | Findings & Corrections Applied |
|---|---|---|---|---|
| **VISION** | `.../VISION_Virtual-Intelligent-Software-Innovation-Orchestration-Network` | Public (200 OK, 706 files) | Repository verified + User supplied | README was empty at audit time. Verified 12 dirs under `services/` (`architecture`, `devops`, `docs`, `engineering`, `incident_response`, `integration`, `manager`, `monitoring`, `product`, `qa`, `repository`, `security`), 27 entries in `tests/`, `alembic/`, `deploy/{docker,helm,k8s}`, `docker/{grafana,prometheus.yml}`, `.github/workflows/{ci.yml,workflow-validation.yml}`, and `docs/AASC_*` V1 specs. Distinguished V1 spec (8 services, 38 tables, 11 LangGraph workflows) from evolving repo. `Qwen3-Coder-30B-A3B` explicitly NOT claimed integrated. |
| **ENTITY** | `https://github.com/KishanKikkeri/ENTITY` | Inaccessible (HTTP 404) | Omitted | Private, renamed, or deleted. Retained in internal backlog pending access. No claims published. |
| **SHERLOCK** | `.../SHERLOCK` | Public (200 OK, 537 files) | Repository verified + User supplied | Verified Python 3.11, FastAPI async, WebSockets, SSE, LangGraph, NetworkX (default) / Neo4j (optional), SQLAlchemy (SQLite/PostgreSQL), React 19, TypeScript (strict), Vite, Tailwind CSS v4, Zustand, TanStack Query, ReportLab, JWT/RBAC/slowapi, Docker, English + Kannada voice/text, 14 test files. Documented original 14-agent design (1 chief + 13 specialists) and noted expanded specialist agent modules in `backend/agents/`. Explicitly no law enforcement deployment claim. |
| **CrimeGPT-Core** | `.../CrimeGPT-Core` | Public (200 OK, 126 files) | Repository verified | Separate companion repo to SHERLOCK (`app/{agents,api,contracts,db,graph,models,runtime,scoring}` + frontend). Listed concisely as related; no duplicated SHERLOCK achievements. |
| **UHOS** | `.../UHOS-Unified-Healthcare-Operating-System` | Public (200 OK, 216 files) | Repository verified + Previously reported result | Verified live Vercel URL `https://uhos-unified-healthcare-operating-s.vercel.app`, Python 3.11, FastAPI 0.115, SQLAlchemy 2.0, PostgreSQL 16, Next.js 15, React 19, TypeScript 5.7, Tailwind CSS 3.4, WebSockets, 4 languages (`EN \| HI \| KN \| GU`), 21 backend test files and 18 frontend test files. Previously reported 40 backend / 54 frontend tests labeled honestly as previously reported. **CORRECTION:** Removed wrongly attributed VISION decision (PostgreSQL recursive CTE vs Neo4j) from UHOS. No hospital/clinical outcome claims. |
| **NeuroFlow AI** | `.../Neuroflow-AI` | Public (200 OK, 27 files) | Repository verified + User supplied | Verified Google ADK, Gemini 2.5 Flash, Firestore, Google Calendar MCP (`StreamHTTP`), Weather API/MCP, FastAPI (`api/main.py`, port 8080), `InMemoryRunner`, Dockerfile, `database/schema.sql`, and 4 sub-agents (`TaskAgent`, `NotesAgent`, `CalendarAgent`, `SmartDayPlannerAgent`) under `NeuroFlowCoordinator`. |
| **Athena** | `.../Athena-AI-Study-Intelligence-System` | Public (200 OK, 55 files) | Repository verified + User supplied | Verified LangGraph `StateGraph` (`agent/graph.py` with `ChatOllama` `llama3.2:3b`), FastAPI backend, React 18 + Vite 5 frontend, model selector (Gemini / Groq / Ollama), PDF/TXT/MD/DOCX upload, notes, 3D flashcards, MCQs/short/long answers, auto-scored quiz, RAG chat. No hallucination-free claims. |
| **ThoughtGraph** | `.../ThoughtGraph` | Public (200 OK, 60 files) | Repository verified + Previously reported result | Verified Next.js 16.2.9, React 19.2.4, TypeScript 5, Tailwind v4, Vitest 4.1.9 + Testing Library, OpenRouter calling Gemini 2.5 Flash, live Vercel URL `https://thought-graph-eight.vercel.app`, `src/lib/safety.ts`. Evaluation score **98.83 / 100** (Security 100, Efficiency 100, Alignment 100, Testing 99, Accessibility 98, Code Quality 88) and 64/64 tests labeled as reported PromptWars results. Not medical diagnosis/treatment. |
| **Orchestrate** | Organizer repo: `interviewstreet/hackerrank-orchestrate-december26` (NOT personal) | N/A (external organizer repo) | Previously reported result + User supplied | All validation numbers (500 scored, 37 sample, 30 briefs, 8 SQLite DBs, 88 media, `as_of` filtering, 99 tests, 71 Python modules, 500/500 deterministic eval, byte-for-byte regeneration) explicitly labeled as **local validation results — NOT official HackerRank score/ranking/submission**. |
| **Telegram YouTube Summarizer** | `.../Telegram-Youtube-Summarizer` | Public (200 OK, 14 files) | Repository verified | Verified TypeScript, OpenClaw Framework, Telegram Bot API, YouTube Transcript API, LLM integration, pnpm workspace (SDE internship preliminary round). No usage/deployment metrics. |
| **BidSnap (Auction System)** | `.../Auction-and-Bidding-System` | Public (200 OK, 143 files) | Repository verified + Requires confirmation | Verified React + Vite + Tailwind CSS client, Flask + MySQL server. Note: README clone snippet references `sreyas-b-anand/dbms-mini-project.git` — confirm individual contribution vs team/template origin before expanding into full case study. |
| **EMScope** | `.../EMScope-Electromagnetic-Subsurface-Imaging-Simulator` | Public (200 OK, 33 files) | Repository verified | Verified Python 1D FDTD solver (Maxwell's equations, CFL condition, lossy conductivity/attenuation, reflection analysis, peak detection, depth estimation), GUI, `tests/test_fdtd.py`, `tests/test_reflection.py`. |
| **PolarTwin** | `.../Polar-Twin` | Public (200 OK, 244 files) | Repository verified | Verified Smart India Hackathon 2026 (`SIH26060`) digital twin for Maitri & Bharati Antarctic stations with Vercel URL `https://polar-twin-three.vercel.app`. Included as concise entry. |
| **Weather MCP Agent** | `.../Weather-MCP-Agent` | Public (200 OK, 7 files) | Repository verified | Verified Google ADK, Gemini 2.5 Flash, MCP, FastAPI, Cloud Run weather assistant. Included concisely. |
| **Zoo Guide Agent** | `.../Zoo-Guide-Agent` | Public (200 OK, 8 files) | Repository verified | Verified GCP + Vertex AI assistant demonstrating Service Accounts & IAM. Included concisely. |
| **Bol Khata** | Not publicly indexed under `KishanKikkeri` | Inaccessible | User supplied (concise) | Represented concisely from voice-first product prototype challenge context; no accounting features or stack invented. |
| **Additional minor/learning repos** (`Smart-Home-Simulator`, `Vision-Based-Headlight-Glare-Detection`, `Stock-Data-Intelligence-Dashboard`, `DayPlate-AI`, `PaceXRun`, `hotwheels`, `mercor-clone`) | Public on GitHub | Public (200 OK) | Omitted from primary portfolio | Retained in internal backlog to avoid diluting the portfolio with smaller coursework/CMS/clone experiments. |

---

## Experience, Achievements, Certifications & Education

| Item | Status | Notes / Missing Material |
|---|---|---|
| SAC President, IIITV-ICD (AY 2026–27) | User supplied | No team sizes, budgets, or event counts invented. |
| Sports Committee Member, IIITV-ICD (AY 2025–26) | User supplied | No unconfirmed duties added. |
| Research Intern — OrbitX India Aerospace (Atal Yaan, Oct 2022) | User supplied | Scoped to research exposure; no ownership of completed launch vehicle claimed. |
| Admission Mentor — Avanti Fellows (Aug–Sep) | Requires confirmation | Year pending confirmation; no student counts or rates added. |
| Google Cloud APAC Top Builder | User supplied | No regional rank or participant count invented. |
| Google PromptWars (ThoughtGraph, 98.83/100) | Previously reported result | Exact 98.83/100 score shown; no participant count or perfect-score claim. |
| 2× Institute Debate Champion & Best Speaker | User supplied | Supporting dates/event names pending confirmation. |
| MUN Delegate — Russia | User supplied | Presented neutrally as public-speaking experience. |
| Academic perfect scores (DAA, OOP) | Requires confirmation | Supporting transcript/proof pending confirmation. |
| Orchestrate local validation (500/500) | Previously reported result | Explicitly labeled as local deterministic eval, not official competition outcome. |
| Sports leadership (captaincy, cricket bowling, basketball point guard) | User supplied | No unconfirmed tournament wins/rankings added. |
| GCP Gen AI Academy 2.0 — Serverless Track (Jan 15, 2026) | User supplied | **Private note:** Credential ID `2025H2S10GENAI-SR300129` intentionally withheld from public UI until confirmed for public verification. |
| GCP Gen AI Academy 2.0 — Networking Track (Jan 15, 2026) | User supplied | No verification URL fabricated. |
| GCP Gen AI Academy — APAC Edition (Cohort 1) | User supplied | Linked to Top Builder achievement without duplicating it as a separate cert. |
| Linux Security Practice Environment | Backlog / Omitted | No standalone repo found; reflected under Security & Networking Exposure skills. |
