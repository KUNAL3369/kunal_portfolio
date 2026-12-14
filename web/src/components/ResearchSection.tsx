import { ArrowUpRight, FileText } from 'lucide-react'
import { publications } from '../data/content'
import ScrollReveal from './ScrollReveal'

const labels = [
  { key: 'problem', label: 'Problem' },
  { key: 'approach', label: 'Research Approach' },
  { key: 'outcome', label: 'Key Outcome' },
] as const

export default function ResearchSection() {
  return (
    <section id="research" className="py-20 md:py-24 bg-[color-mix(in_oklch,var(--bg-research)_65%,transparent)] border-t border-[var(--border-soft)]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="mb-10 md:mb-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <div>
            <p className="text-[13px] font-medium text-[#e8a35e]">Applied AI research</p>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-[-0.025em] leading-[1.04] mt-2 text-[var(--fg)]">
              Research &amp; Publications
            </h2>
          </div>
          <p className="text-[15px] text-[var(--fg-secondary)] leading-relaxed max-w-[340px] lg:text-right">
            Two peer-reviewed works spanning quantum machine learning and reinforcement learning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {publications.map((pub, i) => (
            <ScrollReveal key={pub.id} delay={i * 0.06}>
              <article className="h-full flex flex-col bg-[var(--surface)] rounded-xl p-6 md:p-7 border border-[var(--border-hi)]">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-[#e8a35e]/12 text-[#e8a35e]">
                    {pub.type}
                  </span>
                  <span className="text-[12px] font-mono text-[var(--fg-muted-3)]">{pub.year}</span>
                </div>

                <h3 className="text-xl md:text-2xl font-semibold text-[var(--fg)] leading-tight mt-5">
                  {pub.title}
                </h3>
                <p className="text-sm text-[var(--fg-secondary)] mt-1.5">{pub.venue}</p>

                <div className="flex flex-wrap gap-1.5 mt-5">
                  {pub.topics.map(t => (
                    <span
                      key={t}
                      className="text-[11px] font-mono px-2 py-0.5 rounded-md text-[var(--fg-secondary)] bg-[var(--control-soft)] border border-[var(--border-soft)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 space-y-5 flex-1">
                  {labels.map(({ key, label }) => (
                    <div key={key}>
                      <h4 className="text-[11px] font-mono text-[#e8a35e] uppercase tracking-wider mb-1">{label}</h4>
                      <p className="text-[14px] md:text-[15px] leading-relaxed text-[var(--fg-secondary)]">{pub[key]}</p>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between mt-7 pt-5 border-t border-[var(--border-soft)]">
                  <a
                    href={pub.paperUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold text-[#0a0a0a] bg-[#e8a35e] hover:bg-[#f0b375] hover:shadow-[0_0_16px_rgba(232,163,94,0.45)] hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <FileText size={13} />
                    Read Paper
                  </a>
                  <a
                    href={pub.doi}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-[11px] font-mono text-[var(--fg-muted-3)] hover:text-[#e8a35e] transition-colors"
                  >
                    DOI / Publication
                    <ArrowUpRight size={12} />
                  </a>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
