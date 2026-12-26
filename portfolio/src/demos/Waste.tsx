import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap } from '../lib/gsap'
import { useMotion } from '../lib/motion'
import { seeded } from '../lib/util'
import { Item, items } from './items'

const r = seeded(33)
const pile = Array.from({ length: 18 }, (_, i) => ({
  bin: i % 6,
  x: 60 + ((i * 7) % 18) * 28.5,
  y: 52 + r() * 80,
  turn: (r() - 0.5) * 70,
  layer: Math.floor(i / 6),
}))
const home = (p: (typeof pile)[number]) => ({ x: 50 + p.bin * 100 + (p.layer - 1) * 13, y: 300 - p.layer * 16, turn: (p.layer - 1) * 9 })

export default function Waste() {
  const refs = useRef<(SVGGElement | null)[]>([])
  const motion = useMotion()
  const [sorted, setSorted] = useState(false)

  const place = (el: SVGGElement | null, x: number, y: number, t: number) =>
    el?.setAttribute('transform', `translate(${x} ${y}) rotate(${t})`)

  const sort = useCallback(() => {
    setSorted(false)
    gsap.killTweensOf(pile)
    pile.forEach((p, i) => {
      const h = home(p)
      if (!motion) {
        place(refs.current[i], h.x, h.y, h.turn)
        return
      }
      const s = { x: p.x, y: p.y, t: p.turn }
      place(refs.current[i], s.x, s.y, s.t)
      const draw = () => place(refs.current[i], s.x, s.y, s.t)
      const delay = 0.5 + i * 0.13
      gsap.to(s, { x: h.x, t: h.turn, duration: 0.75, delay, ease: 'power2.inOut', onUpdate: draw })
      gsap.to(s, { y: h.y, duration: 0.75, delay, ease: 'power2.in', onUpdate: draw })
    })
    if (!motion) return setSorted(true)
    gsap.delayedCall(0.5 + pile.length * 0.13 + 0.75, () => setSorted(true))
  }, [motion])

  useEffect(() => {
    const ctx = gsap.context(() => sort())
    return () => ctx.revert()
  }, [sort])

  return (
    <div className="bg-sky">
      <svg viewBox="0 0 600 370" className="block w-full" role="img" aria-label="Eighteen illustrated items drop into six matching bins">
        {items.map((_, i) => (
          <path key={i} d={`M${6 + i * 100} 262h88l-3 14h-82z`} fill="#141414" />
        ))}
        {pile.map((p, i) => (
          <g key={i} ref={(el) => void (refs.current[i] = el)} transform={`translate(${p.x} ${p.y}) rotate(${p.turn})`}>
            <Item bin={items[p.bin].bin} />
          </g>
        ))}
        {items.map((_, i) => (
          <path key={i} d={`M${9 + i * 100} 292h82l-7 78h-68z`} fill={i % 2 ? '#d3a096' : '#ffffff'} stroke="#141414" strokeWidth="2.5" />
        ))}
      </svg>
      <ul className="grid grid-cols-6 bg-navy py-2.5 text-center text-[clamp(0.82rem,2.6vw,1rem)] font-semibold text-white">
        {items.map((i) => (
          <li key={i.bin}>{i.bin}</li>
        ))}
      </ul>
      <div className="flex min-h-20 flex-wrap items-center justify-between gap-3 bg-paper px-5 py-4">
        <p role="status" className="font-semibold">
          {sorted ? 'All sorted.' : 'Sorting…'}
        </p>
        <button type="button" className="btn btn-line" onClick={sort}>
          Sort again
        </button>
      </div>
    </div>
  )
}
