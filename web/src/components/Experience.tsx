import { experiences } from '../data/content'
import { MapPin, ArrowUpRight } from 'lucide-react'

const cyberHighlights = [
  'LLM extraction pipeline for document workflows',
  'Human-in-the-loop validation with audit trail',
  'Semantic retrieval across the document corpus',
  'End-to-end ownership: architecture to iteration',
]

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28 relative bg-[#F2F0EA] light-section overflow-hidden">
      <div className="absolute inset-0 bg-grid-light pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">
        <div className="mb-12 md:mb-16">
          <span className="text-[11px] font-mono text-[#7C5CFC] tracking-widest uppercase">Experience</span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-[-0.03em] leading-[0.95] mt-3 text-[#1A1D24]">
            I build for<br />real workflows.
          </h2>
        </div>

        <div className="space-y-6">
          {experiences.map((exp, i) => (
            <div
              key={exp.company}
              className={`relative rounded-2xl p-6 md:p-8 transition-all duration-300 ${
                i === 0
                  ? 'bg-white shadow-[0_12px_48px_rgba(0,0,0,0.09)]'
                  : 'bg-white/40 border border-[rgba(0,0,0,0.06)]'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-5">
                <div>
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-xl md:text-2xl font-semibold text-[#1A1D24]">{exp.role}</h3>
                    {exp.current && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#7C5CFC]/10 text-[#7C5CFC] tracking-widest">
                        CURRENT
                      </span>
                    )}
                  </div>
                  <p className="text-base text-[#5A5F6B] mt-0.5">{exp.company}</p>
                </div>
                <div className="flex items-center gap-3 text-sm text-[#9CA3AF] shrink-0">
                  <span>{exp.period}</span>
                  <span className="flex items-center gap-1">
                    <MapPin size={13} />
                    {exp.location}
                  </span>
                </div>
              </div>

              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {(i === 0 ? cyberHighlights : exp.bullets).map((b, j) => (
                  <li key={j} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[#5A5F6B]">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#7C5CFC] shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between mt-5 pt-4 border-t border-[rgba(0,0,0,0.06)]">
                <span className="text-[11px] font-mono text-[#9CA3AF] tracking-widest">
                  {i === 0 ? 'APPLIED AI · FULL-STACK OWNERSHIP' : 'FRONTEND ENGINEERING · INTERNAL TOOLS · WORKFLOW AUTOMATION'}
                </span>
                <ArrowUpRight size={14} className="text-[#9CA3AF]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
