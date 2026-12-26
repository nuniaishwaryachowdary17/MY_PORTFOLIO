import { useEffect, useRef, useState, type RefObject } from 'react'
import { gsap } from './gsap'

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/** Small seeded random generator, so drawings match between server and browser. */
export function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

/** Counts toward `value`. Jumps when motion is off. */
export function useCount(value: number, motion: boolean) {
  const [shown, setShown] = useState(value)
  const at = useRef(value)
  useEffect(() => {
    if (!motion) {
      at.current = value
      setShown(value)
      return
    }
    const o = { v: at.current }
    const t = gsap.to(o, {
      v: value,
      duration: 0.9,
      ease: 'power2.out',
      onUpdate: () => {
        at.current = o.v
        setShown(o.v)
      },
    })
    return () => void t.kill()
  }, [value, motion])
  return shown
}

export function useInView(ref: RefObject<Element | null>, margin = '0px') {
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { rootMargin: margin })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [ref, margin])
  return seen
}
