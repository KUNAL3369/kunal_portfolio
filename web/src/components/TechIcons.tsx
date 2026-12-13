import type { IconType } from 'react-icons'
import {
  SiLanggraph,
  SiClaude,
  SiPython,
  SiFastapi,
  SiNodedotjs,
  SiFastify,
  SiPostgresql,
  SiTypescript,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiDocker,
  SiGit,
  SiGithubactions,
  SiPytest,
  SiSupabase,
  SiSqlalchemy,
  SiCursor,
  SiGithubcopilot,
} from 'react-icons/si'
import {
  Code,
  Database,
  ScanSearch,
  Bot,
  Workflow,
  Braces,
  Users,
  Server,
  Terminal,
  Sparkles,
  FileSearch,
  ShieldCheck,
  GitBranch,
  Cloud,
  type LucideIcon,
} from 'lucide-react'

export type AnyIcon = IconType | LucideIcon

export interface TechVisual {
  icon: AnyIcon
  color: string
}

export const techVisuals: Record<string, TechVisual> = {
  // Applied AI
  'Large Language Models': { icon: Bot, color: '#7C5CFC' },
  'Retrieval-Augmented Generation': { icon: Database, color: '#34D399' },
  'Agentic Workflows': { icon: Workflow, color: '#22D3EE' },
  LangGraph: { icon: SiLanggraph, color: '#7C5CFC' },
  'Document Processing': { icon: FileSearch, color: '#22D3EE' },
  OCR: { icon: ScanSearch, color: '#34D399' },
  'Structured Extraction': { icon: Braces, color: '#7C5CFC' },
  'Vector Retrieval': { icon: ScanSearch, color: '#22D3EE' },
  'Human-in-the-loop AI': { icon: Users, color: '#34D399' },
  'AI Evaluation': { icon: ShieldCheck, color: '#7C5CFC' },
  'Regression Testing': { icon: ShieldCheck, color: '#FBBF24' },

  // Backend
  Python: { icon: SiPython, color: '#3776AB' },
  FastAPI: { icon: SiFastapi, color: '#009688' },
  'Node.js': { icon: SiNodedotjs, color: '#339933' },
  Fastify: { icon: SiFastify, color: '#F4F7FB' },
  'REST APIs': { icon: Server, color: '#22D3EE' },

  // Frontend
  TypeScript: { icon: SiTypescript, color: '#3178C6' },
  JavaScript: { icon: SiJavascript, color: '#F7DF1E' },
  React: { icon: SiReact, color: '#61DAFB' },
  'Next.js': { icon: SiNextdotjs, color: '#F4F7FB' },
  'Tailwind CSS': { icon: SiTailwindcss, color: '#38BDF8' },

  // Data
  PostgreSQL: { icon: SiPostgresql, color: '#4169E1' },
  pgvector: { icon: Database, color: '#22D3EE' },
  Supabase: { icon: SiSupabase, color: '#3FCF8E' },
  SQLAlchemy: { icon: SiSqlalchemy, color: '#D71F00' },
  Alembic: { icon: GitBranch, color: '#34D399' },

  // Engineering & Deployment
  Docker: { icon: SiDocker, color: '#2496ED' },
  'Docker Compose': { icon: SiDocker, color: '#2496ED' },
  Git: { icon: SiGit, color: '#F05032' },
  'GitHub Actions': { icon: SiGithubactions, color: '#2088FF' },
  'CI/CD': { icon: Workflow, color: '#34D399' },
  pytest: { icon: SiPytest, color: '#0A9EDC' },
  'VPS Deployment': { icon: Cloud, color: '#22D3EE' },

  // AI-assisted development tools
  'Claude Code': { icon: SiClaude, color: '#D97757' },
  'OpenAI Codex': { icon: Code, color: '#10A37F' },
  Cursor: { icon: SiCursor, color: '#7C5CFC' },
  'GitHub Copilot': { icon: SiGithubcopilot, color: '#F4F7FB' },
  OpenCode: { icon: Terminal, color: '#22D3EE' },
  Antigravity: { icon: Sparkles, color: '#7C5CFC' },
}

export const fallbackVisual: TechVisual = { icon: Sparkles, color: '#718096' }
