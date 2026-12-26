import { useEffect, useRef, useState } from 'react'
import { useMotion } from '../lib/motion'

const MESSAGE = 'signal found'

/** Type "ash" anywhere, or tap the name in the footer five times. */
export function EasterEgg() {
  const [on, setOn] = useState(false)
  const canvas = useRef<HTMLCanvasElement>(null)
  const motion = useMotion()

  useEffect(() => {
    let typed = ''
    const key = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.key.length !== 1) return
      typed = (typed + e.key.toLowerCase()).slice(-3)
      if (typed === 'ash') setOn(true)
    }
    const show = () => setOn(true)
    window.addEventListener('keydown', key)
    window.addEventListener('ash', show)
    return () => {
      window.removeEventListener('keydown', key)
      window.removeEventListener('ash', show)
    }
  }, [])

  useEffect(() => {
    if (!on) return
    const end = setTimeout(() => setOn(false), 4600)
    const c = canvas.current
    let raf = 0
    if (motion && c) {
      const w = (c.width = window.innerWidth)
      const h = (c.height = window.innerHeight)
      const g = c.getContext('2d', { willReadFrequently: true })!
      g.font = `800 ${Math.min(w / 8, 150)}px Montserrat Variable, sans-serif`
      g.textAlign = 'center'
      g.fillText(MESSAGE, w / 2, h / 2)
      const data = g.getImageData(0, 0, w, h).data
      const ink: [number, number][] = []
      for (let y = 0; y < h; y += 4) for (let x = 0; x < w; x += 4) if (data[(y * w + x) * 4 + 3] > 120) ink.push([x, y])
      const colors = ['#141414', '#141414', '#5c5c5c', '#9a9a9a']
      const dots = ink.map(([x, y]) => ({
        x,
        y,
        a: Math.random() * w,
        b: Math.random() * h,
        s: Math.random() * 0.4,
        c: colors[Math.floor(Math.random() * 4)],
      }))
      const t0 = performance.now()
      const frame = (now: number) => {
        const t = (now - t0) / 1000
        g.clearRect(0, 0, w, h)
        for (const d of dots) {
          const into = Math.min(1, Math.max(0, (t - d.s) / 1.3))
          const out = Math.min(1, Math.max(0, (t - 3.1 - d.s) / 1.1))
          const k = 1 - Math.pow(1 - into, 3)
          g.globalAlpha = Math.min(1, into * 2) * (1 - out)
          g.fillStyle = d.c
          g.fillRect(d.a + (d.x - d.a) * k, d.b + (d.y - d.b) * k + out * out * 160, 3.4, 3.4)
        }
        raf = requestAnimationFrame(frame)
      }
      raf = requestAnimationFrame(frame)
    }
    return () => {
      clearTimeout(end)
      cancelAnimationFrame(raf)
    }
  }, [on, motion])

  return (
    <div role="status">
      {on && (
        <div className="pointer-events-none fixed inset-0 z-50 grid place-items-center bg-paper/90">
          {motion ? (
            <>
              <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full" />
              <span className="sr-only">Signal found. You found the hidden message.</span>
            </>
          ) : (
            <p className="font-display text-5xl font-bold">{MESSAGE}</p>
          )}
        </div>
      )}
    </div>
  )
}
