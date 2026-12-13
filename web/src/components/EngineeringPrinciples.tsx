import ScrollReveal from './ScrollReveal'

const principles = [
  'Requirements before technology.',
  'Design systems before writing code.',
  'Ship fast. Iterate continuously.',
  'Measure outcomes, not outputs.',
]

export default function EngineeringPrinciples() {
  return (
    <section id="principles" className="py-16 md:py-20 bg-[var(--bg)] border-t border-[var(--border-soft)]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <p className="text-[13px] font-medium text-[#34D399]">Engineering Approach</p>
          <h2 className="text-2xl md:text-4xl font-semibold tracking-[-0.02em] leading-tight mt-2 text-[var(--fg)]">
            How I Build
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {principles.map((p, i) => (
            <ScrollReveal key={p} delay={i * 0.04} y={10}>
              <div className="h-full border-t border-[var(--border-hi)] pt-5">
                <span className="text-[12px] font-mono text-[var(--fg-muted-3)] tabular-nums">0{i + 1}</span>
                <p className="text-[15px] leading-snug text-[var(--fg-secondary)] mt-3">{p}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
