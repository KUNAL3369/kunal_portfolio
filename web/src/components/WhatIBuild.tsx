import { Bot, Network, FileSearch, Server, Workflow } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

const items = [
  { icon: Bot, title: 'Applied AI Applications', description: 'LLM-powered software solving real business workflows.' },
  { icon: Network, title: 'AI Agent Systems', description: 'Stateful multi-agent orchestration with LangGraph and MCP.' },
  { icon: FileSearch, title: 'Document Intelligence', description: 'Extraction, validation, semantic search and approval workflows.' },
  { icon: Server, title: 'AI Infrastructure', description: 'Gateways, routing, observability, authentication and deployment.' },
  { icon: Workflow, title: 'Workflow Automation', description: 'Replacing repetitive operational work with AI-assisted systems.' },
]

export default function WhatIBuild() {
  return (
    <section id="build" className="py-20 md:py-24 relative bg-[var(--bg)] overflow-hidden">
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-40" />
      <div className="absolute inset-0 bg-radial-accent pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-5 lg:px-6 relative z-10">
        <ScrollReveal>
          <span className="text-[11px] font-mono text-[var(--fg-muted)] tracking-[0.3em] uppercase">What I Build</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] leading-[0.98] mt-3 text-[var(--fg)]">
            The kinds of production AI systems I design and ship.
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 mt-10 md:mt-14">
          {items.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.05} y={20}>
              <article className="group h-full bg-[var(--surface)] border border-[var(--border)] rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(124,92,252,0.35)] hover:shadow-[0_0_16px_rgba(124,92,252,0.12)]">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-lg bg-[var(--bg)] border border-[var(--border)] flex items-center justify-center text-[#7C5CFC]">
                    <item.icon size={18} />
                  </div>
                  <span className="text-[10px] font-mono text-[var(--fg-muted)]">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="text-base font-semibold text-[var(--fg)] mt-5">{item.title}</h3>
                <p className="text-sm text-[var(--fg-secondary)] leading-relaxed mt-1.5">{item.description}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
