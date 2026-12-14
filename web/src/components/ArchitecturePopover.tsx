import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import type { ArchNode } from '../data/content'

interface Props {
  node: ArchNode
  onClose: () => void
}

const statusConfig: Record<string, { label: string; color: string }> = {
  operational: { label: 'Operational', color: '#e8a35e' },
  building: { label: 'Building', color: '#FBBF24' },
  testing: { label: 'Testing', color: '#FBBF24' },
}

const typeLabels: Record<string, string> = {
  system: 'System / Service',
  orchestration: 'Orchestration Layer',
  ai: 'AI / Model',
  tool: 'Tool / Integration',
  data: 'Data / Storage',
  human: 'Human Interaction',
  infra: 'Infrastructure',
}

export default function ArchitecturePopover({ node, onClose }: Props) {
  const st = statusConfig[node.status] || { label: 'Unknown', color: '#718096' }
  const typeLabel = typeLabels[node.type] || node.type

  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.96 }}
      transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
      className="bg-[#0F131A] border border-[rgba(255,255,255,0.08)] rounded-lg shadow-xl w-[280px]"
    >
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <span className="text-[11px] font-mono text-[#718096] tracking-widest uppercase">Component</span>
        <button onClick={onClose} className="text-[#718096] hover:text-[#F4F7FB] transition-colors p-0.5">
          <X size={14} />
        </button>
      </div>
      <div className="px-4 pb-4">
        <h4 className="text-base font-semibold text-[#F4F7FB] mb-3">{node.label}</h4>
        <div className="space-y-3">
          <div>
            <span className="text-[11px] font-mono text-[#718096] tracking-widest uppercase block mb-0.5">Type</span>
            <span className="text-sm text-[#A8B3C3]">{typeLabel}</span>
          </div>
          <div>
            <span className="text-[11px] font-mono text-[#718096] tracking-widest uppercase block mb-0.5">Role</span>
            <p className="text-sm text-[#A8B3C3] leading-relaxed">{node.description}</p>
          </div>
          <div>
            <span className="text-[11px] font-mono text-[#718096] tracking-widest uppercase block mb-0.5">Status</span>
            <span className="flex items-center gap-2 text-sm" style={{ color: st.color }}>
              <span className="w-2 h-2 rounded-full" style={{ background: st.color }} />
              {st.label}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
