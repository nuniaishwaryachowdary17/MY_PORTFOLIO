import { useEffect, useLayoutEffect, useRef, type AnchorHTMLAttributes, type ReactNode } from 'react'
import { gsap } from '../lib/gsap'
import { useMotion } from '../lib/motion'
import { person, type Link } from '../content'

const useIsoLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect

/** Heading whose words rise from behind a mask the first time it scrolls into view. */
export function Heading({ children, id, as: Tag = 'h2', className = 'h-display' }: {
  children: string
  id?: string
  as?: 'h2' | 'h3' | 'p'
  className?: string
}) {
  const ref = useRef<HTMLHeadingElement>(null)
  const motion = useMotion()
  useIsoLayout(() => {
    if (!motion || !ref.current) return
    // Leave headings that are already on screen alone.
    if (ref.current.getBoundingClientRect().top < window.innerHeight * 0.9) return
    const ctx = gsap.context(() => {
      gsap.from('.mask > span', {
        yPercent: 118,
        duration: 0.95,
        ease: 'power4.out',
        stagger: 0.045,
        scrollTrigger: { trigger: ref.current, start: 'top 86%', once: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [motion])
  const words = children.split(' ')
  return (
    <Tag ref={ref} id={id} className={className}>
      {words.map((w, i) => (
        <span key={i}>
          <span className="mask">
            <span>{w}</span>
          </span>
          {i < words.length - 1 && ' '}
        </span>
      ))}
    </Tag>
  )
}

/** Drifts a few pixels toward the cursor. Mouse only. */
export function Magnetic({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const motion = useMotion()
  useEffect(() => {
    const el = ref.current
    if (!motion || !el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' })
    const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' })
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      x((e.clientX - r.left - r.width / 2) * 0.22)
      y((e.clientY - r.top - r.height / 2) * 0.32)
    }
    const leave = () => {
      x(0)
      y(0)
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
      gsap.killTweensOf(el)
      gsap.set(el, { clearProps: 'transform' })
    }
  }, [motion])
  return (
    <span ref={ref} className={`inline-flex ${className}`}>
      {children}
    </span>
  )
}

export function ResumeButton({ className = 'btn btn-solid', children = 'Download resume' }: {
  className?: string
  children?: ReactNode
}) {
  return (
    <a href={import.meta.env.BASE_URL + person.resume} download={person.resume} data-resume className={className}>
      {children}
    </a>
  )
}

export function External({ href, children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

/** Shows nothing when there are no links. */
export function Links({ links }: { links: Link[] }) {
  if (!links.length) return null
  return (
    <p className="mt-6 flex flex-wrap gap-3">
      {links.map((l) => (
        <External key={l.href} href={l.href} className="btn btn-line">
          {l.label}
        </External>
      ))}
    </p>
  )
}

/** The little "click here" cursor from the folders and buttons. */
export function CursorHint({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-start gap-1.5 text-[0.875rem] leading-tight text-slate ${className}`}>
      <svg viewBox="0 0 20 20" className="mt-0.5 size-4 shrink-0" aria-hidden="true">
        <path d="M4 2.500L16.500 9l-5.300 1.700L8.500 16z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
      {children}
    </span>
  )
}
