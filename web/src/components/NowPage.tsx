import { nowPage } from '../data/content'
import ScrollReveal from './ScrollReveal'

const sections = [
  { label: 'Current Focus', items: nowPage.currentFocus },
  { label: 'Books', items: nowPage.books },
  { label: 'Research', items: nowPage.research },
  { label: 'Experiments', items: nowPage.experiments },
  { label: 'Current Projects', items: nowPage.projects },
  { label: 'Learning Goals', items: nowPage.learning },
]

export default function NowPage() {
  return (
    <div className="min-h-screen bg-[color-mix(in_oklch,var(--bg)_62%,transparent)] pt-28 pb-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-30" />
      <div className="absolute inset-0 bg-radial-accent pointer-events-none" />

      <div className="max-w-[720px] mx-auto px-5 lg:px-6 relative z-10">
        <ScrollReveal>
          <span className="text-[11px] font-mono text-[#7C5CFC] tracking-[0.3em] uppercase">Now</span>
          <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] leading-[0.98] mt-3 text-[var(--fg)]">
            What I&apos;m working on.
          </h1>
          <p className="text-sm md:text-base text-[var(--fg-muted)] mt-4 leading-relaxed">
            Inspired by Derek Sivers&apos; now pages — a snapshot of my current focus. Last updated December 2026.
          </p>
        </ScrollReveal>

        <div className="mt-12 space-y-12">
          {sections.map((s, i) => (
            <ScrollReveal key={s.label} delay={i * 0.03} y={16}>
              <section>
                <h2 className="text-[11px] font-mono text-[#7C5CFC] tracking-[0.3em] uppercase">{s.label}</h2>
                <ul className="mt-4 space-y-2.5">
                  {s.items.map(item => (
                    <li key={item} className="flex items-start gap-3 text-[15px] text-[var(--fg-secondary)] leading-relaxed">
                      <span className="mt-[9px] w-1.5 h-1.5 rounded-full bg-[#7C5CFC]/60 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  )
}
