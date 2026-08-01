import ScrollReveal from './ScrollReveal'

const items = [
  { label: 'Finalizing AgentForge AI', sub: 'agent orchestration platform', tag: 'PLATFORM' },
  { label: 'Finalizing AI Gateway', sub: 'multi-provider control plane', tag: 'INFRA' },
  { label: 'Learning advanced agent evaluation', sub: 'evals, regression, reliability', tag: 'RESEARCH' },
  { label: 'Building autonomous AI engineering tools', sub: 'agents that build software', tag: 'EXPERIMENT' },
]

export default function CurrentFocus() {
  return (
    <section id="focus" className="py-20 md:py-24 relative bg-[var(--bg)] overflow-hidden">
      <div className="absolute inset-0 bg-radial-accent pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-5 lg:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <ScrollReveal>
            <span className="text-[11px] font-mono text-[var(--fg-muted)] tracking-[0.3em] uppercase">Current Focus</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] leading-[0.98] mt-3 text-[var(--fg)]">
              Currently Building
            </h2>
            <p className="text-sm md:text-base text-[var(--fg-secondary)] mt-4 leading-relaxed max-w-[420px]">
              What I&apos;m working on right now. The full snapshot lives on the{' '}
              <a href="#/now" className="text-[#7C5CFC] hover:text-[#8D73FF] underline-offset-4 hover:underline">
                /now
              </a>{' '}
              page.
            </p>
          </ScrollReveal>

          <div className="relative pl-5">
            <div className="absolute left-0 top-1 bottom-1 w-px bg-[var(--border)]" />
            <div className="space-y-6">
              {items.map((item, i) => (
                <ScrollReveal key={item.label} delay={i * 0.06} y={16}>
                  <div className="relative pl-6">
                    <span className="absolute -left-[25.5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#7C5CFC] ring-4 ring-[#7C5CFC]/15" />
                    <div className="flex items-center gap-2.5">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#7C5CFC]/10 text-[#7C5CFC] tracking-widest uppercase">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-[var(--fg)] mt-2">{item.label}</h3>
                    <p className="text-sm text-[var(--fg-muted)] mt-0.5">{item.sub}</p>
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
