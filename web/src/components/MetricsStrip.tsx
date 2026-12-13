const metrics = [
  { value: '3 Flagship', label: 'AI Systems' },
  { value: 'RAG & Eval', label: 'Reliability Focus' },
  { value: 'Full-Stack', label: 'Python · TypeScript' },
  { value: 'End-to-End', label: 'Delivery' },
]

export default function MetricsStrip() {
  return (
    <section id="metrics" className="relative bg-[var(--bg)]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="border border-[#7C5CFC]">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {metrics.map((m, i) => (
            <div
              key={m.label}
              className={`py-6 md:py-7 px-4 md:px-6 text-center ${
                i > 0 ? 'border-l border-[#7C5CFC]' : ''
              } ${i === 2 ? 'max-md:border-l-0 max-md:border-t max-md:border-[#7C5CFC]' : ''} ${
                i === 3 ? 'max-md:border-l max-md:border-t max-md:border-[#7C5CFC]' : ''
              }`}
            >
              <div className="text-sm md:text-base font-semibold text-[var(--fg)] tracking-tight">{m.value}</div>
              <div className="text-[11px] font-mono text-[var(--fg-muted)] tracking-widest uppercase mt-1">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
      </div>
    </section>
  )
}
