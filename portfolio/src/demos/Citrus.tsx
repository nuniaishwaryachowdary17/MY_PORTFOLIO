import { useRef, useState } from 'react'
import { clamp } from '../lib/util'
import { Leaf, SPOTS } from './Leaf'

/** Heat grows near a spot, the way Grad-CAM lights up what a model used. */
const heatAt = (x: number, y: number) => {
  const near = Math.min(...SPOTS.map(([sx, sy, r]) => Math.hypot(sx - x, sy - y) - r))
  return { x, y, r: 48 + 62 * clamp(1 - near / 70), near }
}

export default function Citrus() {
  const svg = useRef<SVGSVGElement>(null)
  const [heat, setHeat] = useState(() => heatAt(330, 190))
  const point = (e: React.PointerEvent) => {
    const r = svg.current!.getBoundingClientRect()
    setHeat(heatAt(((e.clientX - r.left) / r.width) * 520, ((e.clientY - r.top) / r.height) * 330))
  }
  const key = (e: React.KeyboardEvent) => {
    const d = ({ ArrowLeft: [-18, 0], ArrowRight: [18, 0], ArrowUp: [0, -18], ArrowDown: [0, 18] } as Record<string, number[]>)[e.key]
    if (!d) return
    e.preventDefault()
    setHeat((h) => heatAt(clamp(h.x + d[0], 0, 520), clamp(h.y + d[1], 0, 330)))
  }
  const hot = heat.near < 22
  return (
    <div className="bg-blush">
      <svg
        ref={svg}
        viewBox="0 0 520 330"
        tabIndex={0}
        role="application"
        aria-label="Illustrated citrus leaf with spots. Use the arrow keys to move the heatmap."
        className="block w-full cursor-crosshair touch-pan-y p-4 md:p-8"
        onPointerMove={point}
        onPointerDown={point}
        onKeyDown={key}
      >
        <Leaf heat={heat} id="demo" />
      </svg>
      <p role="status" className="border-t-2 border-navy px-5 py-4 font-semibold">
        {hot ? 'Hot: the spot is what matters here.' : 'Cool: healthy leaf, little to go on.'}
      </p>
    </div>
  )
}
