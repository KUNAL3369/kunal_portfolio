import { experiences } from '../data/content'
import { MapPin } from 'lucide-react'

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-24 bg-[color-mix(in_oklch,var(--bg-experience)_65%,transparent)] border-t border-[var(--border-soft)]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="mb-10 md:mb-12">
          <p className="text-[13px] font-medium text-[#22D3EE]">Experience</p>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-[-0.025em] leading-[1.04] mt-2 text-[var(--fg)]">
            Engineering &amp; Teaching
          </h2>
        </div>

        <div className="relative pl-6 md:pl-8 space-y-5 before:content-[''] before:absolute before:left-1.5 before:top-3 before:bottom-3 before:w-px before:bg-[var(--border-hi)]">
          {experiences.map((exp, i) => (
            <div
              key={exp.company}
              className={`relative rounded-xl p-6 md:p-7 transition-colors duration-200 ${
                i === 0
                  ? 'bg-[var(--surface)] border border-[rgba(34,211,238,0.28)]'
                  : 'bg-[var(--surface-2)] border border-[var(--border)]'
              }`}
            >
              <span
                aria-hidden
                className={`absolute -left-[25px] md:-left-[33px] top-8 w-2.5 h-2.5 rounded-full ring-4 ring-[var(--bg-experience)] ${
                  exp.current ? 'bg-[#e8a35e]' : 'bg-[var(--fg-muted)]'
                }`}
              />
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-3">
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h3 className="text-xl font-semibold text-[var(--fg)]">{exp.role}</h3>
                    {exp.current && (
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#e8a35e]/12 text-[#e8a35e]">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="text-[15px] text-[var(--fg-secondary)] mt-0.5">{exp.company}</p>
                </div>
                <div className="flex items-center gap-3 text-[13px] text-[var(--fg-muted-3)] shrink-0">
                  <span>{exp.period}</span>
                  <span className="flex items-center gap-1">
                    <MapPin size={13} strokeWidth={1.5} />
                    {exp.location}
                  </span>
                </div>
              </div>

              <p className="text-[15px] leading-relaxed text-[var(--fg-secondary-2)] max-w-[760px]">{exp.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
