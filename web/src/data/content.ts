export const personal = {
  name: 'Kunal Prabhakar',
  title: 'Applied AI Engineer',
  headline: 'Applied AI Engineer | LLM Applications, RAG & Agentic Workflows | AI Evaluation & Reliability',
  tagline: 'Applied AI Engineer | LLM Applications, RAG & Agentic Workflows | AI Evaluation & Reliability',
  description:
    'Applied AI Engineer with hands-on experience building LLM-powered applications, document processing pipelines, RAG systems and multi-provider integrations. Skilled in Python, FastAPI, TypeScript and full-stack AI development, with independent projects focused on agentic workflows, AI evaluation and reliable LLM infrastructure.',
  location: 'New Delhi, India',
  email: 'kunal.prabhakar3082@gmail.com',
  github: 'https://github.com/KUNAL3369',
  linkedin: 'https://www.linkedin.com/in/prabhakarkunal/',
  portfolio: 'https://kunal3369.github.io/kunal_portfolio/',
  resume: `${import.meta.env.BASE_URL}Kunal_Prabhakar_Applied_AI_Engineer_Resume.pdf`,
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
    { id: 'ov-orch', label: 'AI Orchestration', type: 'orchestration', status: 'operational', description: 'Stateful workflow execution, retrieval, and human-in-the-loop gates.', layer: 2, column: 0 },
    { id: 'ov-models', label: 'Models & Gateways', type: 'ai', status: 'operational', description: 'Multi-provider LLM integration with unified request normalization.', layer: 3, column: 0 },
    { id: 'ov-tools', label: 'RAG & Evaluation', type: 'tool', status: 'operational', description: 'Vector retrieval, deterministic extraction evaluation, and regression checks.', layer: 3, column: 1 },
    { id: 'ov-store', label: 'Storage', type: 'data', status: 'operational', description: 'PostgreSQL, pgvector embeddings, and persistent audit/eval records.', layer: 3, column: 2 },
    { id: 'ov-prod', label: 'Reliable AI Systems', type: 'system', status: 'operational', description: 'Tested, auditable, full-stack AI applications.', layer: 4, column: 0 },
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

const changeguardArchitecture: Architecture = {
  nodes: [
    { id: 'cg-inputs', label: 'Baseline & Candidate Results', type: 'data', status: 'operational', description: 'Extraction outputs from baseline and candidate runs across 25 synthetic invoice fixtures.', layer: 0, column: 0 },
    { id: 'cg-eval', label: 'Deterministic Evaluator', type: 'orchestration', status: 'operational', description: 'Reproducible Python evaluation engine comparing extraction outputs.', layer: 1, column: 0 },
    { id: 'cg-compare', label: 'Field-Level Comparison', type: 'tool', status: 'operational', description: 'Structured comparison across individual invoice fields.', layer: 2, column: 0 },
    { id: 'cg-regress', label: 'Regression Findings', type: 'ai', status: 'operational', description: 'Identifies field-level regressions between baseline and candidate runs.', layer: 3, column: 0 },
    { id: 'cg-evidence', label: 'Release Decision Evidence', type: 'system', status: 'operational', description: 'Persisted evaluation runs in PostgreSQL supporting evidence-based release decisions.', layer: 4, column: 0 },
  ],
  edges: [
    { from: 'cg-inputs', to: 'cg-eval' },
    { from: 'cg-eval', to: 'cg-compare' },
    { from: 'cg-compare', to: 'cg-regress' },
    { from: 'cg-regress', to: 'cg-evidence' },
  ],
}

const opsbridgeArchitecture: Architecture = {
  nodes: [
    { id: 'ob-req', label: 'User Request', type: 'human', status: 'operational', description: 'Operational request entering the workflow.', layer: 0, column: 0 },
    { id: 'ob-ret', label: 'pgvector Retrieval', type: 'tool', status: 'operational', description: 'Retrieval-augmented generation grounding recommendations in source records.', layer: 1, column: 0 },
    { id: 'ob-rec', label: 'Evidence-Backed Recommendation', type: 'ai', status: 'operational', description: 'LangGraph-orchestrated recommendation citing retrieved sources.', layer: 2, column: 0 },
    { id: 'ob-hitl', label: 'Human Approval', type: 'human', status: 'operational', description: 'Mandatory human-in-the-loop approval gate prior to execution.', layer: 3, column: 0 },
    { id: 'ob-sim', label: 'Simulated Execution', type: 'orchestration', status: 'operational', description: 'Controlled simulated execution guarded by idempotency keys and DB uniqueness constraints.', layer: 4, column: 0 },
    { id: 'ob-audit', label: 'Append-Only Audit Trail', type: 'data', status: 'operational', description: 'PostgreSQL append-only audit records for workflow traceability.', layer: 5, column: 0 },
  ],
  edges: [
    { from: 'ob-req', to: 'ob-ret' },
    { from: 'ob-ret', to: 'ob-rec' },
    { from: 'ob-rec', to: 'ob-hitl' },
    { from: 'ob-hitl', to: 'ob-sim' },
    { from: 'ob-sim', to: 'ob-audit' },
  ],
}

const aigatewayArchitecture: Architecture = {
  nodes: [
    { id: 'ag-client', label: 'Client Application', type: 'system', status: 'operational', description: 'TypeScript/Node.js applications consuming LLM capabilities.', layer: 0, column: 0 },
    { id: 'ag-sdk', label: 'Client SDK', type: 'tool', status: 'operational', description: 'Shared TypeScript client SDK for calling the gateway.', layer: 1, column: 0 },
    { id: 'ag-gateway', label: 'Unified Gateway', type: 'orchestration', status: 'operational', description: 'Node.js & Fastify service exposing a shared inference interface.', layer: 2, column: 0 },
    { id: 'ag-adapters', label: 'Provider Adapters', type: 'tool', status: 'operational', description: 'Provider abstraction layer normalizing model requests and streaming where supported.', layer: 3, column: 0 },
    { id: 'ag-providers', label: 'Model Providers', type: 'ai', status: 'operational', description: 'Upstream LLM provider endpoints behind a unified interface.', layer: 4, column: 0 },
    { id: 'ag-resp', label: 'Normalized Response', type: 'system', status: 'operational', description: 'Consistent response format returned to the client application.', layer: 5, column: 0 },
  ],
  edges: [
    { from: 'ag-client', to: 'ag-sdk' },
    { from: 'ag-sdk', to: 'ag-gateway' },
    { from: 'ag-gateway', to: 'ag-adapters' },
    { from: 'ag-adapters', to: 'ag-providers' },
    { from: 'ag-providers', to: 'ag-resp' },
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
    id: 'changeguard',
    title: 'ChangeGuard AI',
    subtitle: 'AI Evaluation & Reliability',
    status: 'FLAGSHIP 01',
    statusVariant: 'shipped',
    problem:
      'A deterministic evaluation system for comparing baseline and candidate AI document extraction results, identifying field-level regressions and supporting evidence-based release decisions.',
    what: 'Deterministic Python evaluation system for field-level comparison of baseline and candidate document extraction runs across 25 synthetic invoice fixtures, with PostgreSQL evaluation run persistence.',
    capabilities: [
      'Field-level extraction comparison',
      'Deterministic evaluation',
      'Regression detection',
      'Baseline vs. candidate inspection',
      'Evaluation run persistence',
      'Release decision evidence',
      '25 synthetic invoice fixtures',
    ],
    architecture: changeguardArchitecture,
    tech: ['Python', 'PostgreSQL', 'pytest', 'Document Extraction Evaluation'],
    links: {
      github: 'https://github.com/KUNAL3369/changeguard-ai',
      caseStudy: '/case-study/changeguard',
    },
  },
  {
    id: 'opsbridge',
    title: 'OpsBridge AI',
    subtitle: 'Agentic AI & RAG',
    status: 'FLAGSHIP 02',
    statusVariant: 'shipped',
    problem:
      'A retrieval-backed AI workflow system combining LangGraph orchestration, evidence-based recommendations, human approval and auditable simulated execution.',
    what: 'Retrieval-augmented workflow system built with Python, FastAPI, LangGraph, PostgreSQL/pgvector, and React/TypeScript, featuring human-in-the-loop approval and controlled simulated execution.',
    capabilities: [
      'Retrieval-augmented generation',
      'Source-backed recommendations',
      'LangGraph workflow orchestration',
      'Human-in-the-loop approval',
      'Controlled simulated execution',
      'Idempotency & DB uniqueness constraints',
      'Append-only audit records',
    ],
    architecture: opsbridgeArchitecture,
    tech: ['Python', 'FastAPI', 'LangGraph', 'PostgreSQL', 'pgvector', 'React', 'TypeScript'],
    links: {
      github: 'https://github.com/KUNAL3369/opsbridge-ai',
      caseStudy: '/case-study/opsbridge',
    },
  },
  {
    id: 'aigateway',
    title: 'AI-Gateway',
    subtitle: 'LLM Infrastructure & Developer Tools',
    status: 'FLAGSHIP 03',
    statusVariant: 'shipped',
    problem:
      'A TypeScript-based LLM gateway and client SDK that provide a shared inference interface across model provider adapters.',
    what: 'TypeScript LLM gateway built with Node.js and Fastify, paired with a client SDK and provider adapters to normalize model requests across providers.',
    capabilities: [
      'Unified inference interface',
      'Multi-provider integration',
      'Provider abstraction',
      'Model request normalization',
      'Client SDK integration',
      'Streaming (where supported)',
    ],
    architecture: aigatewayArchitecture,
    tech: ['TypeScript', 'Node.js', 'Fastify', 'LLM Provider Adapters', 'Client SDK'],
    links: {
      github: 'https://github.com/KUNAL3369/AI-Gateway',
      caseStudy: '/case-study/aigateway',
    },
  },
]

export interface SecondaryProject {
  title: string
  tag: string
  description: string
  tech: string[]
  links: {
    github?: string
    live?: string
  }
}

export const secondaryProjects: SecondaryProject[] = [
  {
    title: 'BookLeaf Publishing',
    tag: 'AI Workflow',
    description:
      'AI-assisted author support ticket management with role-scoped workflows, Gemini integration and human review.',
    tech: ['Next.js', 'Express', 'Gemini'],
    links: {
      github: 'https://github.com/KUNAL3369/BookLeaf-Publishing',
    },
  },
  {
    title: 'JobHunt AI',
    tag: 'Career Tooling',
    description:
      'AI-assisted résumé compatibility analysis, application preparation and career dashboard.',
    tech: ['React', 'TypeScript'],
    links: {
      github: 'https://github.com/KUNAL3369/Jobhunt-AI',
    },
  },
]

export interface ExperienceItem {
  role: string
  company: string
  period: string
  location: string
  current: boolean
  summary: string
}

export const experiences: ExperienceItem[] = [
  {
    role: 'Applied AI Engineer',
    company: 'Cyber Sahayak',
    period: 'February 2026 – Present',
    location: 'Full-time',
    current: true,
    summary:
      'Developing AI-powered applications and office workflow automation using modern AI and full-stack engineering technologies.',
  },
  {
    role: 'Teaching Assistant — AI and Deep Learning',
    company: 'Vignan University',
    period: 'July 2023 – April 2025',
    location: 'Academic',
    current: false,
    summary:
      'Supported teaching in artificial intelligence and deep learning through tutorials, assignments and student mentoring.',
  },
]

export interface EducationItem {
  degree: string
  field: string
  institution: string
  period: string
  detail?: string
}

export const education: EducationItem[] = [
  {
    degree: 'Master of Technology (M.Tech)',
    field: 'Computer Science and Engineering',
    institution: 'Vignan University',
    period: 'July 2023 – May 2026',
    detail: 'CGPA: 8.03/10',
  },
  {
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Electronics and Communication Engineering',
    institution: 'National Institute of Technology Hamirpur',
    period: 'Graduated October 2020',
  },
]

export const stackCategories = [
  {
    category: 'Applied AI',
    items: [
      'Large Language Models',
      'Retrieval-Augmented Generation',
      'Agentic Workflows',
      'LangGraph',
      'Document Processing',
      'OCR',
      'Structured Extraction',
      'Vector Retrieval',
      'Human-in-the-loop AI',
      'AI Evaluation',
      'Regression Testing',
    ],
    accent: true,
  },
  {
    category: 'Backend',
    items: ['Python', 'FastAPI', 'Node.js', 'Fastify', 'REST APIs'],
    accent: false,
  },
  {
    category: 'Frontend',
    items: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS'],
    accent: false,
  },
  {
    category: 'Data',
    items: ['PostgreSQL', 'pgvector', 'Supabase', 'SQLAlchemy', 'Alembic'],
    accent: false,
  },
  {
    category: 'Engineering & Deployment',
    items: ['Docker', 'Docker Compose', 'Git', 'GitHub Actions', 'CI/CD', 'pytest', 'VPS Deployment'],
    accent: false,
  },
]

export const aiDevelopmentTools = [
  'Claude Code',
  'OpenAI Codex',
  'Cursor',
  'GitHub Copilot',
  'OpenCode',
  'Antigravity',
]

export interface DeepDive {
  problem: string
  decisions: string[]
  flow: string[]
  tradeoffs: string[]
  future: string[]
}

export const deepDives: Record<string, DeepDive> = {
  changeguard: {
    problem:
      'Prompt or model updates in document extraction pipelines can introduce silent field-level regressions unless baseline and candidate outputs are compared deterministically.',
    decisions: [
      'Deterministic Python evaluator for reproducible baseline vs. candidate comparison',
      'Field-level diffing to pinpoint exact extraction regressions',
      '25 synthetic invoice fixtures for repeatable regression testing',
      'PostgreSQL persistence for evaluation runs and release decision evidence',
    ],
    flow: [
      'Baseline & Candidate Results',
      'Deterministic Evaluator',
      'Field-Level Comparison',
      'Regression Findings',
      'Release Decision Evidence',
    ],
    tradeoffs: [
      'Synthetic invoice fixtures provide deterministic reproducibility rather than full production document diversity.',
      'Field-level exact/structured checks prioritize clear regression signals over subjective LLM-as-judge scoring.',
    ],
    future: [
      'Expanded document fixture coverage',
      'CI release gate integration',
      'Rich comparison reporting exports',
    ],
  },
  opsbridge: {
    problem:
      'Operational AI workflows need grounded retrieval, explicit human oversight before actions, and auditable execution records.',
    decisions: [
      'pgvector retrieval for source-backed recommendations',
      'LangGraph for structured multi-step workflow orchestration',
      'Mandatory human-in-the-loop approval before simulated execution',
      'Idempotency keys, database uniqueness constraints, and append-only audit records in PostgreSQL',
    ],
    flow: [
      'User Request',
      'Retrieval',
      'Evidence-Backed Recommendation',
      'Human Approval',
      'Simulated Execution',
      'Audit Trail',
    ],
    tradeoffs: [
      'Execution is intentionally simulated rather than wired to live production side effects, keeping the system safe for workflow verification.',
      'Human approval gates add latency in exchange for explicit review before state changes.',
    ],
    future: [
      'Extended connector adapters',
      'Evaluation benchmarks for retrieval relevance',
      'Role-based approval policies',
    ],
  },
  aigateway: {
    problem:
      'Applications integrating multiple LLM providers often duplicate request formatting and SDK glue code across each provider.',
    decisions: [
      'TypeScript + Node.js + Fastify for a lightweight, typed gateway service',
      'Provider adapter pattern to abstract differences behind a shared inference interface',
      'Dedicated Client SDK for consistent application integration',
      'Request normalization and streaming support where supported by the adapter',
    ],
    flow: [
      'Client Application',
      'Client SDK',
      'Unified Gateway',
      'Provider Adapters',
      'Model Provider',
      'Normalized Response',
    ],
    tradeoffs: [
      'A unified request/response schema simplifies multi-provider switching while limiting exposure of provider-specific parameters.',
      'Streaming behavior depends on what each underlying provider adapter supports.',
    ],
    future: [
      'Additional provider adapters',
      'Expanded streaming test coverage',
      'Extended SDK ergonomics',
    ],
  },
}

export const nowPage = {
  currentFocus: [
    'Developing AI-powered applications and workflow automation at Cyber Sahayak',
    'Refining ChangeGuard AI deterministic extraction evaluation',
    'Iterating on OpsBridge AI retrieval and approval workflows',
    'Maintaining AI-Gateway TypeScript inference interface & SDK',
  ],
  books: [
    'Building LLM-Powered Applications',
    'Designing Machine Learning Systems',
    'The Pragmatic Programmer',
    'Deep Work',
  ],
  research: [
    'Deterministic AI evaluation and regression testing',
    'Retrieval-augmented generation quality and citations',
    'Human-in-the-loop control patterns',
    'Reliable multi-provider LLM integration',
  ],
  experiments: [
    'Field-level document extraction evaluation',
    'LangGraph workflows with human approval gates',
    'Unified TypeScript LLM provider adapters',
    'Vector retrieval with pgvector',
  ],
  projects: [
    'ChangeGuard AI — deterministic document extraction evaluation',
    'OpsBridge AI — retrieval-backed workflow with human approval & simulated execution',
    'AI-Gateway — TypeScript LLM gateway and client SDK',
  ],
  learning: [
    'AI evaluation frameworks and regression suites',
    'Retrieval quality diagnostics',
    'Reliable full-stack AI deployment patterns',
  ],
}

export interface WritingArticle {
  title: string
  tag: string
  summary: string
  status: 'published' | 'draft'
}

export const writingArticles: WritingArticle[] = [
  { title: 'Deterministic evaluation for document extraction', tag: 'Evaluation', summary: 'Draft notes on comparing baseline and candidate extraction runs at the field level.', status: 'draft' },
  { title: 'Human-in-the-loop AI workflows', tag: 'Agents', summary: 'Draft notes on LangGraph orchestration, approval gates, and append-only audit trails.', status: 'draft' },
  { title: 'Normalizing multi-provider LLM requests in TypeScript', tag: 'Infrastructure', summary: 'Draft notes on designing provider adapters and a shared client SDK.', status: 'draft' },
]

export const caseStudyCopy: Record<string, { tagline: string; overview: string[] }> = {
  changeguard: {
    tagline:
      'A deterministic evaluation system for comparing baseline and candidate AI document extraction results, identifying field-level regressions and supporting evidence-based release decisions.',
    overview: [
      'ChangeGuard AI is built in Python with PostgreSQL persistence and pytest to evaluate document extraction changes before release.',
      'It compares baseline and candidate extraction outputs field by field across 25 synthetic invoice fixtures, surfacing exact regressions deterministically.',
      'Evaluation runs are persisted so teams can inspect baseline versus candidate behavior and base release decisions on concrete evidence.',
    ],
  },
  opsbridge: {
    tagline:
      'A retrieval-backed AI workflow system combining LangGraph orchestration, evidence-based recommendations, human approval and auditable simulated execution.',
    overview: [
      'OpsBridge AI pairs Python, FastAPI, LangGraph, and PostgreSQL with pgvector on the backend with a React and TypeScript interface.',
      'Incoming requests trigger vector retrieval to produce source-backed recommendations, which pause at a human-in-the-loop approval step.',
      'Approved actions run through controlled simulated execution protected by idempotency keys, database uniqueness constraints, and append-only audit records.',
    ],
  },
  aigateway: {
    tagline:
      'A TypeScript-based LLM gateway and client SDK that provide a shared inference interface across model provider adapters.',
    overview: [
      'AI-Gateway is built with TypeScript, Node.js, and Fastify to provide a unified inference interface across multiple model provider adapters.',
      'A companion Client SDK lets applications send normalized model requests without coupling directly to individual provider APIs.',
      'Streaming is supported where implemented by the underlying provider adapter.',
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
