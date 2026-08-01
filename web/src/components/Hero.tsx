import { useRef, useState, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { personal } from '../data/content'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { Cpu, Terminal, ArrowRight, Download } from 'lucide-react'

const networkNodes = [
  { id: 'n1', x: 12, y: 10, size: 2, color: '#7C5CFC', depth: 20, delay: 0 },
  { id: 'n2', x: 78, y: 14, size: 2, color: 'var(--fg-muted)', depth: 30, delay: 1 },
  { id: 'n3', x: 30, y: 82, size: 2, color: 'var(--fg-muted)', depth: 24, delay: 2 },
  { id: 'n4', x: 88, y: 62, size: 2, color: '#7C5CFC', depth: 36, delay: 3 },
  { id: 'n5', x: 55, y: 26, size: 2, color: 'var(--fg-secondary)', depth: 28, delay: 4 },
  { id: 'n6', x: 62, y: 78, size: 2, color: 'var(--fg-muted)', depth: 18, delay: 5 },
]

function NetworkNode({ node, mouseX, mouseY, reduced }: {
  node: typeof networkNodes[number]
  mouseX: MotionValue<number>
  mouseY: MotionValue<number>
  reduced: boolean
}) {
  const x = useTransform(mouseX, [-0.5, 0.5], [-node.depth, node.depth])
  const y = useTransform(mouseY, [-0.5, 0.5], [-node.depth, node.depth])

  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        left: `${node.x}%`,
        top: `${node.y}%`,
        width: node.size * 2,
        height: node.size * 2,
        background: node.color,
        x: reduced ? 0 : x,
        y: reduced ? 0 : y,
      }}
      animate={{ opacity: [0.12, 0.4, 0.12] }}
      transition={{ duration: 9 + node.delay, repeat: Infinity, ease: 'easeInOut' }}
    />
  )
}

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
  const [chipIndex, setChipIndex] = useState(0)
  const [btnIndex, setBtnIndex] = useState(0)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(media.matches)
    const onMedia = (e: MediaQueryListEvent) => setReduced(e.matches)
    media.addEventListener('change', onMedia)
    return () => media.removeEventListener('change', onMedia)
  }, [])

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const onMouse = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
      mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
    }
    el.addEventListener('mousemove', onMouse)
    return () => el.removeEventListener('mousemove', onMouse)
  }, [mouseX, mouseY])

  const scrollToSystems = () => {
    document.getElementById('systems')?.scrollIntoView({ behavior: 'smooth' })
  }

  const techTags = ['AI Agents', 'MCP', 'RAG', 'LLM Apps', 'AI Infrastructure']

  useEffect(() => {
    if (reduced) return
    const id = window.setInterval(() => {
      setChipIndex(i => (i + 1) % techTags.length)
    }, 800)
    return () => window.clearInterval(id)
  }, [reduced, techTags.length])

  useEffect(() => {
    if (reduced) return
    const id = window.setInterval(() => {
      setBtnIndex(i => (i + 1) % 2)
    }, 800)
    return () => window.clearInterval(id)
  }, [reduced])

  return (
    <section id="hero" ref={sectionRef} className="min-h-screen pt-20 flex items-center relative overflow-hidden bg-[var(--bg)]">
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-40" />
      <div className="absolute inset-0 bg-radial-accent pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-5 lg:px-6 w-full relative z-10 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10 lg:gap-12 items-center">

          {/* Hero Left Content */}
          <motion.div
            style={reduced ? undefined : { x: textX, y: textY }}
            className="flex-1 min-w-0 max-w-[760px] relative z-20"
          >
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              className="inline-flex items-center gap-2.5 font-mono text-[12px] tracking-[0.28em] uppercase text-[var(--fg-muted)] mb-8"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#38D39F]" />
              <span>APPLIED AI ENGINEER</span>
            </motion.div>

            {/* Hero Name */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-[clamp(48px,6.5vw,76px)] font-extrabold leading-[1.02] tracking-[-0.03em] whitespace-nowrap bg-gradient-to-b from-[var(--fg-strong)] via-[var(--fg)] to-[var(--fg-secondary-3)] bg-clip-text text-transparent mb-7"
            >
              Kunal Prabhakar
            </motion.h1>

            {/* Statement (role text) */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-[clamp(17px,2.1vw,20px)] font-medium text-[#7C5CFC] leading-relaxed mb-8"
            >
              Building AI systems from real business problems → production software.
            </motion.p>

            {/* Technology Chips — GitHub-style tags */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex flex-wrap items-center gap-2 mb-10"
            >
              {techTags.map((tag, index) => (
                <span
                  key={tag}
                  className={`text-[12px] font-mono rounded-md px-2.5 py-1 transition-all duration-500 cursor-default hover:-translate-y-0.5 hover:border-[#7C5CFC] hover:shadow-[0_0_16px_rgba(124,92,252,0.35)] hover:text-[#7C5CFC] ${
                    chipIndex === index
                      ? 'text-[#7C5CFC] bg-[#7C5CFC]/10 border border-[#7C5CFC]/40 shadow-[0_0_16px_rgba(124,92,252,0.35)]'
                      : 'text-[var(--fg-secondary)] bg-[var(--surface)] border border-[var(--border)]'
                  }`}
                >
                  {tag}
                </span>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex flex-wrap items-center gap-3.5 mb-10"
            >
              <button
                onClick={scrollToSystems}
                className={`inline-flex items-center gap-2 px-6 py-3 text-white text-[15px] font-semibold rounded-[14px] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_24px_rgba(124,92,252,0.5)] ${
                  btnIndex === 0
                    ? 'bg-[#8D73FF] shadow-[0_0_24px_rgba(124,92,252,0.5)]'
                    : 'bg-[#7C5CFC] shadow-[0_0_12px_rgba(124,92,252,0.25)] hover:bg-[#8D73FF]'
                }`}
              >
                <span>Explore Systems</span>
                <ArrowRight size={16} />
              </button>
              <a
                href={personal.resume}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-6 py-3 text-[15px] font-medium rounded-[14px] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#7C5CFC] hover:text-[#7C5CFC] hover:shadow-[0_0_16px_rgba(124,92,252,0.35)] ${
                  btnIndex === 1
                    ? 'border border-[#7C5CFC] text-[#7C5CFC] shadow-[0_0_18px_rgba(124,92,252,0.35)]'
                    : 'border border-[var(--border-hi)] bg-transparent text-[var(--fg)]'
                }`}
              >
                <span>Resume</span>
                <Download size={16} />
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex items-center gap-6"
            >
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors duration-300"
                aria-label="GitHub"
              >
                <GitHubIcon size={18} />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <LinkedInIcon size={18} />
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="text-[var(--fg-muted)] hover:text-[var(--fg)] text-sm transition-colors duration-300"
              >
                Email
              </a>
            </motion.div>

            {/* Availability Status */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex items-center gap-2.5 mt-8"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#38D39F]" />
              <span className="font-mono text-[13px] text-[var(--fg-secondary)]">
                Open to AI engineering opportunities
              </span>
            </motion.div>
          </motion.div>

          {/* Hero Right: Circular Portrait */}
          <motion.div
            style={reduced ? undefined : { x: photoX, y: photoY }}
            className="flex flex-col justify-center items-center"
          >
            <div className="relative w-[380px] h-[380px] flex items-center justify-center">

              {/* Faint Architecture Wireframe Behind Portrait */}
              <motion.svg
                className="absolute inset-0 w-full h-full pointer-events-none z-0"
                viewBox="0 0 320 320"
                fill="none"
                aria-hidden="true"
                animate={{ opacity: [0.1, 0.16, 0.1] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <g stroke="#7C5CFC" strokeOpacity="0.35">
                  <rect x="56" y="60" width="52" height="26" rx="6" />
                  <rect x="212" y="64" width="52" height="26" rx="6" />
                  <rect x="224" y="220" width="52" height="26" rx="6" />
                  <rect x="44" y="226" width="52" height="26" rx="6" />
                  <rect x="134" y="40" width="52" height="26" rx="6" />
                  <rect x="146" y="258" width="52" height="26" rx="6" />

                  <circle cx="82" cy="73" r="2" fill="#7C5CFC" fillOpacity="0.5" />
                  <circle cx="238" cy="77" r="2" fill="#7C5CFC" fillOpacity="0.5" />
                  <circle cx="250" cy="233" r="2" fill="#7C5CFC" fillOpacity="0.5" />
                  <circle cx="70" cy="239" r="2" fill="#7C5CFC" fillOpacity="0.5" />
                  <circle cx="160" cy="53" r="2" fill="#7C5CFC" fillOpacity="0.5" />
                  <circle cx="172" cy="271" r="2" fill="#7C5CFC" fillOpacity="0.5" />

                  <path d="M108 73 L160 53" />
                  <path d="M160 53 L212 77" />
                  <path d="M238 77 L250 233" />
                  <path d="M250 233 L172 271" />
                  <path d="M172 271 L70 239" />
                  <path d="M70 239 L82 73" />
                  <path d="M82 73 L160 160" />
                  <path d="M160 160 L238 77" />
                  <path d="M160 160 L250 233" />
                  <path d="M160 160 L70 239" />
                </g>
              </motion.svg>

              {/* Three Orbit Rings: clockwise → anticlockwise → clockwise */}
              <div className="absolute w-[340px] h-[340px] rounded-full border border-[rgba(52,211,153,0.12)] pointer-events-none animate-[spin-cw_18s_linear_infinite]">
                <div className="absolute -top-[2.5px] left-1/2 -translate-x-1/2 w-[5px] h-[5px] bg-[#34D399] rounded-full" />
              </div>
              <div className="absolute w-[310px] h-[310px] rounded-full border border-[rgba(34,211,238,0.12)] pointer-events-none animate-[spin-ccw_24s_linear_infinite]">
                <div className="absolute -top-[2.5px] left-1/2 -translate-x-1/2 w-[5px] h-[5px] bg-[#22D3EE] rounded-full" />
              </div>
              <div className="absolute w-[280px] h-[280px] rounded-full border border-[var(--border)] pointer-events-none animate-[spin-cw_32s_linear_infinite]">
                <div className="absolute -top-[2.5px] left-1/2 -translate-x-1/2 w-[5px] h-[5px] bg-[#7C5CFC] rounded-full" />
              </div>

              {/* Avatar Image Wrap */}
              <div className="relative w-[260px] h-[260px] rounded-full overflow-hidden border border-[var(--border-strong)] shadow-[0_0_24px_rgba(124,92,252,0.12)] z-10">
                <img
                  src={personal.photo}
                  alt="Kunal Prabhakar"
                  className="w-full h-full object-cover"
                  style={{ filter: 'saturate(0.9) contrast(1.05)', objectPosition: '50% 28%' }}
                />
              </div>

              {/* Floating Badges */}
              <div className="absolute top-2 -right-6 bg-[var(--surface-3)] border border-[var(--border)] rounded-full px-3 py-1.5 text-[11px] font-medium text-[var(--fg-secondary)] flex items-center gap-1.5 whitespace-nowrap z-20 transition-all duration-300 cursor-default hover:-translate-y-0.5 hover:border-[#7C5CFC] hover:shadow-[0_0_16px_rgba(124,92,252,0.35)] hover:text-[#7C5CFC]">
                <Cpu size={11} className="text-[#7C5CFC]" />
                <span>AI Systems</span>
              </div>

              <div className="absolute bottom-2 -left-6 bg-[var(--surface-3)] border border-[var(--border)] rounded-full px-3 py-1.5 text-[11px] font-medium text-[var(--fg-secondary)] flex items-center gap-1.5 whitespace-nowrap z-20 transition-all duration-300 cursor-default hover:-translate-y-0.5 hover:border-[#7C5CFC] hover:shadow-[0_0_16px_rgba(124,92,252,0.35)] hover:text-[#7C5CFC]">
                <Terminal size={11} className="text-[#7C5CFC]" />
                <span>Deployed</span>
              </div>

            </div>

            {/* Status Text Under Portrait */}
            <div className="mt-6 text-center">
              <p className="font-mono text-xs tracking-widest text-[var(--fg-muted)]">
                · <span className="text-[#34D399]">ONLINE</span>
              </p>
              <p className="font-mono text-sm mt-1.5 text-[var(--fg-muted)]">
                <span className="text-[#EC4899]">→</span> building the next system
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none z-[5]">
        {networkNodes.map(node => (
          <NetworkNode key={node.id} node={node} mouseX={smoothX} mouseY={smoothY} reduced={reduced} />
        ))}
      </div>
    </section>
  )
}
