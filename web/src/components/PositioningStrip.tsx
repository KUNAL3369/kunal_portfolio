export default function PositioningStrip() {
  const steps = [
    { label: 'Business Problem', accent: false },
    { label: 'System Design', accent: false },
    { label: 'AI / Agents', accent: true },
    { label: 'Full-Stack Build', accent: false },
    { label: 'Production', accent: false },
  ]

  return (
    <section className="py-14 md:py-20 border-y border-[rgba(255,255,255,0.06)] relative">
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-50" />
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">
        <div className="flex items-center justify-center flex-wrap gap-x-3 gap-y-2 text-sm md:text-base">
          {steps.map((s, i) => (
            <span key={s.label} className="flex items-center gap-2">
              <span className={s.accent ? 'text-[#7C5CFC] font-medium' : 'text-[#A8B3C3]'}>{s.label}</span>
              {i < steps.length - 1 && <span className="text-[#718096] text-xs">→</span>}
            </span>
          ))}
        </div>
        <p className="text-center text-xs md:text-sm text-[#718096] font-mono mt-3 tracking-wide">
          Requirements → Architecture → Build → Deploy → Iterate
        </p>
      </div>
    </section>
  )
}
