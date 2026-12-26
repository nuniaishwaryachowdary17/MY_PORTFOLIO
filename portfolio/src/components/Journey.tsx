import { useCallback, useEffect, useRef, useState } from 'react'
import { journey, places, type PlaceId } from '../content'
import { gsap } from '../lib/gsap'
import { hasGpu } from '../lib/gpu'
import { useMotion } from '../lib/motion'
import { clamp, useInView } from '../lib/util'
import { EXTENT, project, SPILL, toXYZ, type View } from '../lib/globe-math'
import type { Globe } from '../three/globe'
import { CursorHint, Heading } from './ui'

const ids = Object.keys(places) as PlaceId[]

export function Journey() {
  const [stop, setStop] = useState(0)
  const motion = useMotion()
  const section = useRef<HTMLElement>(null)
  const box = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const tags = useRef<Partial<Record<PlaceId, HTMLSpanElement | null>>>({})
  const globe = useRef<Globe | null>(null)
  const view = useRef<View>({ ...(motion ? journey.stops[0].start! : journey.stops[0].view) })
  const arcs = useRef<number[]>(journey.stops.map(() => 0))
  const active = useRef(0)
  const near = useInView(section, '400px')
  const seen = useInView(box, '-30% 0px')
  const played = useRef(false)

  const draw = useCallback(() => {
    if (!globe.current || !box.current) return
    globe.current.render(view.current, arcs.current)
    const size = box.current.clientWidth
    const s = journey.stops[active.current]
    // Zoomed in, the stage closes to a round lens the size of the globe.
    const lens = clamp((view.current.zoom - 1.12) / 0.5)
    canvas.current!.style.clipPath = lens ? `circle(${72 - lens * (72 - 50 / EXTENT / SPILL)}%)` : 'none'
    for (const id of ids) {
      const el = tags.current[id]
      if (!el) continue
      const p = places[id]
      const [x, y, z] = project(toXYZ(p.lat, p.lon, 1.02), view.current)
      const k = (size / 2 / EXTENT) * view.current.zoom
      const arrived = id === s.from || (id === s.to && arcs.current[active.current] > 0.96)
      const show = z > 0.12 && arrived && Math.abs(x * k) < size / 2 && Math.abs(y * k) < size / 2
      el.style.opacity = show ? '1' : '0'
      const half = el.offsetWidth / 2
      const cx = clamp(size / 2 + x * k, half, size - half)
      const below = id === 'atlanta' && s.to === 'chapelhill'
      el.style.transform = `translate(${cx - half}px, ${size / 2 - y * k + (below ? 14 : -44)}px)`
    }
  }, [])

  // Load the globe shortly before it is needed. Fall back to 2D canvas without WebGL.
  useEffect(() => {
    if (!near || globe.current) return
    let live = true
    const flat = () => import('../lib/globe-flat').then((m) => m.createFlatGlobe(canvas.current!))
    const load = motion && hasGpu() ? import('../three/globe').then((m) => m.createGlobe(canvas.current!)).catch(flat) : flat()
    load.then((g) => {
      if (!live) return g.dispose()
      globe.current = g
      if (!motion) arcs.current = journey.stops.map((_, i) => (i === active.current ? 1 : 0))
      canvas.current!.style.opacity = '1'
      draw()
      setLoaded(true)
    })
    return () => void (live = false)
  }, [near, motion, draw])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const on = () => {
      globe.current?.resize()
      draw()
    }
    window.addEventListener('resize', on)
    return () => {
      window.removeEventListener('resize', on)
      globe.current?.dispose()
      globe.current = null
    }
  }, [draw])

  const go = useCallback(
    (i: number) => {
      active.current = i
      setStop(i)
      const s = journey.stops[i]
      gsap.killTweensOf([view.current, arcs.current])
      arcs.current.forEach((_, k) => (arcs.current[k] = k < i && s.view.zoom < 1.5 ? 1 : 0))
      if (!motion) {
        Object.assign(view.current, s.view)
        arcs.current[i] = 1
        draw()
        return
      }
      if (s.start) {
        // Shortest way back to the first stop before the arc leaves.
        gsap.to(view.current, { ...s.start, duration: played.current ? 0.9 : 0.01, ease: 'power2.inOut', onUpdate: draw })
      }
      const delay = s.start ? (played.current ? 0.95 : 0.35) : 0
      gsap.to(view.current, { ...s.view, duration: i ? 1.5 : 3, delay, ease: 'power2.inOut', onUpdate: draw })
      gsap.to(arcs.current, { [i]: 1, duration: i ? 1.4 : 2.7, delay: delay + 0.2, ease: 'power1.inOut', onUpdate: draw })
      played.current = true
    },
    [motion, draw],
  )

  // Plays the first leg once, when the globe is properly on screen.
  useEffect(() => {
    if (seen && loaded && !played.current) go(0)
  }, [seen, loaded, go])

  // Drag to turn. Vertical swipes still scroll the page.
  const drag = useRef<{ x: number; y: number } | null>(null)
  const onDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, y: e.clientY }
    gsap.killTweensOf(view.current)
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current || !box.current) return
    const k = 130 / box.current.clientWidth / view.current.zoom
    view.current.lon -= (e.clientX - drag.current.x) * k
    view.current.lat = clamp(view.current.lat + (e.clientY - drag.current.y) * k, -70, 70)
    drag.current = { x: e.clientX, y: e.clientY }
    draw()
  }
  const onUp = () => (drag.current = null)

  return (
    <section ref={section} id="journey" aria-labelledby="journey-title" className="overflow-clip px-[clamp(0.6rem,1.4vw,1.5rem)] pb-[clamp(4rem,8vw,8rem)]">
      <div className="panel overflow-clip"><div className="wrap grid items-center gap-x-6 gap-y-8 py-[clamp(4rem,7vw,7rem)] lg:grid-cols-12 lg:grid-rows-[auto_auto] lg:content-center">
        <div className="lg:col-span-5 lg:self-end">
          <Heading id="journey-title">{journey.heading}</Heading>
          <p className="script mt-1 text-[clamp(1.9rem,3vw,2.8rem)]">{journey.script}</p>
          <CursorHint className="mt-4">{journey.hint}</CursorHint>
        </div>
        <div className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
          <div
            ref={box}
            className="relative mx-auto aspect-square w-full max-w-[720px] cursor-grab touch-pan-y select-none active:cursor-grabbing"
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
          >
            <canvas
              ref={canvas}
              role="img"
              aria-label="Dotted globe with arcs from India to Atlanta, then from Atlanta to Salvador, Brazil and to Chapel Hill"
              className="absolute max-w-none opacity-0 transition-opacity duration-700"
              style={{ width: `${SPILL * 100}%`, height: `${SPILL * 100}%`, left: `${(1 - SPILL) * 50}%`, top: `${(1 - SPILL) * 50}%` }}
            />
            {ids.map((id) => (
              <span
                key={id}
                ref={(el) => void (tags.current[id] = el)}
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 whitespace-nowrap rounded-full bg-navy px-3 py-1 text-sm font-semibold text-white opacity-0 transition-opacity"
              >
                {places[id].label}
              </span>
            ))}
          </div>
        </div>
        <div className="lg:col-span-5 lg:self-start">
          <ol className="border-t-2 border-navy">
            {journey.stops.map((s, i) => (
              <li key={s.title} className="border-b-2 border-navy">
                <button
                  type="button"
                  aria-pressed={stop === i}
                  onClick={() => go(i)}
                  className="w-full px-4 py-4 text-left transition-colors hover:bg-white/30 aria-pressed:bg-paper"
                >
                  <span className="block h-item">{s.title}</span>
                  <span className="mt-1.5 block max-w-[48ch] leading-normal">{s.text}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
      </div>
    </section>
  )
}
