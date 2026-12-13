import ScrollReveal from './ScrollReveal'

const focusAreas = [
  {
    title: 'Applied AI Applications',
    description: 'LLM-powered applications, document ingestion, OCR, and structured extraction pipelines.',
  },
  {
    title: 'Agentic Workflows & RAG',
    description: 'LangGraph orchestration, pgvector retrieval, source-backed outputs, and human-in-the-loop approval.',
  },
  {
    title: 'AI Evaluation & LLM Infrastructure',
    description: 'Deterministic regression evaluation, TypeScript inference gateways, provider adapters, and client SDKs.',
  },
]

export default function WhatIBuild() {
  return (
    <section id="build" className="py-16 md:py-20 bg-[var(--bg)] border-t border-[var(--border-soft)]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <p className="text-[13px] font-medium text-[#34D399]">Core Focus</p>
          <h2 className="text-2xl md:text-4xl font-semibold tracking-[-0.02em] leading-tight mt-2 text-[var(--fg)]">
            Areas of Engineering
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
          {focusAreas.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.04} y={10}>
              <div className="border-t border-[var(--border-hi)] pt-5">
                <h3 className="text-[16px] font-medium text-[var(--fg)]">{item.title}</h3>
                <p className="text-[14px] text-[var(--fg-secondary)] leading-relaxed mt-2">{item.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
