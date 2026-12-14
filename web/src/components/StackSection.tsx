import type { CSSProperties } from 'react'
import { stackCategories, aiDevelopmentTools } from '../data/content'
import { techVisuals, fallbackVisual, type AnyIcon } from './TechIcons'

function TechBadge({ icon: Icon, label, color }: { icon: AnyIcon; label: string; color: string }) {
  return (
    <span
      className="group/badge inline-flex items-center gap-2 pl-2.5 pr-3 py-1.5 rounded-lg bg-[var(--surface-2)] border border-[var(--border)] text-[13px] text-[var(--fg-secondary-3)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--badge)] hover:shadow-[0_0_16px_var(--badge)] cursor-default"
      style={{ '--badge': color } as CSSProperties}
    >
      <Icon size={15} style={{ color }} className="shrink-0 transition-transform duration-200 group-hover/badge:scale-110" />
      {label}
    </span>
  )
}

export default function StackSection() {
  return (
    <section id="stack" className="py-20 md:py-24 bg-[color-mix(in_oklch,var(--bg-3)_65%,transparent)] border-t border-[var(--border-soft)]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="mb-10 md:mb-12">
          <p className="text-[13px] font-medium text-[#e8a35e]">Stack</p>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-[-0.025em] leading-[1.04] mt-2 text-[var(--fg-soft)]">
            Technical skills
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {stackCategories.map(cat => (
            <div
              key={cat.category}
              className={`rounded-xl p-6 bg-[var(--surface)]/70 border border-[var(--border)] transition-colors duration-200 hover:border-[var(--border-hi)] ${
                cat.accent ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-[13px] font-medium ${cat.accent ? 'text-[#e8a35e]' : 'text-[var(--fg-muted-3)]'}`}>
                  {cat.category}
                </h3>
                <span className="text-[12px] font-mono text-[var(--fg-muted)] tabular-nums">{cat.items.length}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.items.map(item => {
                  const v = techVisuals[item] ?? fallbackVisual
                  return <TechBadge key={item} label={item} color={v.color} icon={v.icon} />
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-xl border border-[var(--border-hi)] bg-[var(--surface)]/60 px-6 md:px-8 py-6">
          <h3 className="text-[13px] font-medium text-[#e8a35e]">
            AI-assisted development tools
          </h3>
          <div className="flex flex-wrap gap-2 mt-4">
            {aiDevelopmentTools.map(tool => {
              const v = techVisuals[tool] ?? fallbackVisual
              return <TechBadge key={tool} label={tool} color={v.color} icon={v.icon} />
            })}
          </div>
          <p className="text-[14px] text-[var(--fg-muted-3)] mt-4 max-w-[640px] leading-relaxed">
            AI-assisted development tools used alongside core engineering workflows for implementation, debugging, refactoring, and faster iteration.
          </p>
        </div>
      </div>
    </section>
  )
}
