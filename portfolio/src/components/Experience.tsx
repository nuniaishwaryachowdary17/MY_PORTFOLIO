import { useEffect, useRef } from 'react'
import { experience, experienceHeading } from '../content'
import { gsap } from '../lib/gsap'
import { useMotion } from '../lib/motion'
import { seeded } from '../lib/util'
import { Heading } from './ui'

/** Jagged at the top, straight at the bottom. */
const path = (() => {
  const r = seeded(5)
  let d = 'M12 0'
  for (let i = 1; i <= 150; i++) d += `L${(12 + (r() - 0.5) * 20 * Math.pow(1 - i / 150, 1.8)).toFixed(1)} ${((i / 150) * 1000).toFixed(1)}`
  return d
})()

export function Experience() {
  const list = useRef<HTMLOListElement>(null)
  const line = useRef<SVGSVGElement>(null)
  const motion = useMotion()

  useEffect(() => {
    if (!motion) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        line.current,
        { clipPath: 'inset(0% -10px 100% -10px)' },
        {
          clipPath: 'inset(0% -10px 0% -10px)',
          ease: 'none',
          scrollTrigger: { trigger: list.current, start: 'top 68%', end: 'bottom 62%', scrub: 0.4 },
        },
      )
    })
    return () => ctx.revert()
  }, [motion])

  return (
    <section id="experience" aria-labelledby="experience-title" className="wrap section-y">
      <Heading id="experience-title">{experienceHeading}</Heading>
      <div className="relative mt-[clamp(2.5rem,6vw,5.5rem)]">
        <svg
          ref={line}
          aria-hidden="true"
          viewBox="0 0 24 1000"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 top-0 h-full w-6 md:left-[calc(33.333%-0.75rem)]"
        >
          <path d={path} fill="none" stroke="#141414" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
        </svg>
        <ol ref={list}>
          {experience.map((e) => (
            <li key={e.role} className="grid gap-x-6 pb-14 pl-12 last:pb-2 md:grid-cols-12 md:pb-20 md:pl-0">
              <p className="font-bold md:col-span-4 md:pr-12 md:pt-2 md:text-right">{e.dates}</p>
              <div className="md:col-span-8 md:pl-10">
                <h3 className="mt-1 text-[clamp(1.3rem,2vw,1.8rem)] font-extrabold uppercase leading-[1.1] tracking-tighter md:mt-0">{e.role}</h3>
                <p className="mt-1.5 font-semibold">{e.place}</p>
                <p className="mt-3 max-w-[62ch]">{e.text}</p>
                {e.detail && <p className="mt-2 max-w-[62ch] text-slate">{e.detail}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
