import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import type { SystemData } from '../data/content'
import { systems } from '../data/content'
import { GitHubIcon } from './BrandIcons'
import { AgentForgeArchitecture, GatewayArchitecture, JobHuntVisual } from './SystemArchitectureVisuals'
import ArchitectureDeepDive from './ArchitectureDeepDive'
import { navigate } from '../lib/router'

const statusColors: Record<string, string> = {
  shipped: '#34D399',
  testing: '#FBBF24',
  building: '#FBBF24',
}

const sceneStyles: Record<string, { bg: string; fg: string; secondary: string; muted: string; visual: string; caption: string }> = {
  agentforge: { bg: '#0B0C10', fg: '#F4F7FB', secondary: '#A8B3C3', muted: '#6B7688', visual: 'dark', caption: 'System Architecture' },
  aigateway: { bg: '#14101F', fg: '#F4F7FB', secondary: '#B8AFF5', muted: '#7A7099', visual: 'violet', caption: 'Request Flow' },
  jobhunt: { bg: '#F2F0EA', fg: '#1A1D24', secondary: '#5A5F6B', muted: '#9CA3AF', visual: 'light', caption: 'The Workflow' },
}

function SystemScene({ system, index, total, storeRef }: {
  system: SystemData
  index: number
  total: number
  storeRef: (el: HTMLDivElement | null, index: number) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion() ?? false
  const style = sceneStyles[system.id] || sceneStyles.agentforge
  const stColor = statusColors[system.statusVariant] || '#718096'
  const isLight = style.visual === 'light'

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94])
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.6])

  const renderVisual = () => {
    if (system.id === 'aigateway') return <GatewayArchitecture />
    if (system.id === 'jobhunt') return <JobHuntVisual />
    return (
      <div className="w-full max-w-[480px] mx-auto">
        <AgentForgeArchitecture />
      </div>
    )
  }

  return (
    <div
      ref={el => {
        ref.current = el
        storeRef(el, index)
      }}
      className="sticky"
      style={{ top: `${72 + index * 4}px`, zIndex: index + 1 }}
    >
      <motion.section
        style={reduced ? { background: style.bg } : { scale, opacity, background: style.bg }}
        className="min-h-[calc(100vh-72px)] flex items-start relative overflow-hidden pt-0 pb-8 md:pb-12"
      >
        <div className={`absolute inset-0 pointer-events-none ${isLight ? 'bg-grid-light' : 'bg-grid'}`} />
        {!isLight && (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: `radial-gradient(ellipse at ${index % 2 === 0 ? '25%' : '75%'} 20%, ${stColor}12 0%, transparent 55%)` }}
          />
        )}

        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 w-full relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-[11px] font-mono tracking-widest" style={{ color: style.muted }}>
              {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: stColor }} />
            <span className="text-[11px] font-mono tracking-widest" style={{ color: stColor }}>{system.status}</span>
          </div>

          <div className="flex flex-col xl:flex-row xl:items-start gap-6 xl:gap-12">
            <div className="flex-1 min-w-0 max-w-[540px]">
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[0.98]" style={{ color: style.fg }}>
                {system.title}
              </h2>
              <p className="text-sm md:text-base mt-2 font-medium" style={{ color: style.secondary }}>{system.subtitle}</p>

              <p className="text-[14px] md:text-[15px] mt-4 leading-relaxed max-w-[520px]" style={{ color: style.secondary }}>
                {system.problem}
              </p>

              <div className="mt-5">
                <h4 className="text-[10px] font-mono tracking-widest uppercase mb-2" style={{ color: style.muted }}>
                  What It Handles
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {system.capabilities.slice(0, 6).map(c => (
                    <span
                      key={c}
                      className="text-[11px] font-mono px-2 py-0.5 rounded-md"
                      style={{
                        color: style.secondary,
                        background: isLight ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.04)',
                        border: isLight ? '1px solid rgba(0,0,0,0.08)' : '1px solid rgba(255,255,255,0.08)',
                      }}
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 mt-6">
                {system.links.github && (
                  <a
                    href={system.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors"
                    style={{
                      color: style.fg,
                      background: isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.06)',
                      border: isLight ? '1px solid rgba(0,0,0,0.1)' : '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    <GitHubIcon size={14} />
                    GitHub
                  </a>
                )}
                {system.links.live && (
                  <a
                    href={system.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors"
                    style={{ color: '#FFFFFF', background: '#7C5CFC' }}
                  >
                    Live Demo <span>→</span>
                  </a>
                )}
                {system.links.caseStudy && (
                  <button
                    onClick={() => navigate(system.links.caseStudy)}
                    className="flex items-center gap-2 px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors"
                    style={{
                      color: style.fg,
                      background: isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.06)',
                      border: isLight ? '1px solid rgba(0,0,0,0.1)' : '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    Case Study →
                  </button>
                )}
              </div>

              <ArchitectureDeepDive
                system={system}
                isLight={isLight}
                fg={style.fg}
                secondary={style.secondary}
                muted={style.muted}
              />
            </div>

            <div className="flex-1 min-w-0">
              {system.id === 'agentforge' || system.id === 'aigateway' ? (
                <h3 className="mb-1 text-center text-2xl font-bold tracking-[-0.02em]" style={{ color: style.fg }}>
                  {style.caption}
                </h3>
              ) : (
                <div className="mb-2">
                  <span className="text-[10px] font-mono tracking-widest uppercase" style={{ color: style.muted }}>
                    {style.caption}
                  </span>
                </div>
              )}
              {renderVisual()}
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  )
}

export default function SystemShowcase() {
  const sceneRefs = useRef<(HTMLDivElement | null)[]>([])
  const [activeIndex, setActiveIndex] = useState(0)

  const storeRef = (el: HTMLDivElement | null, index: number) => {
    sceneRefs.current[index] = el
  }

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      let active = 0
      sceneRefs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= 80) active = i
      })
      setActiveIndex(active)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  const scrollToScene = (i: number) => {
    sceneRefs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="systems" className="relative">
      <div className="sticky top-16 z-40 flex justify-center px-4 pt-2 pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-1.5 rounded-full border border-[var(--border-hi)] bg-[var(--nav-bg)] backdrop-blur-xl px-2 py-1.5 shadow-[0_8px_30px_rgba(0,0,0,0.35)]">
          <span className="hidden sm:block text-xs font-mono text-[var(--fg-muted-2)] tracking-widest uppercase px-3">Systems</span>
          {systems.map((s, i) => (
            <button
              key={s.id}
              onClick={() => scrollToScene(i)}
              aria-pressed={activeIndex === i}
              className={`flex items-center gap-2 rounded-full px-3.5 sm:px-5 py-1.5 text-sm font-mono transition-all duration-300 ${
                activeIndex === i
                  ? 'bg-[#7C5CFC] text-white shadow-[0_0_16px_rgba(124,92,252,0.5)]'
                  : 'text-[var(--fg-secondary-2)] hover:text-[var(--fg-soft)] hover:bg-[var(--control)]'
              }`}
            >
              <span className="text-xs opacity-70">{String(i + 1).padStart(2, '0')}</span>
              <span className="hidden md:inline">{s.title.replace(' AI', '')}</span>
            </button>
          ))}
        </div>
      </div>

      {systems.map((s, i) => (
        <SystemScene key={s.id} system={s} index={i} total={systems.length} storeRef={storeRef} />
      ))}
    </section>
  )
}
