import { useState, type ReactNode } from 'react'

const C = {
  violet: '#7C5CFC',
  cyan: '#22D3EE',
  amber: '#FBBF24',
  green: '#34D399',
  fg: '#F4F7FB',
  secondary: '#A8B3C3',
  muted: '#6B7688',
}

type Box = { x: number; y: number; w: number; h: number }

function curved(x1: number, y1: number, x2: number, y2: number): string {
  const mx = (x1 + x2) / 2
  return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`
}

function edgeEndpoints(a: Box, b: Box): [number, number, number, number] {
  if (Math.abs(a.x - b.x) < 1) {
    const top = a.y < b.y ? a : b
    const bot = a.y < b.y ? b : a
    return [top.x, top.y + top.h / 2, bot.x, bot.y - bot.h / 2]
  }
  const left = a.x < b.x ? a : b
  const right = a.x < b.x ? b : a
  return [left.x + left.w / 2, left.y, right.x - right.w / 2, right.y]
}

function DarkNode({ x, y, w, h, color, label, sub, dimmed, active }: {
  x: number
  y: number
  w: number
  h: number
  color: string
  label: string
  sub?: string
  dimmed?: boolean
  active?: boolean
}) {
  return (
    <g opacity={dimmed ? 0.22 : 1} style={{ transition: 'opacity 0.25s' }}>
      <rect
        x={x - w / 2}
        y={y - h / 2}
        width={w}
        height={h}
        rx={10}
        fill="#151B2B"
        stroke={color}
        strokeOpacity={active ? 0.95 : 0.5}
        strokeWidth={active ? 1.8 : 1.2}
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
/* AgentForge — orchestration topology (dark)                          */
/* ------------------------------------------------------------------ */

export function AgentForgeArchitecture() {
  const [hover, setHover] = useState<string | null>(null)

  const sats = [
    { id: 'mcp', x: 100, y: 206, color: C.amber, label: 'MCP TOOLS', sub: 'TOOL USE · MCP' },
    { id: 'rag', x: 500, y: 206, color: C.cyan, label: 'RAG PIPELINE', sub: 'RETRIEVAL · VECTORS' },
    { id: 'hitl', x: 95, y: 330, color: C.green, label: 'HUMAN APPROVAL', sub: 'HUMAN-IN-THE-LOOP' },
    { id: 'eval', x: 505, y: 330, color: C.violet, label: 'EVALUATION', sub: 'CHECKS · METRICS' },
  ]
  const models = [
    { id: 'openai', x: 105, y: 560, color: C.green, label: 'OpenAI' },
    { id: 'claude', x: 235, y: 560, color: C.amber, label: 'Claude' },
    { id: 'gemini', x: 365, y: 560, color: C.cyan, label: 'Gemini' },
    { id: 'groq', x: 495, y: 560, color: C.violet, label: 'Groq' },
  ]

  const pos: Record<string, Box> = {
    user: { x: 300, y: 44, w: 110, h: 40 },
    fastapi: { x: 300, y: 124, w: 160, h: 48 },
    hub: { x: 300, y: 262, w: 240, h: 116 },
    router: { x: 300, y: 450, w: 190, h: 52 },
    db: { x: 300, y: 644, w: 150, h: 42 },
    mcp: { x: 100, y: 206, w: 150, h: 54 },
    rag: { x: 500, y: 206, w: 150, h: 54 },
    hitl: { x: 95, y: 330, w: 150, h: 54 },
    eval: { x: 505, y: 330, w: 150, h: 54 },
    openai: { x: 105, y: 560, w: 118, h: 46 },
    claude: { x: 235, y: 560, w: 118, h: 46 },
    gemini: { x: 365, y: 560, w: 118, h: 46 },
    groq: { x: 495, y: 560, w: 118, h: 46 },
  }

  const edges: { from: string; to: string; color: string; dashed?: boolean }[] = [
    { from: 'user', to: 'fastapi', color: C.muted, dashed: true },
    { from: 'fastapi', to: 'hub', color: C.muted, dashed: true },
    { from: 'hub', to: 'mcp', color: C.amber },
    { from: 'hub', to: 'rag', color: C.cyan },
    { from: 'hub', to: 'hitl', color: C.green },
    { from: 'hub', to: 'eval', color: C.violet },
    { from: 'hub', to: 'router', color: C.violet, dashed: true },
    ...models.map(m => ({ from: 'router', to: m.id, color: m.color })),
    ...models.map(m => ({ from: m.id, to: 'db', color: C.muted })),
  ]

  const flows: Record<string, string[]> = {}
  for (const s of sats) {
    flows[s.id] = [s.id, 'hub', 'router', ...models.map(m => m.id), 'db']
  }
  const flow = hover ? flows[hover] : null
  const dimmed = (id: string) => (hover ? !flow?.includes(id) : false)

  return (
    <ScrollSvg width={600} height={680} label="AgentForge orchestration architecture">
      <defs>
        <radialGradient id="af-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={C.violet} stopOpacity="0.22" />
          <stop offset="100%" stopColor={C.violet} stopOpacity="0" />
        </radialGradient>
      </defs>

      {edges.map(e => {
        const [x1, y1, x2, y2] = edgeEndpoints(pos[e.from], pos[e.to])
        const inFlow = hover && flow ? flow.includes(e.from) && flow.includes(e.to) : false
        return (
          <path
            key={`${e.from}-${e.to}`}
            d={curved(x1, y1, x2, y2)}
            fill="none"
            stroke={e.color}
            strokeOpacity={hover ? (inFlow ? 0.9 : 0.06) : 0.32}
            strokeWidth={hover && inFlow ? 2.2 : 1.4}
            strokeDasharray={e.dashed ? '5 6' : undefined}
            className={e.dashed ? 'animate-[flow-dash_1.5s_linear_infinite]' : undefined}
            style={{ transition: 'stroke-opacity 0.25s, stroke-width 0.25s' }}
          />
        )
      })}

      {/* orchestration hub */}
      <g>
        <circle cx={300} cy={262} r={150} fill="url(#af-glow)" />
        <rect
          x={180}
          y={204}
          width={240}
          height={116}
          rx={16}
          fill="#181C29"
          stroke={C.violet}
          strokeOpacity={hover ? 0.95 : 0.6}
          strokeWidth={hover ? 2 : 1.4}
          style={{ transition: 'stroke-opacity 0.25s' }}
        />
        <rect x={180} y={204} width={4} height={116} rx={2} fill={C.violet} />
        <text x={300} y={252} textAnchor="middle" fill="#F4F7FB" fontSize={16} fontWeight={800} letterSpacing={1} fontFamily="Inter, sans-serif">
          LANGGRAPH
        </text>
        <text x={300} y={273} textAnchor="middle" fill={C.violet} fontSize={10.5} letterSpacing={2} fontFamily="'JetBrains Mono', monospace">
          ORCHESTRATION LAYER
        </text>
        <text x={300} y={293} textAnchor="middle" fill="#6B7688" fontSize={9.5} fontFamily="'JetBrains Mono', monospace">
          STATE · TOOLS · APPROVAL GATES
        </text>
      </g>

      <DarkNode x={300} y={44} w={110} h={40} color={C.green} label="USER" dimmed={dimmed('user')} />
      <DarkNode x={300} y={124} w={160} h={48} color={C.cyan} label="FASTAPI" sub="REST · SESSIONS" dimmed={dimmed('fastapi')} />

      {sats.map(s => (
        <g
          key={s.id}
          onMouseEnter={() => setHover(s.id)}
          onMouseLeave={() => setHover(null)}
          style={{ cursor: 'pointer' }}
        >
          <DarkNode x={s.x} y={s.y} w={150} h={54} color={s.color} label={s.label} sub={s.sub} dimmed={dimmed(s.id)} active={hover === s.id} />
        </g>
      ))}

      <DarkNode x={300} y={450} w={190} h={52} color={C.violet} label="MODEL ROUTER" sub="FALLBACK · RETRY" />

      {models.map(m => (
        <DarkNode key={m.id} x={m.x} y={m.y} w={118} h={46} color={m.color} label={m.label} dimmed={dimmed(m.id)} />
      ))}

      <DarkNode x={300} y={644} w={150} h={42} color={C.muted} label="POSTGRESQL" sub="PERSISTENT STATE" dimmed={dimmed('db')} />
    </ScrollSvg>
  )
}

/* ------------------------------------------------------------------ */
/* AIGateway — request routing infrastructure (deep violet)            */
/* ------------------------------------------------------------------ */

export function GatewayArchitecture() {
  const providers = [
    { id: 'openai', y: 40, color: C.green, label: 'OpenAI' },
    { id: 'claude', y: 140, color: C.amber, label: 'Claude' },
    { id: 'gemini', y: 340, color: C.cyan, label: 'Gemini' },
    { id: 'groq', y: 440, color: C.violet, label: 'Groq' },
  ]
  const chips = ['AUTH', 'ROUTING', 'RETRY', 'CIRCUIT BREAKER', 'RATE LIMITS', 'OBSERVABILITY']

  const baseEdges = [
    'M 140 150 L 185 150',
    'M 140 260 L 185 260',
    'M 400 240 L 425 240',
    'M 495 210 L 495 64',
    'M 495 210 L 495 164',
    'M 495 270 L 495 316',
    'M 495 270 L 495 416',
  ]
  const pulses = [
    {
      d: 'M 140 260 L 185 260 L 185 240 L 400 240 L 425 240 L 495 240 L 495 40',
      color: C.cyan,
      duration: '1.8s',
      shadow: 'rgba(34,211,238,0.8)',
    },
    {
      d: 'M 140 150 L 185 150 L 185 280 L 400 280 L 425 280 L 495 280 L 495 440',
      color: C.violet,
      duration: '2.4s',
      shadow: 'rgba(124,92,252,0.8)',
    },
  ]

  return (
    <ScrollSvg width={620} height={480} label="AI Gateway request flow">
      <defs>
        <radialGradient id="gw-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={C.violet} stopOpacity="0.25" />
          <stop offset="100%" stopColor={C.violet} stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx={292.5} cy={250} r={175} fill="url(#gw-glow)" />

      {baseEdges.map((d, i) => (
        <path key={i} d={d} fill="none" stroke="#FFFFFF" strokeOpacity={0.14} strokeWidth={1.3} />
      ))}

      {/* gateway core */}
      <g>
        <rect x={185} y={80} width={215} height={340} rx={14} fill="#1B1633" fillOpacity="0.55" stroke={C.violet} strokeOpacity="0.6" strokeWidth="1.5" />
        <text x={292.5} y={108} textAnchor="middle" fill="#F4F7FB" fontSize={17} fontWeight={800} letterSpacing={1} fontFamily="Inter, sans-serif">
          AI GATEWAY
        </text>
        <text x={292.5} y={127} textAnchor="middle" fill="#B8AFF5" fontSize={10} letterSpacing={2} fontFamily="'JetBrains Mono', monospace">
          CONTROL PLANE
        </text>
        <line x1={200} y1={142} x2={385} y2={142} stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        {chips.map((c, i) => {
          const cx = 235 + (i % 2) * 115
          const cy = 165 + Math.floor(i / 2) * 75
          return (
            <g key={c}>
              <rect x={cx - 50} y={cy - 21} width={100} height={42} rx={8} fill="#1B1633" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              <circle cx={cx - 36} cy={cy} r="3" fill={C.violet} opacity="0.85" />
              <text x={cx - 26} y={cy + 3.5} fill="#C7BFEF" fontSize={8} fontFamily="'JetBrains Mono', monospace">
                {c}
              </text>
            </g>
          )
        })}
      </g>

      {/* client boxes */}
      <g>
        <rect x={4} y={122} width={136} height={56} rx={10} fill="#1B1633" stroke={C.violet} strokeOpacity="0.55" strokeWidth="1.3" />
        <circle cx={20} cy={150} r="4" fill={C.green} opacity="0.9" />
        <text x={34} y={147} fill="#F4F7FB" fontSize={13} fontWeight={600} fontFamily="Inter, sans-serif">APPLICATIONS</text>
        <text x={34} y={162} fill="#B8AFF5" fontSize={9} letterSpacing={0.8} fontFamily="'JetBrains Mono', monospace">WEB · MOBILE · AGENTS</text>
      </g>
      <g>
        <rect x={4} y={232} width={136} height={56} rx={10} fill="#1B1633" stroke={C.violet} strokeOpacity="0.55" strokeWidth="1.3" />
        <circle cx={20} cy={260} r="4" fill={C.green} opacity="0.9" />
        <text x={34} y={257} fill="#F4F7FB" fontSize={13} fontWeight={600} fontFamily="Inter, sans-serif">SDK / CLI</text>
        <text x={34} y={272} fill="#B8AFF5" fontSize={9} letterSpacing={0.8} fontFamily="'JetBrains Mono', monospace">TYPED CLIENT</text>
      </g>

      {/* provider router */}
      <g>
        <rect x={425} y={210} width={140} height={60} rx={12} fill="#1B1633" stroke="#B8AFF5" strokeOpacity="0.6" strokeWidth="1.3" />
        <text x={495} y={236} textAnchor="middle" fill="#F4F7FB" fontSize={13} fontWeight={700} fontFamily="Inter, sans-serif">PROVIDER ROUTER</text>
        <text x={495} y={252} textAnchor="middle" fill="#B8AFF5" fontSize={9} letterSpacing={1} fontFamily="'JetBrains Mono', monospace">FAILOVER · ROUTE</text>
      </g>

      {/* providers */}
      {providers.map(p => (
        <g key={p.id}>
          <rect x={425} y={p.y - 24} width={140} height={48} rx={10} fill="#1B1633" stroke={p.color} strokeOpacity="0.55" strokeWidth="1.3" />
          <circle cx={440} cy={p.y} r="4" fill={p.color} opacity="0.9" />
          <text x={452} y={p.y + 4} fill="#F4F7FB" fontSize={13} fontWeight={600} fontFamily="Inter, sans-serif">{p.label}</text>
        </g>
      ))}

      {/* request pulses — drawn last so they pass "through" the gateway */}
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
            filter: `drop-shadow(0 0 5px ${p.shadow})`,
          }}
        />
      ))}
    </ScrollSvg>
  )
}

/* ------------------------------------------------------------------ */
/* JobHunt — product pipeline (warm off-white)                         */
/* ------------------------------------------------------------------ */

export function JobHuntVisual() {
  const pipeline = [
    { n: '01', label: 'Search Configuration', sub: 'roles · location · filters', color: '#7C5CFC' },
    { n: '02', label: 'Browser Agent', sub: 'autonomous job scraping', color: '#22D3EE' },
    { n: '03', label: 'Naukri · LinkedIn', sub: 'job platforms', color: '#FBBF24' },
    { n: '04', label: 'Structured Extraction', sub: 'LLM parsing', color: '#34D399' },
    { n: '05', label: 'ATS Compatibility', sub: 'resume scoring', color: '#7C5CFC' },
    { n: '06', label: 'Resume + Cover Letter', sub: 'tailored generation', color: '#22D3EE' },
    { n: '07', label: 'Analytics Dashboard', sub: 'track everything', color: '#FBBF24' },
  ]

  return (
    <div className="w-full grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8 items-center">
      <div className="flex flex-col w-full max-w-[420px] mx-auto">
        {pipeline.map((s, i) => (
          <div key={s.n}>
            <div className="flex items-center gap-3 rounded-lg bg-white border border-[rgba(0,0,0,0.08)] px-3.5 py-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
              <span className="text-[10px] font-mono text-[#9CA3AF] shrink-0">{s.n}</span>
              <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: s.color }} />
              <span className="text-[13px] font-semibold text-[#1A1D24] leading-tight truncate">{s.label}</span>
              <span className="ml-auto hidden sm:block text-[10px] font-mono text-[#9CA3AF] shrink-0">{s.sub}</span>
            </div>
            {i < pipeline.length - 1 && <div className="flex justify-center py-0.5 text-[#7C5CFC] text-xs">↓</div>}
          </div>
        ))}
      </div>

      <div className="rounded-xl overflow-hidden border border-[rgba(0,0,0,0.08)] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.1)] w-full max-w-[460px] mx-auto">
        <div className="flex items-center gap-1.5 px-4 py-3 bg-[#F7F5F0] border-b border-[rgba(0,0,0,0.06)]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
          <span className="ml-3 text-[11px] font-mono text-[#9CA3AF] flex-1 truncate">jobhunt-ai.vercel.app</span>
        </div>

        <div className="p-4 bg-white">
          <div className="flex items-center gap-2 mb-4">
            <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-lg border border-[rgba(0,0,0,0.1)]">
              <span className="text-[#9CA3AF] text-sm">🔍</span>
              <span className="text-sm text-[#1A1D24]">Senior AI Engineer · remote</span>
            </div>
            <div className="px-3 py-2 rounded-lg bg-[#7C5CFC] text-white text-sm font-medium">Search</div>
          </div>

          <div className="space-y-2.5">
            {[
              { role: 'AI Engineer', co: 'Acme Labs', score: 92, scoreColor: '#34D399' },
              { role: 'ML Engineer', co: 'Northwind', score: 87, scoreColor: '#34D399' },
              { role: 'Full-Stack AI', co: 'Atlas Inc', score: 78, scoreColor: '#FBBF24' },
            ].map(job => (
              <div key={job.role} className="flex items-center justify-between px-3 py-2.5 rounded-lg border border-[rgba(0,0,0,0.06)]">
                <div>
                  <div className="text-sm font-medium text-[#1A1D24]">{job.role}</div>
                  <div className="text-xs text-[#9CA3AF]">{job.co}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-[#5A5F6B]">ATS</span>
                  <span className="text-sm font-mono font-semibold" style={{ color: job.scoreColor }}>{job.score}%</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 px-3 py-2.5 rounded-lg bg-[#F0F4FF] border border-[#7C5CFC]/15">
            <div className="text-[11px] font-mono text-[#7C5CFC] tracking-wide mb-1">TAILORED APPLICATION READY</div>
            <div className="text-xs text-[#5A5F6B]">Resume + cover letter generated for Acme Labs</div>
          </div>
        </div>
      </div>
    </div>
  )
}
