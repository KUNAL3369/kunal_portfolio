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
    <section id="research" className="py-20 md:py-24 bg-[#F2F0EA] light-section">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="mb-10 md:mb-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <div>
            <p className="text-[13px] font-medium text-[#059669]">Applied AI research</p>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-[-0.025em] leading-[1.04] mt-2 text-[#1A1D24]">
              Research &amp; Publications
            </h2>
          </div>
          <p className="text-[15px] text-[#5A5F6B] leading-relaxed max-w-[340px] lg:text-right">
            Two peer-reviewed works spanning quantum machine learning and reinforcement learning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {publications.map((pub, i) => (
            <ScrollReveal key={pub.id} delay={i * 0.06}>
              <article className="h-full flex flex-col bg-white rounded-xl p-6 md:p-7 border border-[rgba(0,0,0,0.07)] shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#7C5CFC]/10 text-[#7C5CFC] tracking-widest uppercase">
                    {pub.type}
                  </span>
                  <span className="text-[11px] font-mono text-[#9CA3AF] tracking-widest uppercase">{pub.year}</span>
                </div>

                <h3 className="text-xl md:text-2xl font-semibold text-[#1A1D24] leading-tight mt-5">
                  {pub.title}
                </h3>
                <p className="text-sm text-[#5A5F6B] mt-1.5">{pub.venue}</p>

                <div className="flex flex-wrap gap-1.5 mt-5">
                  {pub.topics.map(t => (
                    <span
                      key={t}
                      className="text-[11px] font-mono px-2 py-0.5 rounded-md text-[#5A5F6B] bg-[rgba(0,0,0,0.04)] border border-[rgba(0,0,0,0.08)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 space-y-5 flex-1">
                  {labels.map(({ key, label }) => (
                    <div key={key}>
                      <h4 className="text-[10px] font-mono text-[#7C5CFC] tracking-widest uppercase mb-1">{label}</h4>
                      <p className="text-[15px] leading-relaxed text-[#5A5F6B]">{pub[key]}</p>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between mt-7 pt-5 border-t border-[rgba(0,0,0,0.06)]">
                  <a
                    href={pub.paperUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-medium text-[#F5F7FA] bg-[#7C5CFC] hover:bg-[#8D73FF] hover:shadow-[0_0_16px_rgba(124,92,252,0.45)] hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <FileText size={13} />
                    Read Paper
                  </a>
                  <a
                    href={pub.doi}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-[11px] font-mono text-[#9CA3AF] hover:text-[#7C5CFC] transition-colors"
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
