import { secondaryProjects } from '../data/content'
import { ExternalLink } from 'lucide-react'
import { GitHubIcon } from './BrandIcons'
import ScrollReveal from './ScrollReveal'

export default function ProjectGrid() {
  return (
    <section id="projects" className="py-16 md:py-24">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="mb-10 md:mb-14">
          <span className="text-[11px] font-mono text-[#718096] tracking-widest uppercase">Selected Projects</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#F4F7FB] tracking-tight mt-3">
            More Things I&apos;ve Shipped
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {secondaryProjects.map((p, i) => (
            <ScrollReveal key={p.title} y={16} delay={i * 0.08}>
              <div className="group relative bg-[#0F131A] rounded-lg p-6 md:p-7 h-full flex flex-col transition-all duration-300">
                <div className="absolute inset-0 rounded-lg border border-[rgba(255,255,255,0.06)] group-hover:border-[rgba(124,92,252,0.3)] transition-colors duration-300 pointer-events-none" />
                <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ background: 'linear-gradient(135deg, rgba(124,92,252,0.05) 0%, transparent 50%, rgba(34,211,238,0.03) 100%)' }} />
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg md:text-xl font-semibold text-[#F4F7FB] group-hover:text-white transition-colors">{p.title}</h3>
                    <span className="text-[11px] font-mono text-[#718096] px-2 py-0.5 bg-[rgba(255,255,255,0.04)] rounded shrink-0 ml-3">
                      {p.tag}
                    </span>
                  </div>
                  <p className="text-sm md:text-base text-[#A8B3C3] leading-relaxed mt-1 flex-1">{p.description}</p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {p.tech.slice(0, 4).map(t => (
                      <span key={t} className="text-[12px] font-mono text-[#718096] bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.06)] px-2 py-0.5 rounded">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-3 mt-4 pt-3 border-t border-[rgba(255,255,255,0.06)]">
                    {p.links.live && (
                      <a href={p.links.live} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm text-[#A8B3C3] hover:text-[#F4F7FB] transition-colors">
                        <ExternalLink size={14} />
                        Live
                      </a>
                    )}
                    {p.links.github && (
                      <a href={p.links.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm text-[#A8B3C3] hover:text-[#F4F7FB] transition-colors">
                        <GitHubIcon size={14} />
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
