import { useEffect, useRef } from 'react'
import { person } from '../content'
import { useMotion } from '../lib/motion'
import { clamp, lerp } from '../lib/util'

const WORD = 'Portfolio'

export function Hero() {
  const panel = useRef<HTMLDivElement>(null)
  const letters = useRef<(HTMLSpanElement | null)[]>([])
  const motion = useMotion()

  // Letters get lighter near the cursor and settle back to black weight when it leaves.
  useEffect(() => {
    const box = panel.current
    if (!motion || !box || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const now = WORD.split('').map(() => 900)
    let x = -9999
    let raf = 0
    const tick = () => {
      raf = 0
      let busy = false
      letters.current.forEach((el, i) => {
        if (!el) return
        const r = el.getBoundingClientRect()
        const near = clamp(1 - Math.abs(r.left + r.width / 2 - x) / 260)
        const want = 900 - near * near * 700
        now[i] = lerp(now[i], want, 0.14)
        if (Math.abs(now[i] - want) > 1) busy = true
        el.style.fontVariationSettings = `'wght' ${now[i].toFixed(0)}`
      })
      if (busy) raf = requestAnimationFrame(tick)
    }
    const wake = () => (raf ||= requestAnimationFrame(tick))
    const move = (e: PointerEvent) => {
      x = e.clientX
      wake()
    }
    const leave = () => {
      x = -9999
      wake()
    }
    box.addEventListener('pointermove', move)
    box.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      box.removeEventListener('pointermove', move)
      box.removeEventListener('pointerleave', leave)
      letters.current.forEach((el) => el?.style.removeProperty('font-variation-settings'))
    }
  }, [motion])

  return (
    <section id="top" aria-label="Introduction" className="px-[clamp(0.6rem,1.4vw,1.5rem)]">
      <div ref={panel} className="panel grid place-items-center overflow-clip px-4 py-[clamp(2.75rem,8svh,7rem)]">
        <h1 className="relative text-center">
          <span className="sr-only">
            {person.firstName} {person.lastName}, portfolio
          </span>
          <span aria-hidden="true" className="word block uppercase">
            {WORD.split('').map((l, i) => (
              <span key={i} className="rise" style={{ animationDelay: `${i * 55}ms` }} ref={(el) => void (letters.current[i] = el)}>
                {l}
              </span>
            ))}
          </span>
          <span aria-hidden="true" className="script write relative -mt-[0.3em] block pl-[16%] text-[min(10.6vw,10.4rem)] [-webkit-text-stroke:0.055em_#efefef] [paint-order:stroke_fill]">
            {person.firstName} {person.lastName}
          </span>
        </h1>
      </div>
      <div className="wrap pt-5 text-center">
        <p className="inline-block rounded-full border-2 border-navy px-4 py-1 text-[0.875rem] font-bold">{person.pill}</p>
      </div>
    </section>
  )
}
