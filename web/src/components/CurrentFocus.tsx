import ScrollReveal from './ScrollReveal'

const items = [
  { label: 'Applied AI at Cyber Sahayak', sub: 'AI-powered applications & workflow automation', tag: 'PRODUCTION' },
  { label: 'ChangeGuard AI', sub: 'deterministic document extraction evaluation', tag: 'EVALUATION' },
  { label: 'OpsBridge AI', sub: 'LangGraph RAG workflow with human approval', tag: 'AGENTIC AI' },
  { label: 'AI-Gateway', sub: 'TypeScript LLM gateway & client SDK', tag: 'INFRA' },
]

export default function CurrentFocus() {
  return (
    <section id="focus" className="py-20 md:py-24 bg-[color-mix(in_oklch,var(--bg)_62%,transparent)] border-t border-[var(--border-soft)]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <ScrollReveal>
            <p className="text-[13px] font-medium text-[#e8a35e]">Current focus</p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.02em] leading-[1.06] mt-2 text-[var(--fg)]">
              Currently Building
            </h2>
            <p className="text-sm md:text-base text-[var(--fg-secondary)] mt-4 leading-relaxed max-w-[420px]">
              What I&apos;m working on right now. The full snapshot lives on the{' '}
              <a href="#/now" className="text-[#e8a35e] hover:underline underline-offset-4">
                /now
              </a>{' '}
              page.
            </p>
          </ScrollReveal>

          <div className="relative pl-5">
            <div className="absolute left-0 top-1 bottom-1 w-px bg-[var(--border)]" />
            <div className="space-y-6">
              {items.map((item, i) => (
                <ScrollReveal key={item.label} delay={i * 0.05} y={10}>
                  <div className="relative pl-6">
                    <span className="absolute -left-[25.5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#e8a35e] ring-4 ring-[var(--bg)]" />
                    <span className="text-[11px] font-mono text-[var(--fg-muted-3)]">
                      {item.tag}
                    </span>
                    <h3 className="text-base font-medium text-[var(--fg)] mt-1">{item.label}</h3>
                    <p className="text-sm text-[var(--fg-muted-3)] mt-0.5">{item.sub}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
