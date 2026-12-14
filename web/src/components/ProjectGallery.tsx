import { secondaryProjects, personal } from '../data/content'
import { ArrowUpRight } from 'lucide-react'
import { GitHubIcon } from './BrandIcons'

export default function ProjectGallery() {
  return (
    <section id="projects" className="py-20 md:py-24 bg-[color-mix(in_oklch,var(--bg-2)_65%,transparent)] border-t border-[var(--border-soft)]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 mb-10 md:mb-12">
        <p className="text-[13px] font-medium text-[#e8a35e]">Supporting projects</p>
        <h2 className="text-3xl md:text-5xl font-semibold tracking-[-0.025em] leading-[1.04] mt-2 text-[var(--fg-soft)]">
          Additional AI Applications
        </h2>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {secondaryProjects.map(p => (
            <article
              key={p.title}
              className="group w-full bg-[var(--surface-2)] rounded-xl border border-[var(--border)] transition-colors duration-200 hover:border-[var(--border-strong)] hover:bg-[var(--surface)] flex flex-col p-6"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[12px] font-mono text-[var(--fg-muted-3)]">{p.tag}</span>
                <ArrowUpRight size={16} strokeWidth={1.5} className="text-[var(--fg-muted-2)] group-hover:text-[var(--fg)] transition-colors shrink-0" />
              </div>

              <h3 className="text-xl font-semibold text-[var(--fg-soft)]">{p.title}</h3>
              <p className="text-[14px] text-[var(--fg-secondary-2)] leading-relaxed mt-2">{p.description}</p>

              <div className="flex flex-wrap gap-2 mt-4">
                {p.tech.map(t => (
                  <span key={t} className="text-[12px] font-mono text-[var(--fg-muted-2)] bg-[var(--control-soft)] border border-[var(--border-soft)] px-2 py-0.5 rounded">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 mt-auto pt-4 mt-5 border-t border-[var(--border-soft)]">
                {p.links.github && (
                  <a href={p.links.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm text-[var(--fg-secondary-2)] hover:text-[var(--fg-soft)] transition-colors">
                    <GitHubIcon size={14} />
                    GitHub
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-[var(--border-soft)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm text-[var(--fg-muted-2)]">
            Earlier engineering and full-stack projects are available on GitHub.
          </p>
          <a
            href={`${personal.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-mono text-[var(--fg)] hover:text-[#e8a35e] transition-colors shrink-0"
          >
            <GitHubIcon size={14} />
            View all repositories
            <ArrowUpRight size={14} strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  )
}
