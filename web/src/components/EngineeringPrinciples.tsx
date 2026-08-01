import ScrollReveal from './ScrollReveal'

const principles = [
  'Requirements before technology.',
  'Design systems before writing code.',
  'Ship fast. Iterate continuously.',
  'Measure outcomes, not outputs.',
]

export default function EngineeringPrinciples() {
  return (
    <section id="principles" className="py-20 md:py-24 relative bg-[var(--bg)] overflow-hidden">
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-30" />

      <div className="max-w-[1280px] mx-auto px-5 lg:px-6 relative z-10">
        <ScrollReveal>
          <span className="text-[11px] font-mono text-[var(--fg-muted)] tracking-[0.3em] uppercase">Engineering Approach</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] leading-[0.98] mt-3 text-[var(--fg)]">
            How I Build
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 mt-10 md:mt-14">
          {principles.map((p, i) => (
            <ScrollReveal key={p} delay={i * 0.06} y={20}>
              <div className="h-full border-t border-[var(--border-hi)] pt-5">
                <span className="text-[10px] font-mono text-[#7C5CFC]">0{i + 1}</span>
                <p className="text-[15px] leading-snug text-[var(--fg-secondary)] mt-3">{p}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
