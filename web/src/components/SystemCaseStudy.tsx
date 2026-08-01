import { useState, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import type { ArchNode, SystemData } from '../data/content'
import { systems } from '../data/content'
import ArchitectureGraph from './ArchitectureGraph'
import ArchitecturePopover from './ArchitecturePopover'

const statusColors: Record<string, string> = {
  shipped: '#34D399',
  testing: '#FBBF24',
  building: '#FBBF24',
}

function CaseStudyCard({ system, index }: { system: SystemData; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [selectedNode, setSelectedNode] = useState<ArchNode | null>(null)
  const isReversed = index % 2 === 1
  const stColor = statusColors[system.statusVariant] || '#718096'

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start start'],
  })

  const cardScale = useTransform(scrollYProgress, [0, 1], [0.93, 1])
  const cardOpacity = useTransform(scrollYProgress, [0, 0.35], [0.5, 1])
  const cardY = useTransform(scrollYProgress, [0, 1], [40, 0])

  const handleNodeSelect = (node: ArchNode) => {
    setSelectedNode(prev => prev?.id === node.id ? null : node)
  }

  return (
    <div
      ref={ref}
      className="sticky"
      style={{ top: `${50 + index * 8}px`, zIndex: systems.length - index }}
    >
      <motion.div
        style={{ scale: cardScale, opacity: cardOpacity, y: cardY }}
        className="bg-[#0F131A] border border-[rgba(255,255,255,0.06)] rounded-xl overflow-hidden"
      >
        <div className="p-6 md:p-8 lg:p-10">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[11px] font-mono text-[#718096] tracking-widest">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: stColor }} />
            <span className="text-[11px] font-mono" style={{ color: stColor }}>{system.status}</span>
          </div>

          <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#F4F7FB] tracking-tight mt-2">
            {system.title}
          </h3>
          <p className="text-base md:text-lg text-[#A8B3C3] mt-2">{system.subtitle}</p>

          <div className={`flex flex-col ${isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:gap-12 mt-8`}>
            <div className="flex-1 min-w-0">
              <div className="space-y-6">
                <div>
                  <h4 className="text-[11px] font-mono text-[#718096] tracking-widest uppercase mb-2">The Problem</h4>
                  <p className="text-[15px] md:text-base text-[#A8B3C3] leading-relaxed">{system.problem}</p>
                </div>
                <div>
                  <h4 className="text-[11px] font-mono text-[#718096] tracking-widest uppercase mb-2">The System</h4>
                  <p className="text-[15px] md:text-base text-[#A8B3C3] leading-relaxed">{system.what}</p>
                </div>
                <div>
                  <h4 className="text-[11px] font-mono text-[#718096] tracking-widest uppercase mb-2">What I Built</h4>
                  <div className="flex flex-wrap gap-2">
                    {system.capabilities.map(c => (
                      <span key={c} className="text-sm text-[#A8B3C3] bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.08)] px-3 py-1 rounded-md">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-3 pt-2">
                  {system.links.github && (
                    <a href={system.links.github} target="_blank" rel="noopener noreferrer" className="text-sm text-[#A8B3C3] hover:text-[#F4F7FB] border border-[rgba(255,255,255,0.12)] px-4 py-2 rounded-md transition-colors">
                      GitHub <span className="text-[#718096]">→</span>
                    </a>
                  )}
                  {system.links.live && (
                    <a href={system.links.live} target="_blank" rel="noopener noreferrer" className="text-sm text-[#22D3EE] hover:text-[#67E8F9] border border-[rgba(34,211,238,0.2)] px-4 py-2 rounded-md transition-colors">
                      Live Demo <span className="text-[#22D3EE]/60">→</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <div className="relative bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-lg p-4 md:p-5">
                <ArchitectureGraph
                  architecture={system.architecture}
                  onNodeSelect={handleNodeSelect}
                  selectedNodeId={selectedNode?.id ?? null}
                  animated={true}
                  size="standard"
                />
                {selectedNode && (
                  <div className="mt-3">
                    <ArchitecturePopover node={selectedNode} onClose={() => setSelectedNode(null)} />
                  </div>
                )}
                <p className="text-xs text-[#718096] mt-3 text-center font-mono">Click any node to inspect</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default function SystemCaseStudy() {
  return (
    <section id="systems" className="py-16 md:py-24 relative">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">
        <div className="mb-10 md:mb-14">
          <span className="text-[11px] font-mono text-[#718096] tracking-widest uppercase">Featured Systems</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#F4F7FB] tracking-tight mt-3">
            Systems I&apos;ve Built
          </h2>
        </div>
        <div className="relative" style={{ paddingBottom: '40vh' }}>
          {systems.map((s, i) => (
            <CaseStudyCard key={s.id} system={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
