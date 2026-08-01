import { secondaryProjects } from '../data/content'
import { ExternalLink, ArrowUpRight } from 'lucide-react'
import { GitHubIcon } from './BrandIcons'

const cardGradients = [
  'linear-gradient(135deg, rgba(124,92,252,0.35) 0%, rgba(34,211,238,0.12) 100%)',
  'linear-gradient(135deg, rgba(52,211,153,0.3) 0%, rgba(34,211,238,0.1) 100%)',
  'linear-gradient(135deg, rgba(34,211,238,0.3) 0%, rgba(124,92,252,0.12) 100%)',
  'linear-gradient(135deg, rgba(251,191,36,0.25) 0%, rgba(124,92,252,0.1) 100%)',
]

const cardInitials = ['RA', 'SP', 'NF', 'OB']

export default function ProjectGallery() {
  return (
    <section id="projects" className="py-20 md:py-28 relative bg-[var(--bg-2)] overflow-hidden">
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-50" />
      <div className="absolute inset-0 bg-radial-accent pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10 mb-10 md:mb-14">
        <span className="text-[11px] font-mono text-[var(--fg-muted-2)] tracking-widest uppercase">Selected Projects</span>
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-[-0.03em] leading-[0.95] mt-3 text-[var(--fg-soft)]">
          More things<br />I&apos;ve shipped.
        </h2>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 min-[1200px]:grid-cols-4 gap-4 md:gap-5">
          {secondaryProjects.map((p, i) => (
            <article
              key={p.title}
              className="group w-full bg-[var(--surface-2)] rounded-xl overflow-hidden border border-[var(--border-soft)] transition-all duration-300 hover:border-[rgba(124,92,252,0.3)] hover:-translate-y-1 flex flex-col"
            >
              <div className="relative h-40 md:h-44 shrink-0 overflow-hidden" style={{ background: cardGradients[i] }}>
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: 'radial-gradient(circle at 70% 30%, rgba(255,255,255,0.08) 0%, transparent 60%)' }}
                />
                <div className="absolute top-4 left-5">
                  <span className="text-3xl md:text-4xl font-bold text-[#F4F7FB]/90 tracking-tight">{cardInitials[i]}</span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="text-[10px] font-mono px-2 py-1 rounded-full bg-[#08080B]/40 text-[#F4F7FB]/80 tracking-widest backdrop-blur-sm">
                    {p.tag}
                  </span>
                </div>
              </div>

              <div className="p-5 md:p-6 flex flex-col flex-1">
                <h3 className="text-lg md:text-xl font-semibold text-[var(--fg-soft)] flex items-center justify-between gap-2">
                  {p.title}
                  <ArrowUpRight size={16} className="text-[var(--fg-muted-2)] group-hover:text-[#7C5CFC] transition-colors shrink-0" />
                </h3>
                <p className="text-sm text-[var(--fg-secondary-2)] leading-relaxed mt-2">{p.description}</p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {p.tech.map(t => (
                    <span key={t} className="text-[11px] font-mono text-[var(--fg-muted-2)] bg-[var(--control-soft)] border border-[var(--border-soft)] px-2 py-0.5 rounded">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 mt-auto pt-4 border-t border-[var(--border-soft)]">
                  {p.links.live && (
                    <a href={p.links.live} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm text-[var(--fg-secondary-2)] hover:text-[var(--fg-soft)] transition-colors">
                      <ExternalLink size={14} />
                      Live
                    </a>
                  )}
                  {p.links.github && (
                    <a href={p.links.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm text-[var(--fg-secondary-2)] hover:text-[var(--fg-soft)] transition-colors">
                      <GitHubIcon size={14} />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
