import { useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ChevronDown, GitBranch, ArrowRight, Scale, Sparkles } from 'lucide-react'
import type { SystemData } from '../data/content'
import { deepDives } from '../data/content'

interface Props {
  system: SystemData
  isLight: boolean
  fg: string
  secondary: string
  muted: string
}

const sections = [
  { key: 'decisions', label: 'Architecture Decisions', icon: GitBranch },
  { key: 'flow', label: 'Execution Flow', icon: ArrowRight },
  { key: 'tradeoffs', label: 'Trade-offs', icon: Scale },
  { key: 'future', label: 'Future Improvements', icon: Sparkles },
] as const

export default function ArchitectureDeepDive({ system, isLight, fg, secondary, muted }: Props) {
  const [open, setOpen] = useState(false)
  const reduced = useReducedMotion() ?? false
  const dive = deepDives[system.id]

  if (!dive) return null

  const row = (children: string[]) =>
    children.map(item => (
      <li key={item} className="text-[13px] leading-relaxed" style={{ color: secondary }}>
        {item}
      </li>
    ))

  return (
    <div className="mt-7">
      <button
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        className="flex items-center gap-2 text-[11px] font-mono tracking-widest uppercase transition-colors"
        style={{ color: open ? fg : secondary }}
      >
        <span
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-md"
          style={{
            background: isLight ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.06)',
            border: `1px solid ${isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.12)'}`,
          }}
        >
          {open ? 'Close' : 'View'} Architecture
          <ChevronDown
            size={14}
            className={`${reduced ? '' : 'transition-transform duration-300'} ${open ? 'rotate-180' : ''}`}
          />
        </span>
      </button>

      {open && (
        <div className="mt-4 space-y-5">
          <div>
            <h4 className="text-[10px] font-mono tracking-widest uppercase mb-1.5" style={{ color: muted }}>
              Problem
            </h4>
            <p className="text-[13px] leading-relaxed" style={{ color: secondary }}>
              {dive.problem}
            </p>
          </div>

          {sections.map(({ key, label, icon: Icon }) => (
            <div key={key}>
              <h4 className="flex items-center gap-1.5 text-[10px] font-mono tracking-widest uppercase mb-1.5" style={{ color: muted }}>
                <Icon size={12} />
                {label}
              </h4>
              {key === 'flow' ? (
                <div className="flex flex-wrap items-center gap-1.5">
                  {dive.flow.map((step, i) => (
                    <span key={step} className="flex items-center gap-1.5">
                      <span
                        className="text-[11px] font-mono px-2 py-1 rounded-md"
                        style={{
                          color: fg,
                          background: isLight ? 'rgba(0,0,0,0.06)' : 'rgba(124,92,252,0.12)',
                          border: `1px solid ${isLight ? 'rgba(0,0,0,0.1)' : 'rgba(124,92,252,0.3)'}`,
                        }}
                      >
                        {step}
                      </span>
                      {i < dive.flow.length - 1 && <ArrowRight size={12} style={{ color: muted }} />}
                    </span>
                  ))}
                </div>
              ) : (
                <ul className="space-y-1.5 list-disc pl-4">{row(dive[key])}</ul>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
