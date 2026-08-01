import type { CSSProperties } from 'react'
import { stackCategories, aiDevelopmentTools } from '../data/content'
import { techVisuals, fallbackVisual, type AnyIcon } from './TechIcons'

function TechBadge({ icon: Icon, label, color }: { icon: AnyIcon; label: string; color: string }) {
  return (
    <span
      className="group/badge inline-flex items-center gap-2 pl-2.5 pr-3 py-1.5 rounded-lg bg-[var(--surface-2)] border border-[var(--border)] text-[13px] text-[var(--fg-secondary-3)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--badge)] hover:shadow-[0_0_16px_var(--badge)] cursor-default"
      style={{ '--badge': color } as CSSProperties}
    >
      <Icon size={15} style={{ color }} className="shrink-0 transition-transform duration-300 group-hover/badge:scale-110" />
      {label}
    </span>
  )
}

export default function StackSection() {
  return (
    <section id="stack" className="py-20 md:py-28 relative bg-[var(--bg-3)] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 80% 10%, rgba(34,211,238,0.05) 0%, transparent 50%)' }} />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">
        <div className="mb-12 md:mb-16">
          <span className="text-xs md:text-sm font-mono text-[#7C5CFC] tracking-[0.3em] uppercase">Stack</span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-[-0.03em] leading-[0.95] mt-3 text-[var(--fg-soft)]">
            I build with
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-5 gap-x-8 gap-y-12 items-start">
          {stackCategories.map(cat => (
            <div key={cat.category}>
              <h3 className="text-[11px] font-mono tracking-widest uppercase mb-4 text-[var(--fg-muted-2)]">{cat.category}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map(item => {
                  const v = techVisuals[item] ?? fallbackVisual
                  return <TechBadge key={item} label={item} color={v.color} icon={v.icon} />
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 md:mt-20 pt-8 border-t border-[var(--border-soft)]">
          <p className="text-lg md:text-2xl font-medium tracking-tight">
            <span className="text-[var(--fg-secondary-2)]">And whatever else</span>{' '}
            <span className="bg-gradient-to-r from-[#7C5CFC] to-[#22D3EE] bg-clip-text text-transparent">the problem requires.</span>
          </p>
        </div>

        <div className="mt-12 rounded-2xl p-px bg-gradient-to-r from-[#7C5CFC]/35 via-[#22D3EE]/30 to-[#7C5CFC]/35">
          <div className="relative rounded-[15px] bg-[var(--bg-3)] overflow-hidden px-6 md:px-10 py-8 md:py-10">
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(124,92,252,0.08) 0%, transparent 60%)' }}
            />
            <div className="relative z-10">
              <h3 className="text-[11px] font-mono tracking-[0.3em] uppercase bg-gradient-to-r from-[#7C5CFC] to-[#22D3EE] bg-clip-text text-transparent">
                AI-Assisted Development
              </h3>
              <div className="flex flex-wrap gap-2.5 mt-5">
                {aiDevelopmentTools.map(tool => {
                  const v = techVisuals[tool] ?? fallbackVisual
                  return <TechBadge key={tool} label={tool} color={v.color} icon={v.icon} />
                })}
              </div>
              <p className="text-sm text-[var(--fg-muted-2)] mt-6 max-w-[640px] leading-relaxed">
                AI-assisted development is part of my engineering workflow — used for implementation, debugging, refactoring, research, and faster iteration.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
