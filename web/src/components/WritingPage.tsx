import { writingArticles } from '../data/content'
import ScrollReveal from './ScrollReveal'
import { ArrowUpRight } from 'lucide-react'

export default function WritingPage() {
  return (
    <div className="min-h-screen bg-[color-mix(in_oklch,var(--bg)_62%,transparent)] pt-28 pb-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-30" />
      <div className="absolute inset-0 bg-radial-accent pointer-events-none" />

      <div className="max-w-[860px] mx-auto px-5 lg:px-6 relative z-10">
        <ScrollReveal>
          <span className="text-[11px] font-mono text-[#7C5CFC] tracking-[0.3em] uppercase">Writing</span>
          <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] leading-[0.98] mt-3 text-[var(--fg)]">
            Notes on building AI systems.
          </h1>
          <p className="text-sm md:text-base text-[var(--fg-muted)] mt-4 leading-relaxed">
            Lessons from shipping production AI. Articles are in progress — this layout is ready for them.
          </p>
        </ScrollReveal>

        <div className="mt-12 space-y-3">
          {writingArticles.map((a, i) => (
            <ScrollReveal key={a.title} delay={i * 0.04} y={16}>
              <article className="group flex items-center justify-between gap-4 bg-[var(--surface)] border border-[var(--border)] rounded-xl px-5 py-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[rgba(124,92,252,0.35)]">
                <div className="min-w-0">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-mono text-[var(--fg-muted)] tracking-widest uppercase">{a.tag}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#7C5CFC]/10 text-[#7C5CFC] tracking-widest uppercase">
                      {a.status === 'published' ? 'Published' : 'In Progress'}
                    </span>
                  </div>
                  <h2 className="text-lg md:text-xl font-semibold text-[var(--fg)] mt-2 truncate">{a.title}</h2>
                  <p className="text-sm text-[var(--fg-secondary)] leading-relaxed mt-1">{a.summary}</p>
                </div>
                <ArrowUpRight size={18} className="text-[var(--fg-muted)] group-hover:text-[#7C5CFC] transition-colors shrink-0" />
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  )
}
