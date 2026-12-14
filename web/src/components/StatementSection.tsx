import { useEffect, useRef, useState } from 'react'
import { useScroll, useMotionValue, useMotionValueEvent, useReducedMotion } from 'framer-motion'

/**
 * Topology Nodes Definition
 */
interface NodeData {
  id: string
  step: string
  label: string
  sub: string
  x: number
  y: number
  w: number
  h: number
  color: string
  accent?: boolean
}

const mainNodes: NodeData[] = [
  { id: 'node1', step: '01', label: 'UNDERSTAND REQUIREMENT', sub: 'Problem Discovery & Analysis', x: 400, y: 70, w: 340, h: 58, color: '#e8a35e' },
  { id: 'node2', step: '02', label: 'MAP MANUAL WORKFLOW', sub: 'Process & Bottleneck Mapping', x: 400, y: 190, w: 340, h: 58, color: '#e8a35e' },
  { id: 'node3', step: '03', label: 'DESIGN AI SYSTEM', sub: 'Architecture & Tech Selection', x: 400, y: 310, w: 340, h: 58, color: '#7C5CFC' },
  { id: 'node4', step: '04', label: 'AI / AGENTS', sub: 'LLMs · RAG · Tool Calling', x: 400, y: 430, w: 320, h: 62, color: '#22D3EE', accent: true },
]

const aiBranches: NodeData[] = [
  { id: 'branch-backend', step: '', label: 'BACKEND', sub: 'APIs & Services', x: 165, y: 550, w: 220, h: 54, color: '#7C5CFC' },
  { id: 'branch-frontend', step: '', label: 'FRONTEND', sub: 'Interactive UI', x: 400, y: 550, w: 220, h: 54, color: '#22D3EE' },
  { id: 'branch-data', step: '', label: 'DATA', sub: 'Vectors & Pipelines', x: 635, y: 550, w: 220, h: 54, color: '#e8a35e' },
]

const midNodes: NodeData[] = [
  { id: 'node5', step: '05', label: 'BUILD & INTEGRATE', sub: 'Full-Stack Implementation', x: 400, y: 690, w: 340, h: 58, color: '#e8a35e' },
  { id: 'node6', step: '06', label: 'PRODUCTION', sub: 'Deployed & Monitored', x: 400, y: 810, w: 320, h: 60, color: '#22D3EE', accent: true },
]

const prodBranches: NodeData[] = [
  { id: 'prod-deploy', step: '', label: 'DEPLOY', sub: 'CI/CD & Cloud', x: 165, y: 930, w: 220, h: 52, color: '#e8a35e' },
  { id: 'prod-observe', step: '', label: 'OBSERVE', sub: 'Logs & Evals', x: 400, y: 930, w: 220, h: 52, color: '#7C5CFC' },
  { id: 'prod-iterate', step: '', label: 'ITERATE', sub: 'Tuning & Feedback', x: 635, y: 930, w: 220, h: 52, color: '#22D3EE' },
]

const finalNode: NodeData = {
  id: 'node7', step: '07', label: 'REDUCE MANUAL WORK', sub: 'Automated ROI & Efficiency', x: 400, y: 1070, w: 340, h: 60, color: '#e8a35e', accent: true
}

export default function StatementSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion() ?? false
  const [scrollProgress, setScrollProgress] = useState(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 20%']
  })

  const maxProgress = useMotionValue(0)

  useEffect(() => {
    const initialVal = scrollYProgress.get()
    if (initialVal >= 0.85) {
      maxProgress.set(1)
      setScrollProgress(1)
    } else if (initialVal > maxProgress.get()) {
      maxProgress.set(initialVal)
      setScrollProgress(initialVal)
    }
  }, [scrollYProgress, maxProgress])

  useMotionValueEvent(scrollYProgress, 'change', latest => {
    if (latest > maxProgress.get()) {
      maxProgress.set(latest)
      setScrollProgress(latest)
    }
  })

  const p = reduced ? 1 : scrollProgress

  const show1 = p >= 0.05
  const showLine1 = p >= 0.12
  const show2 = p >= 0.18
  const showLine2 = p >= 0.25
  const show3 = p >= 0.30
  const showLine3 = p >= 0.36
  const show4 = p >= 0.42
  const showAIBranches = p >= 0.48
  const show5 = p >= 0.58
  const showLine5 = p >= 0.65
  const show6 = p >= 0.72
  const showProdBranches = p >= 0.78
  const show7 = p >= 0.88

  const renderNode = (node: NodeData, visible: boolean) => {
    const opacity = visible ? 1 : 0
    const transform = visible ? 'translateY(0px)' : 'translateY(8px)'

    return (
      <g
        key={node.id}
        style={{
          opacity,
          transform,
          transition: 'opacity 0.35s ease-out, transform 0.35s ease-out'
        }}
      >
        {/* Background box */}
        <rect
          x={node.x - node.w / 2}
          y={node.y - node.h / 2}
          width={node.w}
          height={node.h}
          rx={8}
          fill="var(--surface-4)"
          stroke={node.color}
          strokeWidth={node.accent ? 1.5 : 1}
          strokeOpacity={visible ? (node.accent ? 0.9 : 0.6) : 0.2}
          className="transition-all duration-300"
        />
        {/* Left accent pill */}
        <rect
          x={node.x - node.w / 2 + 8}
          y={node.y - node.h / 2 + 8}
          width={3}
          height={node.h - 16}
          rx={1.5}
          fill={node.color}
        />
        {/* Step indicator */}
        {node.step && (
          <text
            x={node.x - node.w / 2 + 18}
            y={node.y + 4}
            fill={node.color}
            fontSize={14}
            fontWeight={700}
            fontFamily="'JetBrains Mono', monospace"
          >
            {node.step}
          </text>
        )}
        {/* Main Label */}
        <text
          x={node.x + (node.step ? 10 : 0)}
          y={node.y + (node.sub ? -4 : 5)}
          textAnchor="middle"
          fill="var(--fg-soft-2)"
          fontSize={17}
          fontWeight={700}
          fontFamily="Inter, sans-serif"
          letterSpacing="0.03em"
        >
          {node.label}
        </text>
        {/* Subtitle */}
        {node.sub && (
          <text
            x={node.x + (node.step ? 10 : 0)}
            y={node.y + 16}
            textAnchor="middle"
            fill="var(--fg-muted-3)"
            fontSize={13.5}
            fontFamily="'JetBrains Mono', monospace"
            letterSpacing="0.02em"
          >
            {node.sub}
          </text>
        )}
        {/* Status Glow Dot */}
        {visible && (
          <circle
            cx={node.x + node.w / 2 - 12}
            cy={node.y}
            r={2.5}
            fill={node.color}
            className="animate-pulse"
          />
        )}
      </g>
    )
  }

  return (
    <section
      id="statement"
      ref={containerRef}
      className="relative bg-[color-mix(in_oklch,var(--bg-5)_62%,transparent)] text-[var(--fg-soft-2)] pt-10 md:pt-14 pb-10 md:pb-14 px-6 overflow-visible border-b border-[var(--statement-border)]"
    >
      {/* Background Grid & Ambient Glow */}
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-20" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(232,163,94,0.05) 0%, transparent 60%)'
        }}
      />

      <div className="max-w-[1500px] mx-auto relative z-10">
        {/* Section Heading Header */}
        <div className="text-center mb-5 md:mb-6">
          <h2 className="text-sm sm:text-base md:text-xl lg:text-2xl font-bold tracking-tight text-[var(--fg-soft-2)] flex flex-col items-center gap-1">
            <span className="font-mono text-[#e8a35e] tracking-[0.2em] uppercase">// MY WORKFLOW :</span>
            <span className="flex items-center gap-2">
              <span>FROM BUSINESS PROBLEM</span>
              <span className="text-[#e8a35e]">→</span>
              <span>PRODUCTION AI</span>
            </span>
          </h2>
        </div>

        {/* Responsive Architecture Topology SVG Diagram */}
        <div className="w-full overflow-x-auto flex justify-center">
          <div className="min-w-[500px] max-w-[540px] w-full">
            <svg
              viewBox="0 0 800 1140"
              className="w-full h-auto"
              role="img"
              aria-label="Engineering Workflow Topology Architecture Diagram"
            >
              <defs>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#e8a35e" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#7C5CFC" stopOpacity="0.8" />
                </linearGradient>
                <marker
                  id="arrow"
                  viewBox="0 0 10 10"
                  refX="5"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#e8a35e" />
                </marker>
                <marker
                  id="arrowViolet"
                  viewBox="0 0 10 10"
                  refX="5"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#7C5CFC" />
                </marker>
              </defs>

              {/* Main spine lines */}
              <line
                x1={400}
                y1={99}
                x2={400}
                y2={161}
                stroke="#e8a35e"
                strokeWidth={2}
                markerEnd="url(#arrow)"
                style={{ opacity: showLine1 ? 1 : 0, transition: 'opacity 0.3s' }}
              />

              <line
                x1={400}
                y1={219}
                x2={400}
                y2={281}
                stroke="#e8a35e"
                strokeWidth={2}
                markerEnd="url(#arrow)"
                style={{ opacity: showLine2 ? 1 : 0, transition: 'opacity 0.3s' }}
              />

              <line
                x1={400}
                y1={339}
                x2={400}
                y2={399}
                stroke="#7C5CFC"
                strokeWidth={2}
                markerEnd="url(#arrowViolet)"
                style={{ opacity: showLine3 ? 1 : 0, transition: 'opacity 0.3s' }}
              />

              {/* AI Branches — fan out from node4 */}
              <path
                d="M 400 461 L 165 523"
                stroke="#7C5CFC"
                strokeWidth={1.2}
                strokeDasharray="4 3"
                style={{ opacity: showAIBranches ? 0.8 : 0, transition: 'opacity 0.3s' }}
              />
              <line
                x1={400}
                y1={461}
                x2={400}
                y2={523}
                stroke="#22D3EE"
                strokeWidth={1.2}
                markerEnd="url(#arrow)"
                style={{ opacity: showAIBranches ? 0.8 : 0, transition: 'opacity 0.3s' }}
              />
              <path
                d="M 400 461 L 635 523"
                stroke="#e8a35e"
                strokeWidth={1.2}
                strokeDasharray="4 3"
                style={{ opacity: showAIBranches ? 0.8 : 0, transition: 'opacity 0.3s' }}
              />

              {/* AI Branches — fan in to node5 */}
              <path
                d="M 165 577 L 400 661"
                stroke="#7C5CFC"
                strokeWidth={1.2}
                strokeDasharray="4 3"
                style={{ opacity: showAIBranches ? 0.8 : 0, transition: 'opacity 0.3s' }}
              />
              <line
                x1={400}
                y1={577}
                x2={400}
                y2={661}
                stroke="#22D3EE"
                strokeWidth={1.2}
                markerEnd="url(#arrow)"
                style={{ opacity: showAIBranches ? 0.8 : 0, transition: 'opacity 0.3s' }}
              />
              <path
                d="M 635 577 L 400 661"
                stroke="#e8a35e"
                strokeWidth={1.2}
                strokeDasharray="4 3"
                style={{ opacity: showAIBranches ? 0.8 : 0, transition: 'opacity 0.3s' }}
              />

              <line
                x1={400}
                y1={719}
                x2={400}
                y2={780}
                stroke="#7C5CFC"
                strokeWidth={2}
                markerEnd="url(#arrowViolet)"
                style={{ opacity: showLine5 ? 1 : 0, transition: 'opacity 0.3s' }}
              />

              {/* Prod Branches — fan out from node6 */}
              <path
                d="M 400 840 L 165 904"
                stroke="#e8a35e"
                strokeWidth={1.2}
                strokeDasharray="4 3"
                style={{ opacity: showProdBranches ? 0.8 : 0, transition: 'opacity 0.3s' }}
              />
              <line
                x1={400}
                y1={840}
                x2={400}
                y2={904}
                stroke="#7C5CFC"
                strokeWidth={1.2}
                markerEnd="url(#arrow)"
                style={{ opacity: showProdBranches ? 0.8 : 0, transition: 'opacity 0.3s' }}
              />
              <path
                d="M 400 840 L 635 904"
                stroke="#22D3EE"
                strokeWidth={1.2}
                strokeDasharray="4 3"
                style={{ opacity: showProdBranches ? 0.8 : 0, transition: 'opacity 0.3s' }}
              />

              {/* Prod Branches — fan in to node7 */}
              <path
                d="M 165 956 L 400 1040"
                stroke="#e8a35e"
                strokeWidth={1.2}
                strokeDasharray="4 3"
                style={{ opacity: showProdBranches ? 0.8 : 0, transition: 'opacity 0.3s' }}
              />
              <line
                x1={400}
                y1={956}
                x2={400}
                y2={1040}
                stroke="#7C5CFC"
                strokeWidth={1.2}
                markerEnd="url(#arrow)"
                style={{ opacity: showProdBranches ? 0.8 : 0, transition: 'opacity 0.3s' }}
              />
              <path
                d="M 635 956 L 400 1040"
                stroke="#22D3EE"
                strokeWidth={1.2}
                strokeDasharray="4 3"
                style={{ opacity: showProdBranches ? 0.8 : 0, transition: 'opacity 0.3s' }}
              />

              {/* Render Nodes */}
              {renderNode(mainNodes[0], show1)}
              {renderNode(mainNodes[1], show2)}
              {renderNode(mainNodes[2], show3)}
              {renderNode(mainNodes[3], show4)}

              {/* AI Branches */}
              {aiBranches.map(b => renderNode(b, showAIBranches))}

              {/* Mid Nodes */}
              {renderNode(midNodes[0], show5)}
              {renderNode(midNodes[1], show6)}

              {/* Prod Branches */}
              {prodBranches.map(b => renderNode(b, showProdBranches))}

              {/* Final Node */}
              {renderNode(finalNode, show7)}
            </svg>
          </div>
        </div>

        {/* End-to-End Ownership Summary Footer with reduced margin */}
        <div className="mt-8 md:mt-10 text-center max-w-[800px] mx-auto pt-6 border-t border-[var(--border-soft)]">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(232,163,94,0.08)] border border-[rgba(232,163,94,0.25)] text-[#e8a35e] font-mono text-[11px] uppercase tracking-widest mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#e8a35e] animate-pulse" />
            END-TO-END OWNERSHIP
          </div>
          <p className="font-mono text-xs md:text-sm text-[var(--fg-muted-3)] tracking-wide leading-relaxed">
            Requirements <span className="text-[#e8a35e]">→</span> Architecture <span className="text-[#e8a35e]">→</span> AI <span className="text-[#e8a35e]">→</span> Backend <span className="text-[#e8a35e]">→</span> Frontend <span className="text-[#e8a35e]">→</span> Deployment <span className="text-[#e8a35e]">→</span> Iteration
          </p>
        </div>
      </div>
    </section>
  )
}
