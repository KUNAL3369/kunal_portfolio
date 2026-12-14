import { useState, type FormEvent } from 'react'
import { personal } from '../data/content'
import { Mail, ExternalLink, Globe, Download, Eye, Copy, Check, Send } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import Modal from './Modal'

const links = [
  { label: personal.email, href: `mailto:${personal.email}`, icon: Mail, external: false },
  { label: 'LinkedIn', href: personal.linkedin, icon: LinkedInIcon, external: true },
  { label: 'GitHub', href: personal.github, icon: GitHubIcon, external: true },
  { label: 'Portfolio', href: personal.portfolio, icon: Globe, external: true },
]

export default function ContactSection() {
  const [copied, setCopied] = useState(false)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${personal.email}`
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email.trim())) {
      setStatus({ ok: false, text: 'Enter a valid email address.' })
      return
    }
    if (!message.trim()) {
      setStatus({ ok: false, text: 'Enter a brief message before sending.' })
      return
    }
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim() || 'Recruiter'}`)
    const body = encodeURIComponent(`From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`)
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`
    setStatus({ ok: true, text: 'Opening your email client with the message pre-filled.' })
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <section id="contact" className="relative py-20 md:py-28 border-t border-[var(--border-soft)] bg-[color-mix(in_oklch,var(--bg)_62%,transparent)]">
      <div id="about" className="absolute -top-20 left-0" />

      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_440px] gap-12 items-start">
          <div>
            <p className="text-[13px] font-medium text-[#e8a35e] mb-3">
              Contact
            </p>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-[-0.025em] leading-[1.06] text-[var(--fg-soft)]">
              Get in touch
            </h2>
            <p className="text-[15px] md:text-base text-[var(--fg-secondary)] mt-4 leading-relaxed max-w-[540px]">
              Open to Applied AI Engineer, AI Product Engineering, and full-stack AI opportunities.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-8 max-w-[560px]">
              {links.map(l => {
                const Icon = l.icon
                return (
                  <a
                    key={l.label}
                    href={l.href}
                    target={l.external ? '_blank' : undefined}
                    rel={l.external ? 'noopener noreferrer' : undefined}
                    className="group flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 bg-[var(--surface)] border border-[var(--border)] hover:border-[#e8a35e] hover:shadow-[0_0_16px_rgba(232,163,94,0.3)] hover:-translate-y-0.5"
                  >
                    <Icon size={16} className="text-[var(--fg-muted-3)] group-hover:text-[var(--fg)] transition-colors shrink-0" />
                    <span className="text-sm font-medium text-[var(--fg-soft)] truncate">{l.label}</span>
                    {l.external && (
                      <ExternalLink size={12} strokeWidth={1.5} className="text-[var(--fg-muted-2)] group-hover:text-[var(--fg)] transition-colors ml-auto shrink-0" />
                    )}
                  </a>
                )
              })}

              <button
                type="button"
                onClick={copyEmail}
                className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 bg-[var(--surface)] border border-[var(--border)] hover:border-[#e8a35e] hover:shadow-[0_0_16px_rgba(232,163,94,0.3)] hover:-translate-y-0.5 text-left"
              >
                {copied ? <Check size={16} className="text-[#e8a35e] shrink-0" /> : <Copy size={16} className="text-[var(--fg-muted-3)] shrink-0" />}
                <span className="text-sm font-medium text-[var(--fg-soft)]">
                  {copied ? 'Email copied' : 'Copy email address'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 bg-[var(--surface)] border border-[var(--border)] hover:border-[#e8a35e] hover:shadow-[0_0_16px_rgba(232,163,94,0.3)] hover:-translate-y-0.5 text-left"
              >
                <Eye size={16} className="text-[var(--fg-muted-3)] shrink-0" />
                <span className="text-sm font-medium text-[var(--fg-soft)]">Preview Résumé</span>
              </button>
            </div>

            <div className="mt-4">
              <a
                href={personal.resume}
                download="Kunal_Prabhakar_Applied_AI_Engineer_Resume.pdf"
                className="inline-flex items-center gap-2 text-sm font-mono text-[var(--fg-muted-3)] hover:text-[var(--fg)] transition-colors"
              >
                <Download size={14} strokeWidth={1.5} />
                <span>Download public-safe résumé (PDF)</span>
              </a>
            </div>
          </div>

          {/* Direct Message Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-[var(--border-hi)] bg-[var(--surface)] p-6 space-y-4"
          >
            <div>
              <h3 className="text-base font-medium text-[var(--fg)]">Send a message</h3>
              <p className="text-xs text-[var(--fg-muted-3)] mt-1">
                Prepares a direct message to {personal.email}
              </p>
            </div>

            <div>
              <label htmlFor="contact-name" className="block text-xs font-medium text-[var(--fg-secondary)] mb-1.5">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Your name"
                autoComplete="name"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:border-[#e8a35e] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-medium text-[var(--fg-secondary)] mb-1.5">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@company.com"
                autoComplete="email"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:border-[#e8a35e] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-[var(--fg-secondary)] mb-1.5">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder="Role, team, or project details"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:border-[#e8a35e] focus:outline-none resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#e8a35e] hover:bg-[#f0b375] text-[#090B10] text-sm font-semibold shadow-[0_0_14px_rgba(232,163,94,0.25)] hover:shadow-[0_0_22px_rgba(232,163,94,0.5)] hover:-translate-y-0.5 transition-all duration-300"
            >
              <Send size={14} strokeWidth={1.5} />
              <span>Send message</span>
            </button>

            {status && (
              <p
                role="status"
                aria-live="polite"
                className={`text-xs ${status.ok ? 'text-[#e8a35e]' : 'text-[#FBBF24]'}`}
              >
                {status.text}
              </p>
            )}
          </form>
        </div>

        <div className="mt-16 pt-6 border-t border-[var(--border-soft)] flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <span className="text-sm text-[var(--fg-muted-2)]">
            Kunal Prabhakar · Applied AI Engineer · New Delhi, India
          </span>
          <span className="text-sm font-mono text-[var(--fg-muted-2)]">
            © {new Date().getFullYear()} Kunal Prabhakar
          </span>
        </div>
      </div>

      <Modal open={resumeOpen} onClose={() => setResumeOpen(false)} title="Kunal Prabhakar — Applied AI Engineer Résumé">
        <div className="space-y-4">
          <div className="w-full h-[70vh] rounded-lg overflow-hidden border border-[var(--border)] bg-[var(--bg)]">
            <iframe
              src={personal.resume}
              title="Kunal Prabhakar Résumé"
              className="w-full h-full border-0"
            />
          </div>
          <div className="flex items-center justify-end gap-3">
            <a
              href={personal.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg border border-[var(--border-hi)] text-sm font-medium text-[var(--fg)] hover:bg-[var(--surface-2)] transition-colors"
            >
              Open in new tab
            </a>
            <a
              href={personal.resume}
              download="Kunal_Prabhakar_Applied_AI_Engineer_Resume.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--fg-strong)] text-[var(--bg)] text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <Download size={15} strokeWidth={1.5} />
              <span>Download PDF</span>
            </a>
          </div>
        </div>
      </Modal>
    </section>
  )
}
