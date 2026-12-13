import type { ReactNode } from 'react'

const C = {
  violet: '#7C5CFC',
  cyan: '#22D3EE',
  amber: '#FBBF24',
  green: '#34D399',
  fg: '#F4F7FB',
  secondary: '#A8B3C3',
  muted: '#6B7688',
}

function DarkNode({ x, y, w, h, color, label, sub }: {
  x: number
  y: number
  w: number
  h: number
  color: string
  label: string
  sub?: string
}) {
  return (
    <g>
      <rect
        x={x - w / 2}
        y={y - h / 2}
        width={w}
        height={h}
        rx={10}
        fill="#151B2B"
        stroke={color}
        strokeOpacity={0.6}
        strokeWidth={1.3}
      />
      <rect x={x - w / 2 + 10} y={y - h / 2 + 10} width={3} height={h - 20} rx={1.5} fill={color} />
      <text
        x={x + 4}
        y={y + (sub ? -2 : 4)}
        textAnchor="middle"
        fill="#F4F7FB"
        fontSize={12.5}
        fontWeight={600}
        fontFamily="Inter, sans-serif"
      >
        {label}
      </text>
      {sub && (
        <text
          x={x + 4}
          y={y + 13}
          textAnchor="middle"
          fill="#6B7688"
          fontSize={9}
          letterSpacing={0.8}
          fontFamily="'JetBrains Mono', monospace"
        >
          {sub}
        </text>
      )}
    </g>
  )
}

function ScrollSvg({ width, height, children, label }: {
  width: number
  height: number
  children: ReactNode
  label: string
}) {
  return (
    <div className="overflow-x-auto overscroll-x-contain">
      <div className="min-w-[520px] md:min-w-0">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" role="img" aria-label={label}>
          {children}
        </svg>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* ChangeGuard AI — deterministic evaluation pipeline (dark)           */
/* ------------------------------------------------------------------ */

export function ChangeGuardArchitecture() {
  const sampleFields = [
    { field: 'invoice_number', baseline: 'INV-2048', candidate: 'INV-2048', status: 'MATCH', color: C.green },
    { field: 'vendor_tax_id', baseline: '27AABCU9603R1ZM', candidate: '27AABCU9603R1ZM', status: 'MATCH', color: C.green },
    { field: 'total_amount', baseline: '14250.00', candidate: '1425.00', status: 'REGRESSION', color: C.amber },
  ]

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-white/10 bg-[#121722] p-4 shadow-[0_12px_36px_rgba(0,0,0,0.3)]">
        <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-[#768396] mb-3">
          <span>Field-Level Comparison (Synthetic Invoice Fixture)</span>
          <span className="text-[#34D399]">25 FIXTURES</span>
        </div>
        <div className="space-y-2 font-mono text-[11px]">
          {sampleFields.map(row => (
            <div
              key={row.field}
              className="grid grid-cols-[1.2fr_1fr_1fr_auto] gap-2 items-center rounded-lg bg-[#0B0E14] px-3 py-2 border border-white/[0.06]"
            >
              <span className="text-[#F4F7FB] truncate">{row.field}</span>
              <span className="text-[#94A3B8] truncate">{row.baseline}</span>
              <span className="text-[#E2E8F0] truncate">{row.candidate}</span>
              <span
                className="text-[10px] px-2 py-0.5 rounded font-semibold"
                style={{ color: row.color, background: `${row.color}18` }}
              >
                {row.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      <ScrollSvg width={560} height={540} label="ChangeGuard AI deterministic evaluation architecture">
        <path d="M 155 86 L 235 158" fill="none" stroke={C.cyan} strokeOpacity={0.45} strokeWidth={1.5} />
        <path d="M 405 86 L 325 158" fill="none" stroke={C.amber} strokeOpacity={0.45} strokeWidth={1.5} />
        <path d="M 280 218 L 280 256" fill="none" stroke={C.green} strokeOpacity={0.55} strokeWidth={1.6} strokeDasharray="5 5" />
        <path d="M 280 312 L 280 350" fill="none" stroke={C.amber} strokeOpacity={0.55} strokeWidth={1.6} />
        <path d="M 280 406 L 280 444" fill="none" stroke={C.green} strokeOpacity={0.6} strokeWidth={1.6} />

        <DarkNode x={145} y={60} w={210} h={52} color={C.cyan} label="BASELINE RESULTS" sub="25 SYNTHETIC INVOICES" />
        <DarkNode x={415} y={60} w={210} h={52} color={C.amber} label="CANDIDATE RESULTS" sub="EXTRACTION RUN" />

        <DarkNode x={280} y={188} w={280} h={60} color={C.green} label="DETERMINISTIC EVALUATOR" sub="PYTHON · PYTEST" />
        <DarkNode x={280} y={284} w={280} h={56} color={C.cyan} label="FIELD-LEVEL COMPARISON" sub="BASELINE VS. CANDIDATE" />
        <DarkNode x={280} y={378} w={280} h={56} color={C.amber} label="REGRESSION FINDINGS" sub="FIELD DIFFS & CHECKS" />
        <DarkNode x={280} y={474} w={300} h={58} color={C.green} label="RELEASE DECISION EVIDENCE" sub="POSTGRESQL RUN PERSISTENCE" />
      </ScrollSvg>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* OpsBridge AI — retrieval + approval + simulated execution (violet)  */
/* ------------------------------------------------------------------ */

export function OpsBridgeArchitecture() {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-white/10 bg-[#121722] p-4">
        <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#7B8494] mb-3">
          <span>Approval &amp; Simulated Execution Record</span>
          <span className="text-[#FBBF24]">SIMULATED (APPEND-ONLY)</span>
        </div>
        <div className="space-y-1.5 font-mono text-[11px] rounded-lg bg-[#0B0E14] p-3 border border-white/[0.06]">
          <div className="flex items-center justify-between">
            <span className="text-[#7B8494]">retrieval_source</span>
            <span className="text-[#22D3EE]">pgvector · evidence-backed</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#7B8494]">human_approval</span>
            <span className="text-[#34D399]">APPROVED</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#7B8494]">execution_mode</span>
            <span className="text-[#FBBF24]">SIMULATED · IDEMPOTENT</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#7B8494]">audit_record</span>
            <span className="text-[#E2E8F0]">PostgreSQL · UNIQUE constraint</span>
          </div>
        </div>
      </div>

      <ScrollSvg width={560} height={600} label="OpsBridge AI workflow architecture">
        <path d="M 280 78 L 280 118" fill="none" stroke={C.muted} strokeOpacity={0.55} strokeWidth={1.5} strokeDasharray="5 5" />
        <path d="M 280 174 L 280 214" fill="none" stroke={C.cyan} strokeOpacity={0.55} strokeWidth={1.5} />
        <path d="M 280 272 L 280 312" fill="none" stroke={C.violet} strokeOpacity={0.55} strokeWidth={1.5} />
        <path d="M 280 368 L 280 408" fill="none" stroke={C.green} strokeOpacity={0.6} strokeWidth={1.6} />
        <path d="M 280 466 L 280 506" fill="none" stroke={C.amber} strokeOpacity={0.55} strokeWidth={1.5} />

        <DarkNode x={280} y={52} w={240} h={50} color={C.green} label="USER REQUEST" sub="REACT · TYPESCRIPT · FASTAPI" />
        <DarkNode x={280} y={146} w={280} h={56} color={C.cyan} label="RAG RETRIEVAL" sub="POSTGRESQL · PGVECTOR" />
        <DarkNode x={280} y={243} w={300} h={58} color={C.violet} label="LANGGRAPH ORCHESTRATION" sub="EVIDENCE-BACKED RECOMMENDATION" />
        <DarkNode x={280} y={340} w={280} h={56} color={C.green} label="HUMAN APPROVAL GATE" sub="HUMAN-IN-THE-LOOP REVIEW" />
        <DarkNode x={280} y={437} w={300} h={58} color={C.amber} label="SIMULATED EXECUTION" sub="IDEMPOTENCY · DB UNIQUENESS" />
        <DarkNode x={280} y={534} w={280} h={54} color={C.muted} label="APPEND-ONLY AUDIT TRAIL" sub="PERSISTENT WORKFLOW RECORDS" />
      </ScrollSvg>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* AI-Gateway — TypeScript gateway & Client SDK (dark)                 */
/* ------------------------------------------------------------------ */

export function GatewayArchitecture() {
  const providers = [
    { id: 'adapter-a', y: 90, color: C.green, label: 'Adapter A', sub: 'NORMALIZED' },
    { id: 'adapter-b', y: 240, color: C.cyan, label: 'Adapter B', sub: 'NORMALIZED' },
    { id: 'adapter-c', y: 390, color: C.violet, label: 'Adapter C', sub: 'STREAMING*' },
  ]
  const chips = [
    'SHARED INTERFACE',
    'REQUEST NORM.',
    'PROVIDER ADAPTERS',
    'CLIENT SDK',
    'TYPE-SAFE TS',
    'STREAMING*',
  ]

  const baseEdges = [
    'M 140 165 L 185 165',
    'M 140 275 L 185 275',
    'M 400 240 L 425 240',
    'M 495 210 L 495 114',
    'M 495 240 L 425 240',
    'M 495 270 L 495 366',
  ]
  const pulses = [
    {
      d: 'M 140 275 L 185 275 L 185 240 L 400 240 L 495 240 L 495 90',
      color: C.cyan,
      duration: '2.0s',
      shadow: 'rgba(34,211,238,0.8)',
    },
    {
      d: 'M 140 165 L 185 165 L 185 270 L 400 270 L 495 270 L 495 390',
      color: C.violet,
      duration: '2.6s',
      shadow: 'rgba(124,92,252,0.8)',
    },
  ]

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-white/10 bg-[#121722] p-4">
        <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#768396] mb-3">
          <span>TypeScript SDK &amp; Unified Interface</span>
          <span className="text-[#22D3EE]">NODE.JS · FASTIFY</span>
        </div>
        <pre className="font-mono text-[11px] leading-relaxed text-[#E2E8F0] rounded-lg bg-[#0B0E14] p-3 border border-white/[0.06] overflow-x-auto">
{`const res = await gateway.infer({
  provider: "adapter",
  messages: [{ role: "user", content: prompt }],
}); // -> normalized response (+ streaming where supported)`}
        </pre>
      </div>

      <ScrollSvg width={620} height={480} label="AI-Gateway TypeScript request flow">
      {baseEdges.map((d, i) => (
        <path key={i} d={d} fill="none" stroke="#FFFFFF" strokeOpacity={0.14} strokeWidth={1.3} />
      ))}

      {/* gateway core */}
      <g>
        <rect x={185} y={70} width={215} height={340} rx={14} fill="#151B2B" fillOpacity="0.8" stroke={C.violet} strokeOpacity="0.6" strokeWidth="1.5" />
        <text x={292.5} y={100} textAnchor="middle" fill="#F4F7FB" fontSize={17} fontWeight={800} letterSpacing={1} fontFamily="Inter, sans-serif">
          AI-GATEWAY
        </text>
        <text x={292.5} y={119} textAnchor="middle" fill="#A8B3C3" fontSize={10} letterSpacing={1.5} fontFamily="'JetBrains Mono', monospace">
          NODE.JS · FASTIFY · TS
        </text>
        <line x1={200} y1={134} x2={385} y2={134} stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        {chips.map((c, i) => {
          const cx = 238 + (i % 2) * 109
          const cy = 162 + Math.floor(i / 2) * 76
          return (
            <g key={c}>
              <rect x={cx - 49} y={cy - 21} width={98} height={42} rx={8} fill="#1B2236" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              <circle cx={cx - 38} cy={cy} r="2.8" fill={C.cyan} opacity="0.85" />
              <text x={cx - 30} y={cy + 3.5} fill="#D5DDF0" fontSize={7.5} fontFamily="'JetBrains Mono', monospace">
                {c}
              </text>
            </g>
          )
        })}
      </g>

      {/* client boxes */}
      <g>
        <rect x={4} y={137} width={136} height={56} rx={10} fill="#151B2B" stroke={C.violet} strokeOpacity="0.55" strokeWidth="1.3" />
        <circle cx={20} cy={165} r="4" fill={C.green} opacity="0.9" />
        <text x={32} y={162} fill="#F4F7FB" fontSize={12.5} fontWeight={600} fontFamily="Inter, sans-serif">CLIENT APP</text>
        <text x={32} y={177} fill="#A8B3C3" fontSize={8.5} letterSpacing={0.6} fontFamily="'JetBrains Mono', monospace">TYPESCRIPT APP</text>
      </g>
      <g>
        <rect x={4} y={247} width={136} height={56} rx={10} fill="#151B2B" stroke={C.cyan} strokeOpacity="0.55" strokeWidth="1.3" />
        <circle cx={20} cy={275} r="4" fill={C.cyan} opacity="0.9" />
        <text x={32} y={272} fill="#F4F7FB" fontSize={12.5} fontWeight={600} fontFamily="Inter, sans-serif">CLIENT SDK</text>
        <text x={32} y={287} fill="#A8B3C3" fontSize={8.5} letterSpacing={0.6} fontFamily="'JetBrains Mono', monospace">SHARED INTERFACE</text>
      </g>

      {/* provider adapters */}
      {providers.map(p => (
        <g key={p.id}>
          <rect x={425} y={p.y - 24} width={160} height={48} rx={10} fill="#151B2B" stroke={p.color} strokeOpacity="0.55" strokeWidth="1.3" />
          <circle cx={441} cy={p.y} r="4" fill={p.color} opacity="0.9" />
          <text x={453} y={p.y - 1} fill="#F4F7FB" fontSize={12.5} fontWeight={600} fontFamily="Inter, sans-serif">{p.label}</text>
          <text x={453} y={p.y + 13} fill="#6B7688" fontSize={8.5} letterSpacing={0.6} fontFamily="'JetBrains Mono', monospace">{p.sub}</text>
        </g>
      ))}

      {/* request pulses */}
      {pulses.map((p, i) => (
        <path
          key={i}
          d={p.d}
          fill="none"
          stroke={p.color}
          strokeOpacity={0.9}
          strokeWidth={2}
          strokeLinecap="round"
          strokeDasharray="6 122"
          style={{
            animation: `pulse-dash ${p.duration} linear infinite`,
          }}
        />
      ))}

      <text x={505} y={456} textAnchor="middle" fill="#6B7688" fontSize={8.5} fontFamily="'JetBrains Mono', monospace">
        *STREAMING WHERE SUPPORTED
      </text>
      </ScrollSvg>
    </div>
  )
}
