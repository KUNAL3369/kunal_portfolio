# Kunal Prabhakar — Applied AI Engineer Portfolio

A production-grade, highly polished developer portfolio built with **React 18**, **TypeScript**, **Vite**, **Tailwind CSS**, **Three.js** (React Three Fiber), and **Framer Motion**.

Designed and refactored specifically to position **Kunal Prabhakar** as an **Applied AI Engineer** who builds production AI systems from real business problems.

---

## 🎯 Primary Positioning

- **Single Primary Title**: `Applied AI Engineer`
- **Core Positioning**: *"Building AI systems from real business problems → production software."*
- **Supporting Value Proposition**: *"I design and ship AI applications, agent systems, RAG workflows, and AI infrastructure — from requirements and architecture to deployment and iteration."*
- **End-to-End Ownership**: Requirements Discovery &rarr; System Architecture &rarr; AI Integration &rarr; Backend Services &rarr; Frontend Engineering &rarr; Deployment &rarr; Observability & Iteration.

---

## 🎨 Design System & Palette

Replaced generic neon/cyberpunk aesthetics with a premium dark obsidian engineering system:

| Color Token | Hex / Value | Description |
| :--- | :--- | :--- |
| `--color-bg` | `#070A0D` | Primary Obsidian Graphite background |
| `--color-bg-card` | `#0C1117` | Secondary Dark Surface |
| `--color-bg-card2` | `#10171F` | Elevated Surface Container |
| `--color-surface-hover` | `#131D27` | Interactive Hover Surface |
| `--color-border` | `#1D2935` | Subtle Engineering Border |
| `--color-border-hi` | `rgba(94, 230, 196, 0.35)` | Active Mint Highlight Border |
| `--color-primary` | `#5EE6C4` | **Electric Mint** Primary Accent |
| `--color-accent` | `#70B7FF` | **Ice Blue** Secondary Accent |
| `--color-green` | `#4ADE80` | Production / Success Status |

- **Subtle Glows**: Low-intensity ambient glows (`box-shadow: 0 0 40px rgba(94, 230, 196, 0.06)`).
- **Typography**: `Inter` for clean body typography, `Syne` for display headings, and `JetBrains Mono` for code & metadata labels.

---

## 🗺️ Information Architecture & Features

### 1. Navigation (`Navbar.tsx`)
- Logo: `[KP]`
- Links: `Work`, `Experience`, `Stack`, `About`
- CTA: `Resume ↓` button

### 2. Hero Section (`Hero.tsx`)
- **Title**: Kunal Prabhakar — Applied AI Engineer
- **Statement & Subtitle**: Highlighting end-to-end AI system delivery
- **Compact Capability Line**: `AI Agents · RAG · LLM Applications · AI Infrastructure · Full-Stack Delivery`
- **3D Hero Scene** (`ThreeScene.tsx`): Interactive neural network architecture scene built with React Three Fiber, featuring auto-rotation, mouse inertia tracking, and viewport intersection pausing
- **Avatar & Badges**: Clean profile image with 2 subtle orbit badges (`AI Systems`, `Deployed`)
- **Removed**: Stats counters (shifted focus to engineering case studies rather than repo quantities)

### 3. Engineering Workflow (`Workflow.tsx`)
- **Title**: `FROM BUSINESS PROBLEM → PRODUCTION AI`
- **7-Step System Pipeline**:
  `01 Understand Requirement → 02 Map Manual Workflow → 03 Design AI Solution → 04 Build & Integrate → 05 Deploy → 06 Observe & Iterate → 07 Reduce Manual Work`
- **Ownership Banner**: `END-TO-END OWNERSHIP: Requirements → Architecture → AI → Backend → Frontend → Deployment → Iteration`
- Responsive vertical layout adaptation on mobile devices

### 4. Featured Engineering Case Studies (`Projects.tsx`)
1. **AgentForge AI** (*Agent Orchestration Platform* | Final Testing)
   - Stateful AI agent orchestration platform for designing and executing multi-step agent workflows with persistent state, MCP tools, RAG, human approval gates, and multi-model execution.
   - Stack: Python · FastAPI · LangGraph · MCP · PostgreSQL
2. **AIGateway** (*Multi-Provider AI Gateway & Control Plane* | Final Testing)
   - AI infrastructure layer for routing requests across multiple LLM providers with automatic failover, retries, circuit breaking, authentication, multi-tenancy, and observability.
   - Stack: Python · FastAPI · PostgreSQL · Redis · Docker · Kubernetes · OpenTelemetry
   - GitHub: [https://github.com/KUNAL3369/AI-Gateway](https://github.com/KUNAL3369/AI-Gateway)
3. **JobHunt AI** (*Autonomous Job Search Agent* | TinyFish $2M Pre-Accelerator 2026)
   - Autonomous browser agent that discovers job listings, extracts structured data, evaluates ATS compatibility, and generates tailored application material.
   - Stack: React · TypeScript · Redux Toolkit · AI Browser Agent · Groq/LLaMA · Recharts
   - Live Demo: [https://jobhunt-ai-ochre.vercel.app](https://jobhunt-ai-ochre.vercel.app) | GitHub: [https://github.com/KUNAL3369/Jobhunt-AI](https://github.com/KUNAL3369/Jobhunt-AI)

### 5. Other AI Products & Repository Redirect
- Compact cards for **AI Research Assistant** (pgvector RAG document Q&A with citations), **SkillPath AI** (career gap analyzer), and **NoteFlow AI** (meeting intelligence).
- Single subtle redirect line: *"Earlier frontend, dashboard, and full-stack engineering work → View all repositories on GitHub"*.

### 6. Experience (`Experience.tsx`)
- **Cyber Sahayak** (*Applied AI Engineer*, Feb 2026 – Present): LLM document extraction pipeline (OpenAI, Claude, Gemini), human-in-the-loop review workflow, semantic vector retrieval, and business owner workflow integration.
- **Boomxmedia** (*Software Engineer*, Oct 2025 – Dec 2025): 12+ component React dashboard library (~40% feature build time reduction) and n8n reporting automation.

### 7. Engineering Stack (`Skills.tsx`)
- Structured into 4 clean categories:
  - **AI Systems**: LangGraph, MCP, RAG, AI Agents, OpenAI, Claude, Gemini, Groq, Vector Search, Structured Outputs, Function Calling, Human-in-the-loop
  - **Backend**: Python, FastAPI, PostgreSQL, REST APIs, Redis
  - **Frontend**: TypeScript, React, Next.js, Tailwind CSS, Redux Toolkit
  - **Infrastructure**: Docker, Kubernetes, OpenTelemetry, Supabase, pgvector, Vercel, Git/GitHub
- Subtle AI-assisted development line: `Claude Code · Cursor · Codex · GitHub Copilot`.

### 8. About Section (`About.tsx`)
- 1 concise summary paragraph explaining operational problem discovery and production AI delivery.
- 3 Principles Flow: `01 UNDERSTAND THE PROBLEM → 02 BUILD THE SYSTEM → 03 ITERATE WITH USERS`.

### 9. GitHub CTA & Contact (`Contact.tsx`)
- **GitHub CTA Banner**: *"ENGINEERING BEYOND THE PORTFOLIO — Explore experiments, infrastructure work, AI applications, and earlier engineering projects on GitHub."*
- Direct Contact Cards: Email, LinkedIn, GitHub, Resume download.

### 10. Footer (`Footer.tsx`)
- Signature: `[KP] Kunal Prabhakar · Applied AI Engineer · New Delhi, India`.

---

## 🛠️ Tech Stack & Dependencies

- **Framework**: React 18
- **Build Tool**: Vite 8
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 (`@import "tailwindcss";` & `@theme`)
- **3D Graphics**: Three.js / React Three Fiber (`@react-three/fiber`)
- **Animations**: Framer Motion (`framer-motion`)
- **Icons**: Lucide React (`lucide-react`)

---

## 🚀 Getting Started

### Installation
```bash
npm install
```

### Run Local Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

---

## 📄 License

&copy; 2026 Kunal Prabhakar. All rights reserved.
