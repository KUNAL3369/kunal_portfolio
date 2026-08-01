import { stackCategories } from '../data/content'
import ScrollReveal from './ScrollReveal'

export default function StackShowcase() {
  const mainCategories = stackCategories.filter(c => c.category !== 'Tooling')
  const tooling = stackCategories.find(c => c.category === 'Tooling')

  return (
    <section id="stack" className="py-16 md:py-24">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="mb-10 md:mb-14">
          <span className="text-[11px] font-mono text-[#718096] tracking-widest uppercase">Stack</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#F4F7FB] tracking-tight mt-3">
            Engineering Stack
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {mainCategories.map((cat, i) => (
            <ScrollReveal key={cat.category} y={16} delay={i * 0.08}>
              <div>
                <h3 className="text-sm font-mono text-[#7C5CFC] tracking-widest mb-3">{cat.category}</h3>
                <div className="space-y-2">
                  {cat.items.map(item => (
                    <div key={item} className="text-[15px] md:text-base text-[#A8B3C3] leading-relaxed">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {tooling && (
          <div className="mt-12 pt-8 border-t border-[rgba(255,255,255,0.06)]">
            <p className="text-sm text-[#718096]">
              <span className="text-[#718096] font-mono text-[11px] tracking-widest uppercase">AI-assisted development: </span>
              {tooling.items.join(' · ')}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
