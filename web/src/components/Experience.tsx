import { experiences, education } from '../data/content'
import { MapPin, GraduationCap } from 'lucide-react'

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-24 bg-[#F2F0EA] light-section">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="mb-10 md:mb-12">
          <p className="text-[13px] font-medium text-[#059669]">Experience</p>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-[-0.025em] leading-[1.04] mt-2 text-[#1A1D24]">
            Engineering &amp; Teaching
          </h2>
        </div>

        <div className="relative pl-6 md:pl-8 space-y-5 before:content-[''] before:absolute before:left-1.5 before:top-3 before:bottom-3 before:w-px before:bg-[rgba(0,0,0,0.12)]">
          {experiences.map((exp, i) => (
            <div
              key={exp.company}
              className={`relative rounded-xl p-6 md:p-7 transition-colors duration-200 ${
                i === 0
                  ? 'bg-white shadow-sm border border-[rgba(0,0,0,0.08)]'
                  : 'bg-white/70 border border-[rgba(0,0,0,0.06)]'
              }`}
            >
              <span
                aria-hidden
                className={`absolute -left-[25px] md:-left-[33px] top-8 w-2.5 h-2.5 rounded-full ring-4 ring-[#F2F0EA] ${
                  exp.current ? 'bg-[#10B981]' : 'bg-[#9CA3AF]'
                }`}
              />
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-3">
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h3 className="text-xl font-semibold text-[#1A1D24]">{exp.role}</h3>
                    {exp.current && (
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#10B981]/10 text-[#059669]">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="text-[15px] text-[#5A5F6B] mt-0.5">{exp.company}</p>
                </div>
                <div className="flex items-center gap-3 text-[13px] text-[#6B7280] shrink-0">
                  <span>{exp.period}</span>
                  <span className="flex items-center gap-1">
                    <MapPin size={13} strokeWidth={1.5} />
                    {exp.location}
                  </span>
                </div>
              </div>

              <p className="text-[15px] leading-relaxed text-[#4B5563] max-w-[760px]">{exp.summary}</p>
            </div>
          ))}
        </div>

        {/* Education */}
        <div id="education" className="mt-14 md:mt-16 scroll-mt-24">
          <p className="text-[13px] font-medium text-[#059669]">Education</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">
            {education.map(edu => (
              <div
                key={edu.degree}
                className="rounded-xl p-6 bg-white/80 border border-[rgba(0,0,0,0.07)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-[#059669] mb-2">
                    <GraduationCap size={16} strokeWidth={1.5} />
                    <span className="text-[12px] font-mono">{edu.period}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-[#1A1D24]">{edu.degree}</h3>
                  <p className="text-sm text-[#5A5F6B] mt-1">{edu.field}</p>
                  <p className="text-sm font-medium text-[#1A1D24]/85 mt-2">{edu.institution}</p>
                </div>
                {edu.detail && (
                  <div className="mt-4 pt-3 border-t border-[rgba(0,0,0,0.06)]">
                    <span className="text-xs font-mono text-[#059669] font-medium tabular-nums">{edu.detail}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
