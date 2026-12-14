import { education } from '../data/content'
import { GraduationCap } from 'lucide-react'

export default function Education() {
  return (
    <section id="education" className="py-20 md:py-24 bg-[color-mix(in_oklch,var(--bg-education)_65%,transparent)] border-t border-[var(--border-soft)] scroll-mt-16">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="mb-10 md:mb-12">
          <p className="text-[13px] font-medium text-[#A78BFA]">Education</p>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-[-0.025em] leading-[1.04] mt-2 text-[var(--fg)]">
            Academic Background
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {education.map(edu => (
            <div
              key={edu.degree}
              className="rounded-xl p-6 md:p-7 bg-[var(--surface)] border border-[var(--border-hi)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 text-[#A78BFA] mb-3">
                  <GraduationCap size={17} strokeWidth={1.5} />
                  <span className="text-[12px] font-mono">{edu.period}</span>
                </div>
                <h3 className="text-xl font-semibold text-[var(--fg)]">{edu.degree}</h3>
                <p className="text-[15px] text-[var(--fg-secondary)] mt-1">{edu.field}</p>
                <p className="text-sm font-medium text-[var(--fg-secondary-3)] mt-2.5">{edu.institution}</p>
              </div>
              {edu.detail && (
                <div className="mt-5 pt-3 border-t border-[var(--border-soft)]">
                  <span className="text-xs font-mono text-[#e8a35e] font-medium tabular-nums">{edu.detail}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
