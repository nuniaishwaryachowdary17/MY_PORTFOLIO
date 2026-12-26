import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap } from '../lib/gsap'
import { useMotion } from '../lib/motion'

const TEXT = 'See you at the library at six.'
const STATIONS = [
  { name: 'Interface', tech: 'React', does: 'You type a message.' },
  { name: 'API', tech: 'Spring Boot and MySQL', does: 'The API receives it and passes it on.' },
  { name: 'Model', tech: 'BERT', does: 'BERT reads the sentence and classifies it.' },
]

export default function HateSpeech() {
  const box = useRef<HTMLDivElement>(null)
  const bubble = useRef<HTMLParagraphElement>(null)
  const stops = useRef<(HTMLLIElement | null)[]>([])
  const motion = useMotion()
  const [at, setAt] = useState(0)
  const [answered, setAnswered] = useState(false)

  const send = useCallback(() => {
    const el = bubble.current!
    gsap.killTweensOf(el)
    // Works for the wide layout (left to right) and the phone layout (top to bottom).
    const to = (i: number) => {
      const s = stops.current[i]!
      return { x: s.offsetLeft + 12, y: s.offsetTop + s.offsetHeight - el.offsetHeight - 14 }
    }
    if (!motion) {
      gsap.set(el, to(2))
      setAt(2)
      setAnswered(true)
      return
    }
    setAt(0)
    setAnswered(false)
    gsap
      .timeline()
      .set(el, to(0))
      .to(el, { ...to(1), duration: 0.8, ease: 'power3.inOut', delay: 0.8, onStart: () => setAt(1) })
      .to(el, { ...to(2), duration: 0.8, ease: 'power3.inOut', delay: 0.8, onStart: () => setAt(2) })
      .to(el, { ...to(0), duration: 1, ease: 'power3.inOut', delay: 1.1, onStart: () => setAnswered(true), onComplete: () => setAt(0) })
  }, [motion])

  useEffect(() => {
    const ctx = gsap.context(() => send())
    const again = () => gsap.getTweensOf(bubble.current).length || gsap.set(bubble.current, { x: stops.current[0]!.offsetLeft + 12 })
    window.addEventListener('resize', again)
    return () => {
      window.removeEventListener('resize', again)
      ctx.revert()
    }
  }, [send])

  return (
    <div className="bg-mist p-4 md:p-7">
      <div ref={box} className="relative">
        <ol className="grid gap-4 sm:grid-cols-3">
          {STATIONS.map((s, i) => (
            <li
              key={s.name}
              ref={(el) => void (stops.current[i] = el)}
              className={`h-[176px] border-2 border-navy p-4 transition-colors duration-500 sm:h-[290px] ${at === i ? 'bg-sky' : 'bg-paper'}`}
            >
              <h3 className="font-display text-2xl font-bold leading-none">{s.name}</h3>
              <p className="mt-1.5 leading-snug">{s.tech}</p>
            </li>
          ))}
        </ol>
        <p
          ref={bubble}
          className="absolute left-0 top-0 w-[min(200px,calc(33.3%_-_36px))] min-w-[150px] bg-navy px-3.5 py-2.5 text-[0.95rem] font-semibold leading-snug text-white"
        >
          {TEXT}
          {answered && <span className="mt-1.5 block text-pink">Not hate speech</span>}
        </p>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p role="status" className="min-h-[3.2em] max-w-[36ch] flex-1">
          {answered ? 'The answer comes back: not hate speech.' : STATIONS[at].does}
        </p>
        <button type="button" className="btn btn-line" onClick={send}>
          Send again
        </button>
      </div>
    </div>
  )
}
