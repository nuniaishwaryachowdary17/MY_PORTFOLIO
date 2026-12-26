import { useEffect, useRef, useState } from 'react'
import { useMotion } from '../lib/motion'

const LEVELS = [
  { name: '240p', need: 0, w: 28 },
  { name: '360p', need: 1.2, w: 52 },
  { name: '480p', need: 2.4, w: 96 },
  { name: '720p', need: 4, w: 190 },
  { name: '1080p', need: 6.5, w: 640 },
]
const N = 48
const MAX = 10

function scene(g: CanvasRenderingContext2D, t: number) {
  const W = 640
  const H = 300
  g.fillStyle = '#eceeea'
  g.fillRect(0, 0, W, H)
  g.fillStyle = '#c07a70'
  g.beginPath()
  g.arc(150 + ((t * 14) % 420), 110 - Math.sin(((t * 14) % 420) / 134) * 40, 46, 0, 7)
  g.fill()
  const hill = (c: string, base: number, amp: number, k: number, v: number) => {
    g.fillStyle = c
    g.beginPath()
    g.moveTo(0, H)
    for (let x = 0; x <= W; x += 8) g.lineTo(x, base + Math.sin((x + t * v) / k) * amp + Math.sin((x + t * v) / (k * 0.37)) * amp * 0.3)
    g.lineTo(W, H)
    g.fill()
  }
  hill('#c9cdbb', 185, 26, 92, 6)
  hill('#8f9a72', 215, 24, 70, 14)
  hill('#3f4c38', 250, 18, 54, 26)
  g.fillStyle = '#141414'
  for (let i = 0; i < 9; i++) {
    const x = ((i * 83 - t * 40) % 747 + 747) % 747 - 50
    g.beginPath()
    g.moveTo(x, 292)
    g.lineTo(x + 17, 226 + (i % 3) * 12)
    g.lineTo(x + 34, 292)
    g.fill()
  }
}

export default function Streaming() {
  const [bandwidth, setBandwidth] = useState(7)
  const [level, setLevel] = useState(4)
  const canvas = useRef<HTMLCanvasElement>(null)
  const motion = useMotion()
  const live = useRef({ bandwidth: 7, level: 4 })
  const [history, setHistory] = useState(() => Array.from({ length: N }, () => ({ b: 7, q: 4 })))
  live.current.bandwidth = bandwidth

  // Moves one step at a time and needs some headroom before stepping up, so quality stays steady.
  useEffect(() => {
    const step = () => {
      const s = live.current
      const up = LEVELS[s.level + 1]
      if (s.bandwidth < LEVELS[s.level].need) s.level--
      else if (up && s.bandwidth > up.need * 1.12) s.level++
      setLevel(s.level)
      setHistory((h) => [...h.slice(1), { b: s.bandwidth, q: s.level }])
    }
    if (!motion) {
      for (let i = 0; i < 5; i++) step()
      return
    }
    const id = setInterval(step, 260)
    return () => clearInterval(id)
  }, [motion, motion ? 0 : bandwidth])

  useEffect(() => {
    const c = canvas.current!
    const g = c.getContext('2d')!
    const full = document.createElement('canvas')
    full.width = 640
    full.height = 300
    const f = full.getContext('2d')!
    const small = document.createElement('canvas')
    const s = small.getContext('2d')!
    let raf = 0
    const draw = (now: number) => {
      const w = LEVELS[live.current.level].w
      scene(f, motion ? now / 1000 : 8)
      if (w === 640) g.drawImage(full, 0, 0)
      else {
        small.width = w
        small.height = Math.round((w * 300) / 640)
        s.drawImage(full, 0, 0, small.width, small.height)
        g.imageSmoothingEnabled = false
        g.drawImage(small, 0, 0, 640, 300)
      }
      if (motion) raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [motion, motion ? 0 : level])

  const x = (i: number) => (i / (N - 1)) * 600
  const yb = (b: number) => 92 - (b / MAX) * 84
  const yq = (q: number) => 92 - ((q + 0.5) / 5) * 84
  const net = history.map((h, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${yb(h.b).toFixed(1)}`).join('')
  const qual = history.map((h, i) => (i ? `H${x(i).toFixed(1)}V${yq(h.q).toFixed(1)}` : `M0 ${yq(h.q)}`)).join('')

  return (
    <div className="bg-mist">
      <div className="relative">
        <canvas ref={canvas} width={640} height={300} className="block w-full" role="img" aria-label={`Animated landscape playing at ${LEVELS[level].name}`} />
        <p className="absolute right-3 top-3 rounded-full bg-navy px-4 py-1 font-bold text-white tabular-nums">{LEVELS[level].name}</p>
      </div>
      <div className="p-5 md:p-7">
        <label htmlFor="bandwidth" className="flex justify-between gap-4 font-semibold">
          <span>Drag the bandwidth</span>
          <span className="tabular-nums">{bandwidth.toFixed(1)} Mbps</span>
        </label>
        <input
          id="bandwidth"
          type="range"
          className="slider"
          min={0.4}
          max={MAX}
          step={0.1}
          value={bandwidth}
          aria-valuetext={`${bandwidth.toFixed(1)} megabits per second`}
          onChange={(e) => setBandwidth(+e.target.value)}
        />
        <svg viewBox="0 0 600 100" preserveAspectRatio="none" className="mt-3 h-24 w-full bg-paper" aria-hidden="true">
          <path d={net} fill="none" stroke="#8a3f37" strokeWidth="2.5" strokeDasharray="7 5" vectorEffect="non-scaling-stroke" />
          <path d={qual} fill="none" stroke="#3f4c38" strokeWidth="4" vectorEffect="non-scaling-stroke" />
        </svg>
        <p className="mt-2 flex flex-wrap gap-x-6 font-semibold">
          <span className="text-pink-ink">Dashed: bandwidth</span>
          <span className="text-sky-ink">Solid: quality</span>
        </p>
      </div>
    </div>
  )
}
