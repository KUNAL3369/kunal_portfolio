import { useRef, useState, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { personal } from '../data/content'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { ArrowRight, Download, Eye, Cpu, Terminal, Copy, Check } from 'lucide-react'
import Modal from './Modal'

export default function Hero() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 40, damping: 24 })
  const smoothY = useSpring(mouseY, { stiffness: 40, damping: 24 })
  const sectionRef = useRef<HTMLElement>(null)

  const photoX = useTransform(smoothX, [-0.5, 0.5], [-5, 5])
  const photoY = useTransform(smoothY, [-0.5, 0.5], [-5, 5])
  const textX = useTransform(smoothX, [-0.5, 0.5], [3, -3])
  const textY = useTransform(smoothY, [-0.5, 0.5], [3, -3])

  const [reduced, setReduced] = useState(false)
  const [btnIndex, setBtnIndex] = useState(0)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(media.matches)
    const onMedia = (e: MediaQueryListEvent) => setReduced(e.matches)
    media.addEventListener('change', onMedia)
    return () => media.removeEventListener('change', onMedia)
  }, [])

  useEffect(() => {
    const el = sectionRef.current
    if (!el || reduced) return
    const onMouse = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
      mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
    }
    el.addEventListener('mousemove', onMouse)
    return () => el.removeEventListener('mousemove', onMouse)
  }, [mouseX, mouseY, reduced])

  useEffect(() => {
    if (reduced) return
    const id = window.setInterval(() => {
      setBtnIndex(i => (i + 1) % 3)
    }, 1100)
    return () => window.clearInterval(id)
  }, [reduced])

  const scrollToSystems = () => {
    document.getElementById('systems')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${personal.email}`
    }
  }

  return (
    <section id="hero" ref={sectionRef} className="min-h-screen pt-20 pb-14 flex items-center relative overflow-hidden bg-[var(--bg)]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10 lg:gap-12 items-center">

          {/* Hero Left Content */}
          <motion.div
            style={reduced ? undefined : { x: textX, y: textY }}
            className="flex-1 min-w-0 max-w-[740px] relative z-20"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="inline-flex items-center gap-2 font-mono text-[12px] tracking-[0.18em] uppercase text-[#34D399] mb-5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
              <span>Applied AI Engineer · New Delhi, India</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-[clamp(36px,5.8vw,68px)] font-bold leading-[1.04] tracking-[-0.03em] sm:whitespace-nowrap text-[var(--fg-strong)] mb-4"
            >
              Kunal Prabhakar
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="text-[17px] md:text-[18px] font-medium text-[#34D399] leading-relaxed mb-4"
            >
              {personal.headline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="text-[15px] text-[var(--fg-secondary-3)] leading-relaxed mb-6 max-w-[640px]"
            >
              {personal.description}
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="font-mono text-[12px] text-[var(--fg-muted-3)] mb-8"
            >
              Python · FastAPI · TypeScript · LangGraph · PostgreSQL / pgvector
            </motion.p>

            {/* CTA Buttons — cycling highlights + glowing hover */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="flex flex-wrap items-center gap-3 mb-8"
            >
              <button
                onClick={scrollToSystems}
                className={`inline-flex items-center gap-2 px-5 py-2.5 text-[#090B10] text-[14px] font-semibold rounded-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_24px_rgba(52,211,153,0.55)] ${
                  btnIndex === 0
                    ? 'bg-[#4ADE80] shadow-[0_0_22px_rgba(52,211,153,0.5)]'
                    : 'bg-[#34D399] shadow-[0_0_12px_rgba(52,211,153,0.22)] hover:bg-[#4ADE80]'
                }`}
              >
                <span>View Projects</span>
                <ArrowRight size={16} strokeWidth={1.5} />
              </button>
              <button
                onClick={() => setResumeOpen(true)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-medium rounded-lg transition-all duration-300 hover:-translate-y-0.5 hover:border-[#34D399] hover:text-[#34D399] hover:shadow-[0_0_18px_rgba(52,211,153,0.35)] ${
                  btnIndex === 1
                    ? 'border border-[#34D399] text-[#34D399] shadow-[0_0_16px_rgba(52,211,153,0.3)]'
                    : 'border border-[var(--border-hi)] bg-transparent text-[var(--fg)]'
                }`}
              >
                <Eye size={16} strokeWidth={1.5} />
                <span>Preview Résumé</span>
              </button>
              <a
                href={personal.resume}
                download="Kunal_Prabhakar_Applied_AI_Engineer_Resume.pdf"
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-[var(--border-hi)] bg-transparent text-[var(--fg-secondary-3)] text-[14px] font-medium rounded-lg transition-all duration-300 hover:-translate-y-0.5 hover:border-[#60A5FA] hover:text-[#60A5FA] hover:shadow-[0_0_18px_rgba(96,165,250,0.35)]"
              >
                <Download size={16} strokeWidth={1.5} />
                <span>Download</span>
              </a>
              <button
                onClick={scrollToContact}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-[14px] font-medium rounded-lg transition-all duration-300 hover:-translate-y-0.5 hover:border-[#7C5CFC] hover:text-[#7C5CFC] hover:shadow-[0_0_18px_rgba(124,92,252,0.35)] ${
                  btnIndex === 2
                    ? 'border border-[#7C5CFC] text-[#7C5CFC] shadow-[0_0_16px_rgba(124,92,252,0.3)]'
                    : 'border border-[var(--border)] bg-transparent text-[var(--fg-secondary-3)]'
                }`}
              >
                <span>Contact</span>
              </button>
            </motion.div>

            {/* Social Links + Copy Email */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.38 }}
              className="flex flex-wrap items-center gap-5 text-[14px]"
            >
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[var(--fg-muted-3)] hover:text-[var(--fg)] transition-colors duration-200"
                aria-label="GitHub"
              >
                <GitHubIcon size={16} />
                <span>GitHub</span>
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[var(--fg-muted-3)] hover:text-[var(--fg)] transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <LinkedInIcon size={16} />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="text-[var(--fg-muted-3)] hover:text-[var(--fg)] transition-colors duration-200"
              >
                {personal.email}
              </a>
              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 text-[12px] font-mono px-2.5 py-1 rounded-md border border-[var(--border)] text-[var(--fg-muted-3)] hover:text-[#34D399] hover:border-[#34D399] hover:shadow-[0_0_14px_rgba(52,211,153,0.3)] hover:-translate-y-0.5 transition-all duration-300"
                aria-label="Copy email address"
              >
                {copied ? <Check size={12} className="text-[#34D399]" /> : <Copy size={12} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </motion.div>
            <div role="status" aria-live="polite" className="sr-only">
              {copied ? 'Email copied to clipboard' : ''}
            </div>
          </motion.div>

          {/* Hero Right: Circular Portrait with Orbit Rings & Floating Badges */}
          <motion.div
            style={reduced ? undefined : { x: photoX, y: photoY }}
            className="flex flex-col justify-center items-center"
          >
            <div className="relative w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] lg:w-[380px] lg:h-[380px] flex items-center justify-center">
              {/* Three Orbit Rings: clockwise -> anticlockwise -> clockwise */}
              <div className="absolute w-[264px] h-[264px] sm:w-[320px] sm:h-[320px] lg:w-[340px] lg:h-[340px] rounded-full border border-[rgba(52,211,153,0.16)] pointer-events-none animate-[spin-cw_18s_linear_infinite]">
                <div className="absolute -top-[2.5px] left-1/2 -translate-x-1/2 w-[5px] h-[5px] bg-[#34D399] rounded-full" />
              </div>
              <div className="absolute w-[240px] h-[240px] sm:w-[290px] sm:h-[290px] lg:w-[310px] lg:h-[310px] rounded-full border border-[rgba(34,211,238,0.16)] pointer-events-none animate-[spin-ccw_24s_linear_infinite]">
                <div className="absolute -top-[2.5px] left-1/2 -translate-x-1/2 w-[5px] h-[5px] bg-[#22D3EE] rounded-full" />
              </div>
              <div className="absolute w-[216px] h-[216px] sm:w-[260px] sm:h-[260px] lg:w-[280px] lg:h-[280px] rounded-full border border-[var(--border)] pointer-events-none animate-[spin-cw_32s_linear_infinite]">
                <div className="absolute -top-[2.5px] left-1/2 -translate-x-1/2 w-[5px] h-[5px] bg-[#7C5CFC] rounded-full" />
              </div>

              {/* Avatar Image Wrap */}
              <div className="relative w-[200px] h-[200px] sm:w-[240px] sm:h-[240px] lg:w-[260px] lg:h-[260px] rounded-full overflow-hidden border border-[var(--border-strong)] shadow-[0_0_24px_rgba(52,211,153,0.12)] z-10">
                <img
                  src={personal.photo}
                  alt="Kunal Prabhakar"
                  className="w-full h-full object-cover"
                  style={{ filter: 'saturate(0.92) contrast(1.04)', objectPosition: '50% 24%' }}
                />
              </div>

              {/* Floating Badges */}
              <div className="absolute top-2 right-0 sm:-right-4 bg-[var(--surface-3)] border border-[var(--border)] rounded-full px-3 py-1.5 text-[11px] font-medium text-[var(--fg-secondary)] flex items-center gap-1.5 whitespace-nowrap z-20 transition-all duration-300 cursor-default hover:-translate-y-0.5 hover:border-[#34D399] hover:shadow-[0_0_16px_rgba(52,211,153,0.35)] hover:text-[#34D399]">
                <Cpu size={11} className="text-[#34D399]" />
                <span>AI Systems</span>
              </div>

              <div className="absolute bottom-2 left-0 sm:-left-4 bg-[var(--surface-3)] border border-[var(--border)] rounded-full px-3 py-1.5 text-[11px] font-medium text-[var(--fg-secondary)] flex items-center gap-1.5 whitespace-nowrap z-20 transition-all duration-300 cursor-default hover:-translate-y-0.5 hover:border-[#22D3EE] hover:shadow-[0_0_16px_rgba(34,211,238,0.35)] hover:text-[#22D3EE]">
                <Terminal size={11} className="text-[#22D3EE]" />
                <span>Applied AI</span>
              </div>
            </div>

            <p className="mt-5 font-mono text-xs tracking-widest text-[var(--fg-muted-3)]">
              · <span className="text-[#34D399]">OPEN TO ROLES</span> ·
            </p>
          </motion.div>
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
              className="px-4 py-2 rounded-lg border border-[var(--border-hi)] text-sm font-medium text-[var(--fg)] hover:border-[#34D399] hover:text-[#34D399] transition-colors"
            >
              Open in new tab
            </a>
            <a
              href={personal.resume}
              download="Kunal_Prabhakar_Applied_AI_Engineer_Resume.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#34D399] text-[#090B10] text-sm font-semibold hover:bg-[#4ADE80] transition-colors"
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
