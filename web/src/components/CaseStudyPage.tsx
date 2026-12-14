import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, GitBranch, Scale, Sparkles } from 'lucide-react'
import type { SystemData } from '../data/content'
import { systems, deepDives, caseStudyCopy, personal } from '../data/content'
import { navigate } from '../lib/router'
import ScrollReveal from './ScrollReveal'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

export default function CaseStudyPage({ id }: { id: string }) {
  const [system, setSystem] = useState<SystemData | null>(null)

  useEffect(() => {
    const found = systems.find(s => s.id === id) || null
    setSystem(found)
  }, [id])

  if (!system) {
    return (
      <div className="min-h-screen bg-[#090B10] pt-40 pb-24 px-6 text-center">
        <h1 className="text-2xl font-bold text-[#F5F7FA]">Case study not found.</h1>
        <button
          onClick={() => navigate('/')}
          className="mt-6 text-[#7C5CFC] hover:text-[#8D73FF] underline-offset-4 hover:underline font-medium"
        >
          Back to home
        </button>
      </div>
    )
  }

  const currentIndex = systems.findIndex(s => s.id === system.id)
  const prevSystem = currentIndex > 0 ? systems[currentIndex - 1] : null
  const nextSystem = currentIndex >= 0 && currentIndex < systems.length - 1 ? systems[currentIndex + 1] : null

  const dive = deepDives[system.id]
  const copy = caseStudyCopy[system.id]

  const row = (items: string[]) => (
    <ul className="space-y-2.5">
      {items.map(item => (
        <li key={item} className="text-[15px] leading-relaxed text-[#9EA6B5]">{item}</li>
      ))}
    </ul>
  )

  return (
    <div className="min-h-screen bg-[color-mix(in_oklch,var(--bg)_62%,transparent)] pt-28 pb-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-30" />
      <div className="absolute inset-0 bg-radial-accent pointer-events-none" />

      <div className="max-w-[860px] mx-auto px-5 lg:px-6 relative z-10">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-[13px] font-mono text-[var(--fg-muted)] hover:text-[#7C5CFC] transition-colors"
        >
          <ArrowLeft size={14} />
          Back to portfolio
        </button>

        <div className="mt-10">
          <span className="text-[11px] font-mono text-[#7C5CFC] tracking-[0.3em] uppercase">Case Study</span>
          <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] leading-[0.98] mt-3 text-[var(--fg)]">
            {system.title}
          </h1>
          <p className="text-sm md:text-base text-[var(--fg-muted)] mt-4 leading-relaxed">{copy?.tagline}</p>

          <div className="flex flex-wrap items-center gap-3 mt-6">
            {system.links.github && (
              <a href={system.links.github} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-md text-xs font-medium text-[var(--fg)] bg-[var(--surface)] border border-[var(--border-hi)] hover:border-[#7C5CFC] transition-colors">
                <GitHubIcon size={14} />
                GitHub
              </a>
            )}
            {system.links.live && (
              <a href={system.links.live} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-md text-xs font-medium text-white bg-[#7C5CFC] hover:bg-[#8D73FF] transition-colors">
                Live Demo <span>→</span>
              </a>
            )}
          </div>
        </div>

        {copy && (
          <div className="mt-12 space-y-5">
            {copy.overview.map((p, i) => (
              <ScrollReveal key={i} delay={i * 0.04}>
                <p className="text-[15px] md:text-base text-[var(--fg-secondary)] leading-relaxed">{p}</p>
              </ScrollReveal>
            ))}
          </div>
        )}

        {dive && (
          <div className="mt-14 space-y-10">
            <ScrollReveal>
              <h2 className="text-[11px] font-mono text-[#7C5CFC] tracking-[0.3em] uppercase">Problem</h2>
              <p className="text-[15px] md:text-base text-[var(--fg-secondary)] leading-relaxed mt-3">{dive.problem}</p>
            </ScrollReveal>

            <ScrollReveal>
              <div className="flex items-center gap-2">
                <GitBranch size={14} className="text-[#7C5CFC]" />
                <h2 className="text-[11px] font-mono text-[#7C5CFC] tracking-[0.3em] uppercase">Architecture Decisions</h2>
              </div>
              <div className="mt-3">{row(dive.decisions)}</div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="flex items-center gap-2">
                <ArrowRight size={14} className="text-[#7C5CFC]" />
                <h2 className="text-[11px] font-mono text-[#7C5CFC] tracking-[0.3em] uppercase">Execution Flow</h2>
              </div>
              <div className="mt-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {dive.flow.map((step, i) => (
                    <span key={step} className="flex items-center gap-1.5">
                      <span className="text-[11px] font-mono px-2 py-1 rounded-md bg-[#7C5CFC]/10 text-[var(--fg)] border border-[rgba(124,92,252,0.3)]">
                        {step}
                      </span>
                      {i < dive.flow.length - 1 && <ArrowRight size={12} className="text-[var(--fg-muted)]" />}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="flex items-center gap-2">
                <Scale size={14} className="text-[#7C5CFC]" />
                <h2 className="text-[11px] font-mono text-[#7C5CFC] tracking-[0.3em] uppercase">Trade-offs</h2>
              </div>
              <div className="mt-3">{row(dive.tradeoffs)}</div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="flex items-center gap-2">
                <Sparkles size={14} className="text-[#7C5CFC]" />
                <h2 className="text-[11px] font-mono text-[#7C5CFC] tracking-[0.3em] uppercase">Future Improvements</h2>
              </div>
              <div className="mt-3">{row(dive.future)}</div>
            </ScrollReveal>
          </div>
        )}

        <div className="mt-14 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {prevSystem ? (
            <button
              onClick={() => navigate(`/case-study/${prevSystem.id}`)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[var(--border)] text-sm text-[var(--fg-secondary)] hover:border-[#e8a35e] hover:text-[#e8a35e] hover:shadow-[0_0_16px_rgba(232,163,94,0.3)] hover:-translate-y-0.5 transition-all duration-300 text-left"
            >
              <ArrowLeft size={14} />
              <span>Previous: {prevSystem.title}</span>
            </button>
          ) : (
            <div />
          )}
          {nextSystem && (
            <button
              onClick={() => navigate(`/case-study/${nextSystem.id}`)}
              className="flex items-center justify-end gap-2 px-4 py-2.5 rounded-lg border border-[var(--border)] text-sm text-[var(--fg-secondary)] hover:border-[#e8a35e] hover:text-[#e8a35e] hover:shadow-[0_0_16px_rgba(232,163,94,0.3)] hover:-translate-y-0.5 transition-all duration-300 text-right"
            >
              <span>Next: {nextSystem.title}</span>
              <ArrowRight size={14} />
            </button>
          )}
        </div>

        <div className="mt-8 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <a href={`mailto:${personal.email}`} className="text-[13px] font-mono text-[var(--fg-muted)] hover:text-[#7C5CFC] transition-colors">
            {personal.email}
          </a>
          <div className="flex items-center gap-3">
            <a href={personal.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"
              className="text-[var(--fg-muted)] hover:text-[#7C5CFC] transition-colors">
              <GitHubIcon size={16} />
            </a>
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
              className="text-[var(--fg-muted)] hover:text-[#7C5CFC] transition-colors">
              <LinkedInIcon size={16} />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
