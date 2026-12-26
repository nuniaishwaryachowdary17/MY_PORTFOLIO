import { useEffect, useRef } from 'react'
import { portrait } from '../content'
import { gsap } from '../lib/gsap'
import { useMotion } from '../lib/motion'
import { portraitSource } from '../lib/portrait'

/** The cut-out photo in front of a gray disc. Tilts a little toward the cursor. */
export function Portrait({ still = false }: { still?: boolean }) {
  const frame = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const motion = useMotion() && !still

  useEffect(() => {
    const g = canvas.current!.getContext('2d')!
    let live = true
    portraitSource().then((src) => {
      if (!live) return
      g.clearRect(0, 0, 800, 1000)
      g.drawImage(src, 0, 0)
    })
    return () => void (live = false)
  }, [])

  useEffect(() => {
    const box = frame.current
    if (!motion || !box || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const rx = gsap.quickTo(card.current, 'rotationX', { duration: 0.6, ease: 'power3' })
    const ry = gsap.quickTo(card.current, 'rotationY', { duration: 0.6, ease: 'power3' })
    const move = (e: PointerEvent) => {
      const r = box.getBoundingClientRect()
      ry(((e.clientX - r.left) / r.width - 0.5) * 12)
      rx((0.5 - (e.clientY - r.top) / r.height) * 10)
    }
    const leave = () => {
      rx(0)
      ry(0)
    }
    box.addEventListener('pointermove', move)
    box.addEventListener('pointerleave', leave)
    return () => {
      box.removeEventListener('pointermove', move)
      box.removeEventListener('pointerleave', leave)
    }
  }, [motion])

  return (
    <div ref={frame} className="relative aspect-[4/5]" style={{ perspective: 900 }}>
      {!still && <div className="absolute -left-[12%] top-[24%] aspect-square w-[112%] rounded-full bg-mist [clip-path:inset(0_0_15%_0)]" />}
      <div ref={card} className="absolute inset-0">
        <canvas
          ref={canvas}
          width={800}
          height={1000}
          role={still ? undefined : 'img'}
          aria-hidden={still || undefined}
          aria-label={still ? undefined : portrait.photo ? portrait.alt : 'Ash, written in script'}
          className="size-full"
        />
      </div>
    </div>
  )
}
