import ScrollReveal from './ScrollReveal'

const focusAreas = [
  {
    index: '01',
    title: 'Applied AI Applications',
    description: 'LLM-powered applications, document ingestion, OCR, and structured extraction pipelines.',
  },
  {
    index: '02',
    title: 'Agentic Workflows & RAG',
    description: 'LangGraph orchestration, pgvector retrieval, source-backed outputs, and human-in-the-loop approval.',
  },
  {
    index: '03',
    title: 'AI Evaluation & LLM Infrastructure',
    description: 'Deterministic regression evaluation, TypeScript inference gateways, provider adapters, and client SDKs.',
  },
]

export default function WhatIBuild() {
  return (
    <section id="build" className="py-16 md:py-24 bg-[color-mix(in_oklch,var(--bg)_62%,transparent)] border-t border-[var(--border-soft)]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-10 lg:gap-16 items-start">
        <ScrollReveal>
          <p className="text-[13px] font-medium text-[#e8a35e]">Core Focus</p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.025em] leading-tight mt-2 text-[var(--fg)]">
            Areas of Engineering
          </h2>
          <p className="text-[14px] text-[var(--fg-secondary)] leading-relaxed mt-3 max-w-[32ch]">
            End-to-end systems from document ingestion and retrieval to deterministic evaluation.
          </p>
        </ScrollReveal>

        <div className="divide-y divide-[var(--border-soft)] border-t border-b border-[var(--border-soft)]">
          {focusAreas.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.05} y={10}>
              <div className="py-6 grid grid-cols-1 sm:grid-cols-[64px_220px_1fr] gap-3 sm:gap-6 items-baseline">
                <span className="font-mono text-[12px] text-[#e8a35e] tabular-nums">{item.index}</span>
                <h3 className="text-[16px] font-medium text-[var(--fg)]">{item.title}</h3>
                <p className="text-[14px] text-[var(--fg-secondary)] leading-relaxed max-w-[60ch]">
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
