import { useEffect, type RefObject } from 'react'
import { gsap } from './gsap'
import { useMotion } from './motion'

/** Motion for one project: photos rise in, the laptop opens and the numbers count up. */
export function useProjectMotion(root: RefObject<HTMLElement | null>) {
  const motion = useMotion()
  useEffect(() => {
    const el = root.current
    if (!motion || !el) return
    const finals = new Map<HTMLElement, string>()
    const ctx = gsap.context(() => {
      const wall = el.querySelector('[data-wall]')
      gsap.from('[data-photo]', {
        y: 90,
        opacity: 0,
        scale: 0.94,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.09,
        scrollTrigger: { trigger: wall, start: 'top 82%', once: true },
      })
      // The columns slide past each other while you scroll.
      gsap.utils.toArray<HTMLElement>('[data-drift]').forEach((c) => {
        const d = Number(c.dataset.drift)
        gsap.fromTo(c, { y: d }, { y: -d, ease: 'none', scrollTrigger: { trigger: wall, start: 'top bottom', end: 'bottom top', scrub: 0.6 } })
      })
      const lid = { trigger: '[data-computer]', start: 'top 95%', end: 'top 40%', scrub: 0.5 }
      gsap.fromTo('.laptop', { rotationX: 68, transformPerspective: 1500, transformOrigin: '50% 100%' }, { rotationX: 0, ease: 'power1.out', scrollTrigger: lid })
      gsap.fromTo('.laptop img', { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { ...lid, end: 'top 10%' } })

      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((n) => {
        const text = n.textContent ?? ''
        const m = text.match(/^(\D*)(\d+(?:\.(\d+))?)(.*)$/)
        // A year isn't a quantity, so it stays put.
        if (!m || /^(19|20)\d\d$/.test(m[2])) return
        finals.set(n, text)
        const v = { n: 0 }
        gsap.to(v, {
          n: Number(m[2]),
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: { trigger: n, start: 'top 92%', once: true },
          onUpdate: () => void (n.textContent = m[1] + v.n.toFixed(m[3]?.length ?? 0) + m[4]),
          onComplete: () => void (n.textContent = text),
        })
      })
    }, el)
    return () => {
      ctx.revert()
      finals.forEach((t, n) => (n.textContent = t))
    }
  }, [motion, root])
}

/** Skill tiles pop in one by one, once. */
export function useTilePop(list: RefObject<HTMLElement | null>) {
  const motion = useMotion()
  useEffect(() => {
    if (!motion || !list.current) return
    const ctx = gsap.context(() => {
      gsap.from(gsap.utils.toArray<HTMLElement>('li'), {
        y: 26,
        scale: 0.8,
        opacity: 0,
        duration: 0.55,
        ease: 'back.out(1.7)',
        stagger: 0.035,
        scrollTrigger: { trigger: list.current, start: 'top 80%', once: true },
      })
    }, list)
    return () => ctx.revert()
  }, [motion, list])
}
