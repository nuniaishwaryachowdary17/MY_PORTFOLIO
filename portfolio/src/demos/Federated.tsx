import { useState } from 'react'
import { useMotion } from '../lib/motion'
import { useCount } from '../lib/util'

const nodes = Array.from({ length: 10 }, (_, i) => {
  const a = (i / 10) * Math.PI * 2 - Math.PI / 2
  return { x: +(50 + Math.cos(a) * 41).toFixed(2), y: +(50 + Math.sin(a) * 38).toFixed(2) }
})

export default function Federated() {
  const [bad, setBad] = useState<number[]>([])
  const [defense, setDefense] = useState(false)
  const motion = useMotion()
  const attacked = bad.length > 0
  const accuracy = !attacked ? 98.65 : defense ? 98.59 : 10.46
  const shown = useCount(accuracy, motion)

  const flip = (i: number) => {
    const next = bad.includes(i) ? bad.filter((b) => b !== i) : [...bad, i]
    setBad(next)
    if (!next.length) setDefense(false)
  }
  const message = !attacked
    ? 'All 10 clients are honest. Click one to make it malicious.'
    : defense
      ? `Defense on. ${bad.length === 1 ? 'The malicious client is' : `${bad.length} malicious clients are`} cut off.`
      : `${bad.length === 1 ? 'One client is' : `${bad.length} clients are`} sending bad updates.`

  return (
    <div className="on-navy bg-navy text-white">
      <div className="relative mx-auto aspect-[4/3] w-full max-w-[520px]">
        <svg viewBox="0 0 400 300" className="absolute inset-0 size-full" aria-hidden="true">
          {nodes.map((n, i) => {
            const x = n.x * 4
            const y = n.y * 3
            const evil = bad.includes(i)
            const cut = evil && defense
            return (
              <g key={i}>
                <path
                  d={cut ? `M${x} ${y}L${x + (200 - x) * 0.32} ${y + (150 - y) * 0.32}` : `M${x} ${y}L200 150`}
                  stroke={evil ? '#d3a096' : '#8f9a72'}
                  strokeWidth="2"
                  strokeDasharray={evil ? '3 6' : undefined}
                />
                {!cut && motion && (
                  <circle
                    className="packet"
                    cx={x}
                    cy={y}
                    r="4"
                    fill={evil ? '#c07a70' : '#eceeea'}
                    style={{ '--dx': `${200 - x}px`, '--dy': `${150 - y}px`, animationDelay: `${-i * 0.31}s` } as React.CSSProperties}
                  />
                )}
              </g>
            )
          })}
        </svg>
        <div
          className={`absolute left-1/2 top-1/2 grid aspect-square w-[21%] -translate-x-1/2 -translate-y-1/2 place-content-center rounded-full text-center text-navy transition-colors duration-500 ${attacked && !defense ? 'bg-pink' : 'bg-paper'}`}
        >
          <span className="text-[clamp(0.85rem,1.6vw,1rem)] font-semibold">Server</span>
        </div>
        {nodes.map((n, i) => {
          const evil = bad.includes(i)
          return (
            <button
              key={i}
              type="button"
              aria-pressed={evil}
              aria-label={`Client ${i + 1}, ${evil ? (defense ? 'malicious and isolated' : 'malicious') : 'honest'}`}
              onClick={() => flip(i)}
              className="group absolute grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center"
              style={{ left: `${n.x}%`, top: `${n.y}%` }}
            >
              <span
                className={`grid size-9 place-items-center font-bold text-navy transition-all duration-300 group-hover:scale-115 ${evil ? `rotate-45 bg-pink ${defense ? 'opacity-60' : ''}` : 'rounded-full bg-sky'}`}
              >
                <span className={evil ? '-rotate-45' : ''}>{i + 1}</span>
              </span>
            </button>
          )
        })}
      </div>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5 border-t border-white/30 p-5 md:p-7">
        <div>
          <p className="font-display text-[clamp(3rem,7vw,4.75rem)] font-bold leading-none tabular-nums">
            <span aria-hidden="true">{shown.toFixed(2)}%</span>
            <span className="sr-only">{accuracy}%</span>
          </p>
          <p className="mt-1">Global model accuracy</p>
        </div>
        <button
          type="button"
          disabled={!attacked}
          onClick={() => setDefense(!defense)}
          className="btn border-pink bg-pink text-navy hover:border-white hover:bg-white disabled:cursor-not-allowed disabled:border-white/50 disabled:bg-transparent disabled:text-white/80"
        >
          {defense ? 'Turn off defense' : 'Turn on defense'}
        </button>
        <p role="status" className="w-full">
          {message}
        </p>
      </div>
    </div>
  )
}
