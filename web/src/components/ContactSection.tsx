import { personal } from '../data/content'
import { Mail, ExternalLink } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

const links = [
  { label: 'Email', href: `mailto:${personal.email}`, icon: Mail, external: false },
  { label: 'LinkedIn', href: personal.linkedin, icon: LinkedInIcon, external: true },
  { label: 'GitHub', href: personal.github, icon: GitHubIcon, external: true },
  { label: 'Resume', href: personal.resume, icon: ExternalLink, external: true },
]

export default function ContactSection() {
  return (
    <section id="contact" className="relative min-h-screen flex items-center overflow-hidden bg-[var(--bg-4)]">
      <div id="about" className="absolute -top-20 left-0" />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 60%, rgba(124,92,252,0.25) 0%, transparent 55%)' }} />
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-30" />
      <div className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none" style={{ background: 'linear-gradient(to top, rgba(124,92,252,0.12), transparent)' }} />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 w-full relative z-10 py-24">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-12">
          <div className="max-w-[800px]">
            <p className="text-[11px] font-mono text-[var(--violet-text)]/70 tracking-[0.3em] uppercase mb-6">
              Have a problem worth solving?
            </p>
            <h2 className="text-[clamp(40px,7vw,96px)] font-bold tracking-[-0.04em] leading-[0.9] text-[var(--fg-soft)]">
              Let&apos;s build
              <br />
              something
              <br />
              <span className="bg-gradient-to-r from-[#7C5CFC] to-[#22D3EE] bg-clip-text text-transparent">
                useful. <span className="inline-block">↗</span>
              </span>
            </h2>
            <p className="text-base md:text-lg text-[var(--violet-text)]/80 mt-8 max-w-[560px] leading-relaxed">
              Applied AI, Forward-Deployed AI, AI Product Engineering, and Full-Stack AI opportunities.
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:items-end w-full lg:w-auto">
            {links.map(l => {
              const Icon = l.icon
              return (
                <a
                  key={l.label}
                  href={l.href}
                  target={l.external ? '_blank' : undefined}
                  rel={l.external ? 'noopener noreferrer' : undefined}
                  className="group flex items-center gap-3 px-4 py-3 rounded-lg w-full lg:w-auto min-w-[220px] transition-all duration-300 border border-[var(--border-hi)] hover:border-[rgba(124,92,252,0.5)] hover:bg-[rgba(124,92,252,0.08)]"
                >
                  <Icon size={16} className="text-[var(--violet-text)] group-hover:text-[var(--fg-soft)] transition-colors shrink-0" />
                  <span className="text-sm font-medium text-[var(--fg-soft)]">{l.label}</span>
                  {l.external && (
                    <ExternalLink size={12} className="text-[var(--fg-muted-2)] group-hover:text-[var(--violet-text)] transition-colors ml-auto" />
                  )}
                </a>
              )
            })}
          </div>
        </div>

        <div className="mt-20 pt-6 border-t border-[var(--border)] flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <span className="text-sm text-[var(--fg-muted-2)]">
            Kunal Prabhakar · New Delhi, India
          </span>
          <span className="text-sm font-mono text-[var(--fg-muted-2)] tracking-wide">
            © {new Date().getFullYear()} · Built by Kunal
          </span>
        </div>
      </div>
    </section>
  )
}
