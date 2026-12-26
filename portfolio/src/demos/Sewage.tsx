import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useMotion } from '../lib/motion'
import { seeded } from '../lib/util'

const STAGES = [
  { name: 'Image', text: 'The image goes in as a grid of numbers.' },
  { name: 'Edges', text: 'Early layers pick out edges.' },
  { name: 'Shapes', text: 'Middle layers combine edges into shapes.' },
  { name: 'Patterns', text: 'Deep layers keep only the patterns that matter.' },
  { name: 'Label', text: 'The last layer turns those patterns into one label.' },
]

function useGrids() {
  return useMemo(() => {
    const r = seeded(17)
    const n = 16
    const pipe = (x: number, y: number) => Math.abs(x * 0.55 - y + 3.4) < 1.9 || (Math.abs(x - 11) < 1.6 && y > 8)
    const img = Array.from({ length: n * n }, (_, i) => {
      const x = i % n
      const y = Math.floor(i / n)
      return pipe(x, y) ? 0.72 + r() * 0.28 : 0.08 + r() * 0.3
    })
    const at = (x: number, y: number) => img[Math.min(n - 1, Math.max(0, y)) * n + Math.min(n - 1, Math.max(0, x))]
    const edges = img.map((_, i) => {
      const x = i % n
      const y = Math.floor(i / n)
      return Math.min(1, (Math.abs(at(x + 1, y) - at(x - 1, y)) + Math.abs(at(x, y + 1) - at(x, y - 1))) * 0.8)
    })
    const pool = (g: number[], size: number) => {
      const half = size / 2
      return Array.from({ length: half * half }, (_, i) => {
        const x = (i % half) * 2
        const y = Math.floor(i / half) * 2
        return Math.max(g[y * size + x], g[y * size + x + 1], g[(y + 1) * size + x], g[(y + 1) * size + x + 1])
      })
    }
    const mean = (g: number[], size: number) => {
      const p = pool(g, size)
      const top = Math.max(...p)
      return p.map((v) => Math.pow(v / top, 2.2))
    }
    const shapes = mean(edges, 16)
    const patterns = mean(shapes.map((v, i) => v * (0.5 + img[(i * 4) % 256] * 0.5)), 8)
    return [
      { size: 16, g: img, c: '#3f4c38' },
      { size: 16, g: edges, c: '#141414' },
      { size: 8, g: shapes, c: '#8a3f37' },
      { size: 4, g: patterns, c: '#8a3f37' },
    ]
  }, [])
}

export default function Sewage() {
  const grids = useGrids()
  const motion = useMotion()
  const [at, setAt] = useState(0)
  const timer = useRef(0)

  const run = useCallback(() => {
    clearInterval(timer.current)
    if (!motion) return setAt(4)
    setAt(0)
    timer.current = window.setInterval(() => {
      setAt((a) => {
        if (a >= 3) clearInterval(timer.current)
        return Math.min(4, a + 1)
      })
    }, 1150)
  }, [motion])
  useEffect(() => {
    run()
    return () => clearInterval(timer.current)
  }, [run])

  return (
    <div className="bg-mist">
      <div className="grid grid-cols-[1.25fr_1.25fr_0.9fr_0.7fr] items-center gap-2.5 p-5 sm:gap-5 md:p-8" aria-hidden="true">
        {grids.map(({ size, g, c }, i) => (
          <svg
            key={i}
            viewBox={`0 0 ${size} ${size}`}
            className="w-full bg-paper transition-all duration-700"
            style={{ opacity: at >= i ? 1 : 0.15, transform: at === i ? 'translateY(-6px)' : 'none', clipPath: at >= i ? 'inset(0 0 0 0)' : 'inset(0 0 100% 0)' }}
          >
            {g.map((v, k) => (
              <rect key={k} x={k % size} y={Math.floor(k / size)} width="1.02" height="1.02" fill={c} opacity={v.toFixed(2)} />
            ))}
          </svg>
        ))}
      </div>
      <div className="px-5 pb-6 md:px-8">
        <p
          className="inline-block bg-pink-ink px-5 py-3 font-display text-[clamp(1.5rem,3.4vw,2.4rem)] font-bold leading-tight text-white transition-all duration-700"
          style={{ opacity: at === 4 ? 1 : 0, transform: at === 4 ? 'none' : 'translateY(14px)' }}
          aria-hidden={at !== 4}
        >
          Label: vulnerable
        </p>
        <ol className="mt-6 grid grid-cols-5 gap-1.5">
          {STAGES.map((s, i) => (
            <li key={s.name}>
              <button
                type="button"
                aria-pressed={at === i}
                onClick={() => {
                  clearInterval(timer.current)
                  setAt(i)
                }}
                className={`min-h-11 w-full border-t-4 pt-1.5 text-left text-[clamp(0.82rem,2.6vw,1rem)] font-semibold ${at >= i ? 'border-navy' : 'border-navy/25'} ${at === i ? 'underline underline-offset-4' : ''}`}
              >
                {s.name}
              </button>
            </li>
          ))}
        </ol>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p role="status" className="min-h-[3.2em] max-w-[36ch] flex-1">
            {STAGES[at].text}
          </p>
          <button type="button" className="btn btn-line" onClick={run}>
            Run again
          </button>
        </div>
      </div>
    </div>
  )
}
