import { useEffect, useRef, useState } from 'react'
import { person } from '../content'
import { seeded } from '../lib/util'
import { ResumeButton } from './ui'

const left = [
  ['About', '#about'],
  ['Skills', '#skills'],
] as const
const right = [
  ['Projects', '#projects'],
  ['Contact', '#contact'],
] as const
const all = [
  ...left,
  ['Projects', '#projects'],
  ['Journey', '#journey'],
  ['Experience', '#experience'],
  ['Contact', '#contact'],
] as const

/** A line that starts as noise and settles into a clean signal. */
const signal = (() => {
  const r = seeded(11)
  const n = 260
  let d = 'M0 12'
  for (let i = 1; i <= n; i++) {
    const t = i / n
    d += `L${((i / n) * 1000).toFixed(1)} ${(12 + (r() - 0.5) * 13 * Math.pow(1 - t, 2.2)).toFixed(1)}`
  }
  return d
})()

export function Nav() {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState('')
  const line = useRef<SVGSVGElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    let raf = 0
    const paint = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0
      if (line.current) line.current.style.clipPath = `inset(-10px ${(1 - p) * 100}% -10px 0)`
    }
    const on = () => (raf ||= requestAnimationFrame(paint))
    paint()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setCurrent('#' + e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    document.querySelectorAll('main section[id]').forEach((s) => io.observe(s))
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
      io.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [open])

  const item = ([label, href]: readonly [string, string]) => (
    <li key={href}>
      <a
        href={href}
        aria-current={current === href ? 'true' : undefined}
        className="block py-3 text-[0.95rem] font-bold uppercase tracking-tight underline underline-offset-4 hover:decoration-[3px] aria-[current]:decoration-[3px]"
      >
        {label}
      </a>
    </li>
  )

  return (
    <header className="sticky top-0 z-40 bg-paper">
      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between gap-3 md:h-[72px]">
        <a href="#top" className="script whitespace-nowrap py-3 text-[1.7rem] md:hidden">
          {person.firstName} {person.lastName}
        </a>
        <ul className="hidden flex-1 justify-around md:flex">{left.map(item)}</ul>
        <div className="flex items-center gap-1.5">
          <button
            ref={toggle}
            type="button"
            className="grid size-11 place-items-center rounded-full hover:bg-mist"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? 'Close menu' : 'All sections'}
            onClick={() => setOpen(!open)}
          >
            <svg viewBox="0 0 40 10" className={`w-9 transition-transform duration-300 ${open ? 'rotate-90' : ''}`} aria-hidden="true">
              <circle cx="6" cy="5" r="4.500" />
              <circle cx="20" cy="5" r="4.500" />
              <circle cx="34" cy="5" r="4.500" />
            </svg>
          </button>
          <ResumeButton className="btn btn-solid whitespace-nowrap !min-h-11 !px-4 text-[0.875rem] md:hidden">Resume</ResumeButton>
        </div>
        <ul className="hidden flex-1 justify-around md:flex">{right.map(item)}</ul>
      </nav>
      <svg
        ref={line}
        aria-hidden="true"
        viewBox="0 0 1000 24"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-3 w-full"
        style={{ clipPath: 'inset(-10px 100% -10px 0)' }}
      >
        <path d={signal} fill="none" stroke="#141414" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
      <ul
        id="menu"
        hidden={!open}
        className="wrap absolute inset-x-0 top-full border-b border-rule bg-paper pb-7 pt-3 [&:not([hidden])]:grid md:grid-cols-4 md:gap-x-6"
      >
        {all.map(([label, href]) => (
          <li key={href}>
            <a href={href} onClick={() => setOpen(false)} className="block py-2 text-[1.6rem] font-extrabold uppercase tracking-tighter hover:underline">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </header>
  )
}
