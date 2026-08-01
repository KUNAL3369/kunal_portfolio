export const personal = {
  name: 'Kunal Prabhakar',
  title: 'Applied AI Engineer',
  tagline: 'Turning operational problems into production AI systems.',
  description: 'I design and ship AI applications, agentic systems, RAG workflows, and AI infrastructure \u2014 from requirements and architecture to deployment and iteration.',
  location: 'New Delhi, India',
  email: 'kunal.prabhakar3082@gmail.com',
  github: 'https://github.com/KUNAL3369',
  linkedin: 'https://linkedin.com/in/prabhakarkunal',
  portfolio: 'https://kunal3369.github.io/kunal_portfolio',
  resume: 'https://drive.google.com/file/d/1-LLl9gkrTZuV2wgvQHxsexDgLrKUqkjr/view?usp=sharing',
  photo: `${import.meta.env.BASE_URL}pp.JPG`,
}

export type NodeType = 'system' | 'orchestration' | 'ai' | 'tool' | 'data' | 'human' | 'infra'
export type NodeStatus = 'operational' | 'building' | 'testing'

export interface ArchNode {
  id: string
  label: string
  type: NodeType
  status: NodeStatus
  description: string
  layer: number
  column: number
}

export interface ArchEdge {
  from: string
  to: string
  label?: string
}

export interface Architecture {
  nodes: ArchNode[]
  edges: ArchEdge[]
}

export const overviewArchitecture: Architecture = {
  nodes: [
    { id: 'ov-problems', label: 'Operational Problems', type: 'human', status: 'operational', description: 'Real business requirements and manual workflows that need automation.', layer: 0, column: 0 },
    { id: 'ov-arch', label: 'System Architecture', type: 'system', status: 'operational', description: 'Design decisions, tech selection, and system boundaries.', layer: 1, column: 0 },
    { id: 'ov-orch', label: 'AI Orchestration', type: 'orchestration', status: 'operational', description: 'Stateful workflow execution, tool integration, and agent coordination.', layer: 2, column: 0 },
    { id: 'ov-models', label: 'Models', type: 'ai', status: 'operational', description: 'Multi-provider LLM execution with routing and fallback.', layer: 3, column: 0 },
    { id: 'ov-tools', label: 'Tools & Data', type: 'tool', status: 'operational', description: 'MCP servers, RAG pipelines, vector search, and external integrations.', layer: 3, column: 1 },
    { id: 'ov-store', label: 'Storage', type: 'data', status: 'operational', description: 'PostgreSQL, vector embeddings, and persistent state.', layer: 3, column: 2 },
    { id: 'ov-prod', label: 'Production Systems', type: 'system', status: 'operational', description: 'Deployed, monitored, iterated AI applications serving real users.', layer: 4, column: 0 },
  ],
  edges: [
    { from: 'ov-problems', to: 'ov-arch' },
    { from: 'ov-arch', to: 'ov-orch' },
    { from: 'ov-orch', to: 'ov-models' },
    { from: 'ov-orch', to: 'ov-tools' },
    { from: 'ov-orch', to: 'ov-store' },
    { from: 'ov-models', to: 'ov-prod' },
    { from: 'ov-tools', to: 'ov-prod' },
    { from: 'ov-store', to: 'ov-prod' },
  ],
}

const agentforgeArchitecture: Architecture = {
  nodes: [
    { id: 'af-user', label: 'User', type: 'human', status: 'operational', description: 'End user interacting with the agent platform.', layer: 0, column: 0 },
    { id: 'af-api', label: 'FastAPI', type: 'system', status: 'operational', description: 'REST API server handling requests and session management.', layer: 1, column: 0 },
    { id: 'af-lg', label: 'LangGraph', type: 'orchestration', status: 'operational', description: 'Stateful workflow execution and conditional routing.', layer: 2, column: 0 },
    { id: 'af-mcp', label: 'MCP Tools', type: 'tool', status: 'operational', description: 'Model Context Protocol integration for external tool use.', layer: 3, column: 0 },
    { id: 'af-rag', label: 'RAG Pipeline', type: 'tool', status: 'operational', description: 'Retrieval-augmented generation with vector search.', layer: 3, column: 1 },
    { id: 'af-hil', label: 'Human Approval', type: 'human', status: 'operational', description: 'Human-in-the-loop validation gates for critical decisions.', layer: 3, column: 2 },
    { id: 'af-eval', label: 'Evaluation Suite', type: 'infra', status: 'building', description: 'Automated evaluation and regression testing for agent workflows.', layer: 3, column: 3 },
    { id: 'af-router', label: 'Model Router', type: 'orchestration', status: 'operational', description: 'Multi-provider routing with fallback and retry logic.', layer: 4, column: 0 },
    { id: 'af-oa', label: 'OpenAI', type: 'ai', status: 'operational', description: 'GPT-4o / GPT-4 for reasoning and generation.', layer: 5, column: 0 },
    { id: 'af-claude', label: 'Claude', type: 'ai', status: 'operational', description: 'Claude 3.5 for analysis and tool use.', layer: 5, column: 1 },
    { id: 'af-gemini', label: 'Gemini', type: 'ai', status: 'operational', description: 'Gemini 2.5 for multimodal and long-context tasks.', layer: 5, column: 2 },
    { id: 'af-db', label: 'PostgreSQL', type: 'data', status: 'operational', description: 'Session persistence, state storage, and audit logging.', layer: 6, column: 0 },
  ],
  edges: [
    { from: 'af-user', to: 'af-api' },
    { from: 'af-api', to: 'af-lg' },
    { from: 'af-lg', to: 'af-mcp' },
    { from: 'af-lg', to: 'af-rag' },
    { from: 'af-lg', to: 'af-hil' },
    { from: 'af-lg', to: 'af-eval' },
    { from: 'af-mcp', to: 'af-router' },
    { from: 'af-rag', to: 'af-router' },
    { from: 'af-hil', to: 'af-router' },
    { from: 'af-eval', to: 'af-router' },
    { from: 'af-router', to: 'af-oa' },
    { from: 'af-router', to: 'af-claude' },
    { from: 'af-router', to: 'af-gemini' },
    { from: 'af-oa', to: 'af-db' },
    { from: 'af-claude', to: 'af-db' },
    { from: 'af-gemini', to: 'af-db' },
  ],
}

const aigatewayArchitecture: Architecture = {
  nodes: [
    { id: 'ag-client', label: 'Client Application', type: 'system', status: 'operational', description: 'Any application consuming LLM capabilities through the gateway.', layer: 0, column: 0 },
    { id: 'ag-gateway', label: 'Unified Gateway', type: 'orchestration', status: 'operational', description: 'Central routing and control plane for all LLM requests.', layer: 1, column: 0 },
    { id: 'ag-auth', label: 'Authentication', type: 'tool', status: 'operational', description: 'API key validation, JWT verification, and tenant isolation.', layer: 2, column: 0 },
    { id: 'ag-routing', label: 'Intelligent Routing', type: 'orchestration', status: 'operational', description: 'Request routing based on model capabilities, cost, and latency.', layer: 2, column: 1 },
    { id: 'ag-retry', label: 'Retry Logic', type: 'tool', status: 'operational', description: 'Automatic retry with exponential backoff on transient failures.', layer: 2, column: 2 },
    { id: 'ag-cb', label: 'Circuit Breaker', type: 'tool', status: 'operational', description: 'Prevents cascading failures by detecting provider degradation.', layer: 3, column: 0 },
    { id: 'ag-rate', label: 'Rate Control', type: 'tool', status: 'operational', description: 'Rate limiting and quota management per tenant.', layer: 3, column: 1 },
    { id: 'ag-obs', label: 'Observability', type: 'infra', status: 'building', description: 'Request tracing, token accounting, and performance monitoring.', layer: 3, column: 2 },
    { id: 'ag-oa', label: 'OpenAI', type: 'ai', status: 'operational', description: 'GPT-4o, GPT-4, GPT-3.5 model family.', layer: 4, column: 0 },
    { id: 'ag-claude', label: 'Claude', type: 'ai', status: 'operational', description: 'Claude 3.5 Sonnet and Haiku.', layer: 4, column: 1 },
    { id: 'ag-gemini', label: 'Gemini', type: 'ai', status: 'operational', description: 'Gemini 1.5 and 2.0 models.', layer: 4, column: 2 },
    { id: 'ag-groq', label: 'Groq', type: 'ai', status: 'operational', description: 'High-speed inference for LLaMA and open-weight models.', layer: 4, column: 3 },
  ],
  edges: [
    { from: 'ag-client', to: 'ag-gateway' },
    { from: 'ag-gateway', to: 'ag-auth' },
    { from: 'ag-gateway', to: 'ag-routing' },
    { from: 'ag-gateway', to: 'ag-retry' },
    { from: 'ag-auth', to: 'ag-cb' },
    { from: 'ag-routing', to: 'ag-rate' },
    { from: 'ag-retry', to: 'ag-obs' },
    { from: 'ag-cb', to: 'ag-oa' },
    { from: 'ag-cb', to: 'ag-claude' },
    { from: 'ag-rate', to: 'ag-gemini' },
    { from: 'ag-rate', to: 'ag-groq' },
    { from: 'ag-obs', to: 'ag-oa' },
    { from: 'ag-obs', to: 'ag-claude' },
    { from: 'ag-obs', to: 'ag-gemini' },
    { from: 'ag-obs', to: 'ag-groq' },
  ],
}

const jobhuntArchitecture: Architecture = {
  nodes: [
    { id: 'jh-config', label: 'Search Config', type: 'human', status: 'operational', description: 'User-defined search parameters and platform preferences.', layer: 0, column: 0 },
    { id: 'jh-browser', label: 'Browser Agent', type: 'system', status: 'operational', description: 'Autonomous browser navigation for job platform traversal.', layer: 0, column: 1 },
    { id: 'jh-platforms', label: 'Job Platforms', type: 'tool', status: 'operational', description: 'LinkedIn, Indeed, and other job board integration.', layer: 0, column: 2 },
    { id: 'jh-extract', label: 'Structured Extraction', type: 'tool', status: 'operational', description: 'LLM-powered extraction of structured job listing data.', layer: 0, column: 3 },
    { id: 'jh-ats', label: 'ATS Scoring', type: 'ai', status: 'operational', description: 'Resume compatibility scoring against job descriptions.', layer: 0, column: 4 },
    { id: 'jh-gen', label: 'Material Gen', type: 'ai', status: 'operational', description: 'Tailored resume and cover letter generation per job.', layer: 0, column: 5 },
    { id: 'jh-dash', label: 'Analytics Dashboard', type: 'infra', status: 'operational', description: 'Search trends, success rates, and application tracking.', layer: 0, column: 6 },
  ],
  edges: [
    { from: 'jh-config', to: 'jh-browser' },
    { from: 'jh-browser', to: 'jh-platforms' },
    { from: 'jh-platforms', to: 'jh-extract' },
    { from: 'jh-extract', to: 'jh-ats' },
    { from: 'jh-ats', to: 'jh-gen' },
    { from: 'jh-gen', to: 'jh-dash' },
  ],
}

export interface SystemData {
  id: string
  title: string
  subtitle: string
  status: string
  statusVariant: 'shipped' | 'testing' | 'building'
  problem: string
  what: string
  capabilities: string[]
  architecture: Architecture
  tech: string[]
  links: Record<string, string>
}

export const systems: SystemData[] = [
  {
    id: 'agentforge',
    title: 'AgentForge AI',
    subtitle: 'Agent Orchestration Platform',
    status: 'FINAL TESTING',
    statusVariant: 'testing',
    problem: 'Building reliable agent workflows requires orchestration, persistent state, tool integration, retrieval, approval gates, model routing, and evaluation.',
    what: 'Stateful AI agent orchestration platform for designing and executing multi-step agent workflows with persistent state, MCP tools, RAG, human approval gates, and multi-model execution.',
    capabilities: [
      'Stateful workflow execution',
      'LangGraph orchestration',
      'MCP tool integration',
      'RAG pipeline',
      'Human approval gates',
      'Multi-provider model execution',
      'Evaluation infrastructure',
    ],
    architecture: agentforgeArchitecture,
    tech: ['Python', 'FastAPI', 'LangGraph', 'MCP', 'PostgreSQL', 'pgvector'],
    links: {
      github: 'https://github.com/KUNAL3369/AgentForge-AI',
      caseStudy: '/case-study/agentforge',
    },
  },
  {
    id: 'aigateway',
    title: 'AIGateway',
    subtitle: 'Multi-Provider AI Gateway & Control Plane',
    status: 'FINAL TESTING',
    statusVariant: 'testing',
    problem: 'Applications using multiple LLM providers should not independently rebuild routing, retries, failover, authentication, quotas, and observability.',
    what: 'AI infrastructure layer for routing requests across multiple LLM providers with automatic failover, retries, circuit breaking, authentication, multi-tenancy, and observability.',
    capabilities: [
      'Multi-provider abstraction',
      'Intelligent routing',
      'Automatic failover',
      'Circuit breaking',
      'Authentication & multi-tenancy',
      'Observability',
      'SDK/CLI tooling',
      'Containerized deployment',
    ],
    architecture: aigatewayArchitecture,
    tech: ['Python', 'FastAPI', 'Docker', 'Kubernetes', 'OpenTelemetry'],
    links: {
      github: 'https://github.com/KUNAL3369/AI-Gateway',
      caseStudy: '/case-study/aigateway',
    },
  },
  {
    id: 'jobhunt',
    title: 'JobHunt AI',
    subtitle: 'Autonomous Job Search Agent',
    status: 'SHIPPED',
    statusVariant: 'shipped',
    problem: 'Job searching across multiple platforms is time-consuming, and standard search engines fail to evaluate resume ATS compatibility.',
    what: 'Autonomous browser agent that searches job platforms, extracts structured listings, evaluates ATS compatibility, and generates tailored application material.',
    capabilities: [
      'Autonomous browser navigation',
      'Structured job extraction',
      'ATS compatibility scoring',
      'Resume / cover letter generation',
      'Analytics dashboard',
    ],
    architecture: jobhuntArchitecture,
    tech: ['React', 'TypeScript', 'Redux Toolkit', 'AI Browser Agent', 'Groq/LLaMA', 'Recharts'],
    links: {
      live: 'https://jobhunt-ai-ochre.vercel.app',
      github: 'https://github.com/KUNAL3369/Jobhunt-AI',
      caseStudy: '/case-study/jobhunt',
    },
  },
]

export const secondaryProjects = [
  {
    title: 'AI Research Assistant',
    tag: 'RAG System',
    description: 'RAG document Q&A using pgvector retrieval with chunk-level source citations.',
    tech: ['Next.js 14', 'pgvector', 'Supabase', 'OpenAI/Groq'],
    links: {
      live: 'https://ai-research-assistant-five.vercel.app/',
      github: 'https://github.com/KUNAL3369/AI-Research-Assistant',
    },
  },
  {
    title: 'SkillPath AI',
    tag: 'Career Analyzer',
    description: 'AI career-gap analyzer that compares resumes with job descriptions and generates prioritized skill gaps and learning roadmaps.',
    tech: ['Next.js 14', 'Groq/LLaMA 3.3', 'TypeScript', 'jsPDF'],
    links: {
      live: 'https://skillpath-ai-brown.vercel.app/',
      github: 'https://github.com/KUNAL3369/skillpath-ai',
    },
  },
  {
    title: 'NoteFlow AI',
    tag: 'Meeting Intelligence',
    description: 'Transforms meeting transcripts into structured summaries, decisions, action items, owners, and deadlines.',
    tech: ['Next.js', 'OpenAI/Groq', 'TypeScript'],
    links: {
      live: 'https://note-flow-ai-three.vercel.app/',
      github: 'https://github.com/KUNAL3369/noteflow-ai',
    },
  },
  {
    title: 'Frontend Observability Platform',
    tag: 'Dashboard',
    description: 'Frontend error tracking, session replay, and observability dashboard with RBAC.',
    tech: ['React', 'TypeScript', 'D3.js', 'Node.js'],
    links: {
      live: 'https://frontend-observability-dashboard.netlify.app/',
      github: 'https://github.com/KUNAL3369/Frontend-Observability-Dashboard',
    },
  },
]

export const experiences = [
  {
    role: 'Applied AI Engineer',
    company: 'Cyber Sahayak',
    period: 'Feb 2026 – Present',
    location: 'Delhi-NCR',
    current: true,
    bullets: [
      'Replaced repetitive document transcription with an LLM-powered extraction pipeline using OpenAI/Claude/Gemini, structured field extraction, human review, and PostgreSQL persistence.',
      'Built a human-in-the-loop validation workflow so staff can verify extracted fields, override values, approve records, and maintain an audit trail before database writes.',
      'Replaced manual record lookup with semantic retrieval using vector embeddings and metadata filters, enabling natural-language search across the document corpus.',
      'Worked directly with the business owner to translate operational requirements and manual workflows into AI systems; owned architecture, implementation, deployment, and iteration across FastAPI, React, and PostgreSQL.',
    ],
  },
  {
    role: 'Software Engineer Intern',
    company: 'Boomxmedia',
    period: 'Oct 2025 – Dec 2025',
    location: 'Remote',
    current: false,
    bullets: [
      'Built and maintained a reusable React component library for internal dashboards, standardizing shared UI patterns and reducing feature development time by approximately 40%.',
      'Automated an internal reporting workflow using n8n and REST APIs, eliminating repetitive manual work and saving 3\u20134 hours of operational effort each week.',
    ],
  },
]

export const stackCategories = [
  { category: 'AI Systems', items: ['LangGraph', 'MCP', 'RAG', 'AI Agents', 'Agentic Workflows', 'Vector Search', 'Structured Outputs', 'Function Calling', 'Human-in-the-loop AI'], accent: true },
  { category: 'Models / Providers', items: ['OpenAI', 'Claude', 'Gemini', 'Groq'], accent: true },
  { category: 'Backend', items: ['Python', 'FastAPI', 'REST APIs', 'PostgreSQL'], accent: false },
  { category: 'Frontend', items: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS'], accent: false },
  { category: 'Infrastructure / Data', items: ['Docker', 'Kubernetes', 'OpenTelemetry', 'Supabase', 'pgvector', 'SQLite', 'Vercel'], accent: false },
]

export const aiDevelopmentTools = ['Claude Code', 'Cursor', 'OpenAI Codex', 'GitHub Copilot', 'OpenCode', 'Antigravity']

export interface DeepDive {
  problem: string
  decisions: string[]
  flow: string[]
  tradeoffs: string[]
  future: string[]
}

export const deepDives: Record<string, DeepDive> = {
  agentforge: {
    problem: 'Building reliable agent systems requires orchestration, state, tools, approvals and evaluation.',
    decisions: [
      'LangGraph chosen for stateful orchestration',
      'MCP for tool abstraction',
      'PostgreSQL for persistence',
      'Human approval before database writes',
    ],
    flow: ['User', 'FastAPI', 'LangGraph', 'MCP', 'RAG', 'LLM Router', 'PostgreSQL'],
    tradeoffs: [
      'Stateful graphs are more complex than stateless chains, but give the checkpointing and resumability agents need.',
      'A dedicated MCP layer adds an abstraction hop in exchange for pluggable tools.',
      'Human approval gates slow fully-autonomous flows, but prevent bad database writes.',
    ],
    future: ['Evaluation framework', 'Agent memory', 'Distributed execution', 'Visual workflow builder'],
  },
  aigateway: {
    problem: 'Every application talking to multiple LLM providers was rebuilding routing, retries, failover, auth and observability from scratch.',
    decisions: [
      'Unified gateway as a single control plane',
      'Intelligent routing by model capability, cost and latency',
      'Circuit breaking and retry with backoff as first-class concerns',
      'Multi-tenancy with per-tenant authentication and quotas',
      'OpenTelemetry for request tracing and token accounting',
    ],
    flow: ['Client App', 'Unified Gateway', 'Auth', 'Routing', 'Retry / Circuit Breaker', 'OpenAI / Claude / Gemini / Groq'],
    tradeoffs: [
      'A central gateway is a single point of failure unless run with redundancy.',
      'Provider abstraction reduces provider-specific flexibility at the edge.',
      'Observability adds overhead, so sampling and aggregation matter at scale.',
    ],
    future: ['Fine-grained quotas and budgets', 'Automatic model fallback scoring', 'Cost optimization advisor', 'Gateway-to-gateway federation'],
  },
  jobhunt: {
    problem: 'Job searching across multiple platforms is manual, and standard search engines do not evaluate resume ATS compatibility.',
    decisions: [
      'Autonomous browser agent for platform traversal',
      'LLM-powered structured extraction of job listings',
      'ATS compatibility scoring against the resume',
      'Per-job tailored resume and cover letter generation',
    ],
    flow: ['Search Config', 'Browser Agent', 'Job Platforms', 'Structured Extraction', 'ATS Scoring', 'Material Generation', 'Dashboard'],
    tradeoffs: [
      'Browser automation is brittle to markup changes, but avoids platform API limits.',
      'LLM extraction is slower than regex but handles unstructured listings well.',
      'Autonomous generation can over-tailor, so scoring gates material quality.',
    ],
    future: ['More job platforms', 'Application tracking and follow-ups', 'Interview question preparation', 'Success-rate analytics'],
  },
}

export const nowPage = {
  currentFocus: [
    'Finalizing AgentForge AI',
    'Finalizing AI Gateway',
    'Learning advanced agent evaluation',
    'Building autonomous AI engineering tools',
  ],
  books: [
    'Building LLM-Powered Applications',
    'Designing Machine Learning Systems',
    'The Pragmatic Programmer',
    'Deep Work',
  ],
  research: [
    'Agent evaluation and regression testing',
    'Reliable tool calling and MCP tool design',
    'Human-in-the-loop control patterns',
    'Observability for agentic systems',
  ],
  experiments: [
    'Autonomous AI engineering agents',
    'Multi-provider model routing with fallback',
    'Structured extraction over messy documents',
    'Vector search with metadata filtering',
  ],
  projects: [
    'AgentForge AI — stateful agent orchestration platform',
    'AIGateway — multi-provider AI gateway and control plane',
    'JobHunt AI — autonomous job search agent',
  ],
  learning: [
    'Advanced agent evaluation frameworks',
    'Distributed execution for agent workflows',
    'Kubernetes for AI infrastructure',
    'Observability patterns for production LLM systems',
  ],
}

export interface WritingArticle {
  title: string
  tag: string
  summary: string
  status: 'published' | 'draft'
}

export const writingArticles: WritingArticle[] = [
  { title: 'Lessons from building AI systems', tag: 'Systems', summary: 'What shipping real LLM products taught me about requirements, evaluation and iteration.', status: 'draft' },
  { title: 'Designing reliable agent workflows', tag: 'Agents', summary: 'State, tools, approval gates and failure handling in stateful multi-agent systems.', status: 'draft' },
  { title: 'Human-in-the-loop AI', tag: 'Design', summary: 'When to gate on human approval, and how to keep the loop fast without killing autonomy.', status: 'draft' },
  { title: 'Production RAG mistakes', tag: 'RAG', summary: 'Chunking, retrieval quality, citations and evaluation traps I hit in production.', status: 'draft' },
  { title: 'AI Gateway architecture', tag: 'Infrastructure', summary: 'Routing, failover, auth, quotas and observability for multi-provider LLM access.', status: 'draft' },
]

export const caseStudyCopy: Record<string, { tagline: string; overview: string[] }> = {
  agentforge: {
    tagline: 'A stateful agent orchestration platform for designing and executing reliable multi-step agent workflows.',
    overview: [
      'AgentForge AI is a platform for building stateful AI agents that need orchestration, tool access, retrieval, approval gates and multi-model execution.',
      'Built around LangGraph for stateful workflow execution, MCP for tool abstraction, PostgreSQL for persistence, and a model router that switches between providers.',
      'The core decision was to treat every agent workflow as a graph with checkpoints, so any run can pause for human approval, resume, and be audited later.',
    ],
  },
  aigateway: {
    tagline: 'A unified control plane for routing requests across multiple LLM providers with failover and observability.',
    overview: [
      'AIGateway is AI infrastructure: one entry point for every LLM request across OpenAI, Claude, Gemini and Groq.',
      'It centralizes authentication, multi-tenancy, intelligent routing, retries, circuit breaking, quotas and OpenTelemetry-based observability so applications do not rebuild these concerns.',
      'The design goal was to make provider failover invisible to the caller while keeping token usage and cost accountable per tenant.',
    ],
  },
  jobhunt: {
    tagline: 'An autonomous browser agent that searches job platforms, extracts listings and generates tailored application material.',
    overview: [
      'JobHunt AI automates the repetitive side of job searching across multiple platforms.',
      'A browser agent navigates job boards, LLM extraction normalizes listings into structured data, and ATS scoring evaluates resume compatibility for each role.',
      'Tailored resumes and cover letters are generated per job, and an analytics dashboard tracks search trends and success rates.',
    ],
  },
}

export interface Publication {
  id: string
  type: 'IEEE Conference' | 'Journal'
  title: string
  venue: string
  year: string
  topics: string[]
  problem: string
  approach: string
  outcome: string
  paperUrl: string
  doi: string
}

export const publications: Publication[] = [
  {
    id: 'qml-prognostics',
    type: 'IEEE Conference',
    title: 'Quantum Machine Learning for Rotating Machinery Prognostics and Health Management',
    venue: 'IEEE ICSCNA 2024',
    year: '2024',
    topics: [
      'Quantum Machine Learning',
      'Parameterized Quantum Circuits',
      'Variational Quantum Eigensolver',
      'QSVM',
      'Predictive Maintenance',
      'Fault Diagnosis',
    ],
    problem: 'Predictive maintenance of rotating machinery requires accurate fault detection using vibration signal analysis.',
    approach:
      'Designed a hybrid Quantum Machine Learning framework using parameterized quantum circuits combined with classical neural networks to classify bearing faults and evaluate multiple quantum gate configurations.',
    outcome: 'Published in IEEE ICSCNA 2024.',
    paperUrl: 'https://drive.google.com/file/d/18GQHqDw7xGMzVPEbCUx7o1SWSvrvFYHm/view?usp=sharing',
    doi: '#',
  },
  {
    id: 'smart-home-rl',
    type: 'Journal',
    title: 'Smart Home Power Optimization Through Advanced Deep Reinforcement Learning',
    venue: 'IJERCSE',
    year: 'February 2025',
    topics: [
      'Deep Reinforcement Learning',
      'A3C',
      'IoT',
      'Smart Homes',
      'Energy Optimization',
      'Energy Storage',
    ],
    problem: 'Residential energy management systems struggle to adapt to dynamic demand and renewable energy availability.',
    approach:
      'Designed an asynchronous reinforcement learning framework integrating IoT telemetry and Deep Reinforcement Learning to optimize household energy usage while balancing efficiency and user comfort.',
    outcome: 'Published in IJERCSE.',
    paperUrl: 'https://drive.google.com/file/d/1bgPLL_R8KWM3KNvyrMMnVsNOnYmQM8pb/view?usp=sharing',
    doi: '#',
  },
]
