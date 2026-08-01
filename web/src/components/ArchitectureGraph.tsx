import { useRef, useState, useEffect, useMemo, useCallback } from 'react'
import { motion } from 'framer-motion'
import type { Architecture, ArchNode } from '../data/content'

export type GraphSize = 'standard' | 'large'

interface Props {
  architecture: Architecture
  onNodeSelect?: (node: ArchNode) => void
  selectedNodeId?: string | null
  animated?: boolean
  size?: GraphSize
}

const typeColors: Record<string, { fill: string; stroke: string; text: string }> = {
  system: { fill: 'rgba(34,211,238,0.08)', stroke: '#22D3EE', text: '#22D3EE' },
  orchestration: { fill: 'rgba(124,92,252,0.08)', stroke: '#7C5CFC', text: '#7C5CFC' },
  ai: { fill: 'rgba(52,211,153,0.08)', stroke: '#34D399', text: '#34D399' },
  tool: { fill: 'rgba(251,191,36,0.08)', stroke: '#FBBF24', text: '#FBBF24' },
  data: { fill: 'rgba(255,255,255,0.04)', stroke: '#718096', text: '#A8B3C3' },
  human: { fill: 'rgba(34,211,238,0.04)', stroke: '#22D3EE', text: '#22D3EE' },
  infra: { fill: 'rgba(255,255,255,0.04)', stroke: '#718096', text: '#A8B3C3' },
}

const statusDot: Record<string, string> = {
  operational: '#34D399',
  building: '#FBBF24',
  testing: '#FBBF24',
}

function computeLayout(nodes: ArchNode[], width: number, size: GraphSize) {
  const isLarge = size === 'large'
  const nodeH = isLarge ? 44 : 34
  const maxLabel = Math.max(...nodes.map(n => n.label.length))
  const nodeW = Math.max(isLarge ? 160 : 110, Math.min(maxLabel * (isLarge ? 9 : 7.5) + 28, isLarge ? 220 : 180))

  const layers = new Map<number, ArchNode[]>()
  nodes.forEach(n => {
    if (!layers.has(n.layer)) layers.set(n.layer, [])
    layers.get(n.layer)!.push(n)
  })

  const sortedLayers = [...layers.entries()].sort((a, b) => a[0] - b[0])
  const maxLayerWidth = Math.max(...sortedLayers.map(([_, ns]) => ns.length))
  const paddingX = Math.max(isLarge ? 36 : 16, Math.min(48, (width - nodeW) / Math.max(maxLayerWidth, 1)))
  const paddingY = isLarge ? 72 : 52
  const topPad = isLarge ? 24 : 16

  const positions = new Map<string, { x: number; y: number }>()

  sortedLayers.forEach(([_, layerNodes], li) => {
    const sorted = [...layerNodes].sort((a, b) => a.column - b.column)
    const totalW = sorted.length * nodeW + (sorted.length - 1) * paddingX
    const startX = Math.max(0, (width - totalW) / 2)
    sorted.forEach((node, ci) => {
      positions.set(node.id, {
        x: startX + ci * (nodeW + paddingX) + nodeW / 2,
        y: topPad + li * (nodeH + paddingY) + nodeH / 2,
      })
    })
  })

  const totalHeight = sortedLayers.length * (nodeH + paddingY) + topPad - paddingY + 20
  return { positions, nodeW, nodeH, totalHeight }
}

function edgePath(x1: number, y1: number, x2: number, y2: number, nodeH: number): string {
  const sy = y1 + nodeH / 2
  const ey = y2 - nodeH / 2
  const dy = ey - sy
  const cy = sy + dy * 0.45
  return `M ${x1} ${sy} C ${x1} ${cy}, ${x2} ${cy}, ${x2} ${ey}`
}

export default function ArchitectureGraph({ architecture, onNodeSelect, selectedNodeId, animated = true, size = 'standard' }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [containerWidth, setContainerWidth] = useState(600)
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null)
  const isLarge = size === 'large'

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const observer = new ResizeObserver(entries => {
      setContainerWidth(entries[0].contentRect.width)
    })
    observer.observe(el)
    setContainerWidth(el.clientWidth)
    return () => observer.disconnect()
  }, [])

  const { nodes, edges } = architecture
  const { positions, nodeW, nodeH, totalHeight } = useMemo(
    () => computeLayout(nodes, containerWidth, size),
    [nodes, containerWidth, size]
  )

  const connectedNodeIds = useMemo(() => {
    if (!hoveredNodeId) return new Set<string>()
    const ids = new Set<string>([hoveredNodeId])
    edges.forEach(e => {
      if (e.from === hoveredNodeId || e.to === hoveredNodeId) {
        ids.add(e.from)
        ids.add(e.to)
      }
    })
    return ids
  }, [hoveredNodeId, edges])

  const handleClick = useCallback((node: ArchNode) => {
    onNodeSelect?.(node)
  }, [onNodeSelect])

  const svgWidth = Math.max(containerWidth, 400)
  const svgHeight = Math.max(totalHeight, 250)
  const labelFontSize = isLarge ? 13 : 11

  return (
    <div ref={containerRef} className="w-full overflow-visible">
      <svg
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full"
        style={{ height: 'auto', minHeight: isLarge ? '340px' : '240px' }}
      >
        {edges.map(edge => {
          const from = positions.get(edge.from)
          const to = positions.get(edge.to)
          if (!from || !to) return null
          const key = `${edge.from}-${edge.to}`
          const isActive = hoveredNodeId ? (connectedNodeIds.has(edge.from) && connectedNodeIds.has(edge.to)) : true
          const isDimmed = hoveredNodeId ? !isActive : false
          return (
            <motion.path
              key={key}
              d={edgePath(from.x, from.y, to.x, to.y, nodeH)}
              fill="none"
              strokeWidth={isLarge ? 2 : 1.5}
              stroke={isActive ? '#22D3EE' : '#202936'}
              strokeOpacity={isDimmed ? 0.06 : isActive ? 0.45 : 0.15}
              strokeLinecap="round"
              initial={animated ? { pathLength: 0, opacity: 0 } : undefined}
              animate={animated ? { pathLength: 1, opacity: 1 } : undefined}
              transition={animated ? { duration: 0.6, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] } : undefined}
            />
          )
        })}

        {nodes.map(node => {
          const pos = positions.get(node.id)
          if (!pos) return null
          const colors = typeColors[node.type]
          const isSelected = node.id === selectedNodeId
          const isHovered = node.id === hoveredNodeId
          const isDimmed = hoveredNodeId ? !connectedNodeIds.has(node.id) : false
          const nodeOpacity = isDimmed ? 0.15 : 1
          const labelClass = isLarge ? 'arch-node-label-large' : 'arch-node-label'
          const dotR = isLarge ? 4 : 3

          return (
            <motion.g
              key={node.id}
              style={{ opacity: nodeOpacity, cursor: 'pointer' }}
              initial={animated ? { opacity: 0, y: 10 } : undefined}
              animate={animated ? { opacity: 1, y: 0 } : undefined}
              transition={animated ? { duration: 0.3, delay: 0.2 + node.layer * 0.07 } : undefined}
              onMouseEnter={() => setHoveredNodeId(node.id)}
              onMouseLeave={() => setHoveredNodeId(null)}
              onClick={() => handleClick(node)}
            >
              <rect
                x={pos.x - nodeW / 2}
                y={pos.y - nodeH / 2}
                width={nodeW}
                height={nodeH}
                rx={isLarge ? 6 : 4}
                fill={isSelected || isHovered ? colors.fill : 'rgba(255,255,255,0.02)'}
                stroke={isSelected ? colors.stroke : isHovered ? colors.stroke : 'rgba(255,255,255,0.1)'}
                strokeWidth={isSelected ? 2 : isHovered ? 1.5 : 1}
              />
              <rect
                x={pos.x - nodeW / 2}
                y={pos.y - nodeH / 2 + 4}
                width={isLarge ? 4 : 3}
                height={nodeH - 8}
                rx={isLarge ? 2 : 1.5}
                fill={colors.stroke}
              />
              <text
                x={pos.x + (isLarge ? 12 : 8)}
                y={pos.y + 1}
                textAnchor="start"
                className={labelClass}
                fill={colors.text}
                fontSize={labelFontSize}
              >
                {node.label}
              </text>
              <circle
                cx={pos.x - nodeW / 2 + (isLarge ? 14 : 10)}
                cy={pos.y - nodeH / 2 + (isLarge ? 10 : 7)}
                r={dotR}
                fill={statusDot[node.status] || '#718096'}
                opacity={0.85}
              />
            </motion.g>
          )
        })}
      </svg>
    </div>
  )
}
