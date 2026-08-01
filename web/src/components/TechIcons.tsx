import type { IconType } from 'react-icons'
import {
  SiLanggraph,
  SiModelcontextprotocol,
  SiClaude,
  SiPython,
  SiFastapi,
  SiPostgresql,
  SiTypescript,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiDocker,
  SiKubernetes,
  SiOpentelemetry,
  SiSupabase,
  SiSqlite,
  SiVercel,
  SiCursor,
  SiGithubcopilot,
} from 'react-icons/si'
import {
  Code,
  Cpu,
  Database,
  Layers,
  ScanSearch,
  Bot,
  Workflow,
  Braces,
  SquareFunction,
  Users,
  Server,
  Terminal,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'

export type AnyIcon = IconType | LucideIcon

export interface TechVisual {
  icon: AnyIcon
  color: string
}

/**
 * Technology → icon + accent color.
 *
 * Concrete tools with an official simple-icons mark use that mark (from
 * react-icons/si, bundled locally — no remote requests). Abstract concepts
 * (RAG, vector search, human-in-the-loop…) and tools without a reliable
 * official mark use a tasteful generic lucide icon, never an invented logo.
 */
export const techVisuals: Record<string, TechVisual> = {
  // AI Systems
  LangGraph: { icon: SiLanggraph, color: '#7C5CFC' },
  MCP: { icon: SiModelcontextprotocol, color: '#22D3EE' },
  RAG: { icon: Database, color: '#34D399' },
  'AI Agents': { icon: Bot, color: '#7C5CFC' },
  'Agentic Workflows': { icon: Workflow, color: '#22D3EE' },
  'Vector Search': { icon: ScanSearch, color: '#34D399' },
  'Structured Outputs': { icon: Braces, color: '#7C5CFC' },
  'Function Calling': { icon: SquareFunction, color: '#22D3EE' },
  'Human-in-the-loop AI': { icon: Users, color: '#34D399' },

  // Models / Providers (OpenAI, Gemini, Groq ship no simple-icons mark in this
  // react-icons version — use a tasteful generic lucide icon, never an invented logo)
  OpenAI: { icon: Sparkles, color: '#10A37F' },
  Claude: { icon: SiClaude, color: '#D97757' },
  Gemini: { icon: Layers, color: '#5B8DEF' },
  Groq: { icon: Cpu, color: '#F55036' },

  // Backend
  Python: { icon: SiPython, color: '#3776AB' },
  FastAPI: { icon: SiFastapi, color: '#009688' },
  'REST APIs': { icon: Server, color: '#22D3EE' },
  PostgreSQL: { icon: SiPostgresql, color: '#4169E1' },

  // Frontend
  TypeScript: { icon: SiTypescript, color: '#3178C6' },
  JavaScript: { icon: SiJavascript, color: '#F7DF1E' },
  React: { icon: SiReact, color: '#61DAFB' },
  'Next.js': { icon: SiNextdotjs, color: '#F4F7FB' },
  'Tailwind CSS': { icon: SiTailwindcss, color: '#38BDF8' },

  // Infrastructure / Data
  Docker: { icon: SiDocker, color: '#2496ED' },
  Kubernetes: { icon: SiKubernetes, color: '#326CE5' },
  OpenTelemetry: { icon: SiOpentelemetry, color: '#425CC7' },
  Supabase: { icon: SiSupabase, color: '#3FCF8E' },
  pgvector: { icon: Database, color: '#22D3EE' },
  SQLite: { icon: SiSqlite, color: '#0F80CC' },
  Vercel: { icon: SiVercel, color: '#F4F7FB' },

  // AI-assisted development
  'Claude Code': { icon: SiClaude, color: '#D97757' },
  Cursor: { icon: SiCursor, color: '#7C5CFC' },
  'OpenAI Codex': { icon: Code, color: '#10A37F' },
  'GitHub Copilot': { icon: SiGithubcopilot, color: '#F4F7FB' },
  OpenCode: { icon: Terminal, color: '#22D3EE' },
  Antigravity: { icon: Sparkles, color: '#7C5CFC' },
}

export const fallbackVisual: TechVisual = { icon: Sparkles, color: '#718096' }
