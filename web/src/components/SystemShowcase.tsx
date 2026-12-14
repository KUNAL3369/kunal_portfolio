import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import type { SystemData } from '../data/content'
import { systems } from '../data/content'
import { GitHubIcon } from './BrandIcons'
import { ChangeGuardArchitecture, OpsBridgeArchitecture, GatewayArchitecture } from './SystemArchitectureVisuals'
import ArchitectureDeepDive from './ArchitectureDeepDive'
import { navigate } from '../lib/router'

const statusColors: Record<string, string> = {
  shipped: '#34D399',
  testing: '#FBBF24',
  building: '#FBBF24',
}

const sceneStyles: Record<string, { bg: string; fg: string; secondary: string; muted: string; accent: string; visual: string; caption: string }> = {
  changeguard: { bg: 'oklch(0.145 0.012 252)', fg: '#F4F7FB', secondary: '#B0BAC9', muted: '#768396', accent: '#34D399', visual: 'dark', caption: 'Deterministic Evaluation Pipeline' },
  opsbridge: { bg: 'oklch(0.16 0.015 262)', fg: '#F4F7FB', secondary: '#B8C0CE', muted: '#7B8494', accent: '#FBBF24', visual: 'dark', caption: 'Retrieval & Approval Workflow' },
  aigateway: { bg: 'oklch(0.135 0.013 245)', fg: '#F4F7FB', secondary: '#B0BAC9', muted: '#768396', accent: '#22D3EE', visual: 'dark', caption: 'TypeScript Gateway & SDK Flow' },
}

function SystemScene({ system, index, total, storeRef }: {
  system: SystemData
  index: number
  total: number
  storeRef: (el: HTMLDivElement | null, index: number) => void
}) {
  const reduced = useReducedMotion() ?? false
  const style = sceneStyles[system.id] || sceneStyles.changeguard
  const stColor = style.accent || statusColors[system.statusVariant] || '#34D399'
  const isLight = style.visual === 'light'

  const renderVisual = () => {
    if (system.id === 'opsbridge') {
      return (
        <div className="w-full max-w-[680px] mx-auto">
          <OpsBridgeArchitecture />
        </div>
      )
    }
    if (system.id === 'aigateway') {
      return (
        <div className="w-full max-w-[680px] mx-auto">
          <GatewayArchitecture />
        </div>
      )
    }
    return (
      <div className="w-full max-w-[680px] mx-auto">
        <ChangeGuardArchitecture />
      </div>
    )
  }

  return (
    <div
      ref={el => storeRef(el, index)}
      className="relative"
    >
      <motion.section
        initial={reduced ? undefined : { opacity: 0, y: 18 }}
        whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{ background: style.bg }}
        className="min-h-screen flex items-center relative pt-20 pb-16 md:py-24 border-t border-white/[0.06]"
      >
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
              <h2 className="text-3xl md:text-5xl font-semibold tracking-[-0.025em] leading-[1.04]" style={{ color: style.fg }}>
                {system.title}
              </h2>
              <p className="text-sm md:text-base mt-2 font-medium" style={{ color: style.secondary }}>{system.subtitle}</p>

              <p className="text-[15px] mt-4 leading-relaxed max-w-[520px]" style={{ color: style.secondary }}>
                {system.problem}
              </p>

              <div className="mt-6">
                <h4 className="text-[12px] font-medium mb-2.5" style={{ color: style.muted }}>
                  Key capabilities
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                  {system.capabilities.map(c => (
                    <li
                      key={c}
                      className="flex items-start gap-2 text-[13px] leading-snug"
                      style={{ color: style.secondary }}
                    >
                      <span className="mt-1.5 w-1 h-1 rounded-full shrink-0" style={{ background: stColor }} />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5">
                <h4 className="text-[12px] font-medium mb-2" style={{ color: style.muted }}>
                  Technology
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {system.tech.map(t => (
                    <span
                      key={t}
                      className="text-[12px] font-mono px-2.5 py-0.5 rounded-md"
                      style={{
                        color: style.secondary,
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.08)',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {system.id === 'changeguard' && (
                <div className="mt-5 rounded-xl border border-white/10 bg-[#121722] p-4">
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#768396] mb-2.5">
                    <span>Field-Level Comparison (Synthetic Invoice Fixture)</span>
                    <span className="text-[#34D399]">25 FIXTURES</span>
                  </div>
                  <div className="space-y-1.5 font-mono text-[11px]">
                    {[
                      { field: 'invoice_number', baseline: 'INV-2048', candidate: 'INV-2048', status: 'MATCH', color: '#34D399' },
                      { field: 'vendor_tax_id', baseline: '27AABCU9603R1ZM', candidate: '27AABCU9603R1ZM', status: 'MATCH', color: '#34D399' },
                      { field: 'total_amount', baseline: '14250.00', candidate: '1425.00', status: 'REGRESSION', color: '#FBBF24' },
                    ].map(row => (
                      <div
                        key={row.field}
                        className="grid grid-cols-[1.2fr_1fr_1fr_auto] gap-2 items-center rounded-lg bg-[#0B0E14] px-3 py-1.5 border border-white/[0.06]"
                      >
                        <span className="text-[#F4F7FB] truncate">{row.field}</span>
                        <span className="text-[#94A3B8] truncate">{row.baseline}</span>
                        <span className="text-[#E2E8F0] truncate">{row.candidate}</span>
                        <span
                          className="text-[10px] px-2 py-0.5 rounded font-semibold"
                          style={{ color: row.color, background: `${row.color}18` }}
                        >
                          {row.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {system.id === 'opsbridge' && (
                <div className="mt-5 rounded-xl border border-white/10 bg-[#121722] p-4">
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#7B8494] mb-2.5">
                    <span>Approval &amp; Simulated Execution Record</span>
                    <span className="text-[#FBBF24]">SIMULATED (APPEND-ONLY)</span>
                  </div>
                  <div className="space-y-1.5 font-mono text-[11px] rounded-lg bg-[#0B0E14] p-3 border border-white/[0.06]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#7B8494]">retrieval_source</span>
                      <span className="text-[#22D3EE]">pgvector · evidence-backed</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#7B8494]">human_approval</span>
                      <span className="text-[#34D399]">APPROVED</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#7B8494]">execution_mode</span>
                      <span className="text-[#FBBF24]">SIMULATED · IDEMPOTENT</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#7B8494]">audit_record</span>
                      <span className="text-[#E2E8F0]">PostgreSQL · UNIQUE constraint</span>
                    </div>
                  </div>
                </div>
              )}

              {system.id === 'aigateway' && (
                <div className="mt-5 rounded-xl border border-white/10 bg-[#121722] p-4">
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#768396] mb-2.5">
                    <span>TypeScript SDK &amp; Unified Interface</span>
                    <span className="text-[#22D3EE]">NODE.JS · FASTIFY</span>
                  </div>
                  <pre className="font-mono text-[11px] leading-relaxed text-[#E2E8F0] rounded-lg bg-[#0B0E14] p-3 border border-white/[0.06] overflow-x-auto">
{`const res = await gateway.infer({
  provider: "adapter",
  messages: [{ role: "user", content: prompt }],
}); // -> normalized response (+ streaming where supported)`}
                  </pre>
                </div>
              )}

              <div className="flex items-center gap-3 mt-6">
                {system.links.github && (
                  <a
                    href={system.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3.5 py-1.5 rounded-md text-xs font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-[#34D399] hover:text-[#34D399] hover:shadow-[0_0_16px_rgba(52,211,153,0.35)]"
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
                    className="flex items-center gap-2 px-3.5 py-1.5 rounded-md text-xs font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_18px_rgba(124,92,252,0.5)]"
                    style={{ color: '#FFFFFF', background: '#7C5CFC' }}
                  >
                    Live Demo <span>→</span>
                  </a>
                )}
                {system.links.caseStudy && (
                  <button
                    onClick={() => navigate(system.links.caseStudy)}
                    className="flex items-center gap-2 px-3.5 py-1.5 rounded-md text-xs font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-[#34D399] hover:text-[#34D399] hover:shadow-[0_0_16px_rgba(52,211,153,0.35)]"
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
              <h3 className="mb-3 text-center text-lg font-medium tracking-[-0.01em]" style={{ color: style.fg }}>
                {style.caption}
              </h3>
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
        if (el && el.getBoundingClientRect().top <= 240) active = i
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
      <div className="sticky top-16 md:top-5 z-40 flex justify-center px-4 pt-2 pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-[var(--border-hi)] bg-[var(--nav-bg)] backdrop-blur-md px-2 py-1.5">
          <span className="hidden sm:block text-xs font-mono text-[var(--fg-muted-2)] px-3">Systems</span>
          {systems.map((s, i) => (
            <button
              key={s.id}
              onClick={() => scrollToScene(i)}
              aria-pressed={activeIndex === i}
              className={`flex items-center gap-2 rounded-full px-3.5 sm:px-4 py-1 text-[13px] font-mono transition-all duration-300 ${
                activeIndex === i
                  ? 'bg-[#34D399] text-[#090B10] shadow-[0_0_16px_rgba(52,211,153,0.45)]'
                  : 'text-[var(--fg-secondary-2)] hover:text-[#34D399] hover:bg-[var(--control)]'
              }`}
            >
              <span className="text-xs opacity-70 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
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
