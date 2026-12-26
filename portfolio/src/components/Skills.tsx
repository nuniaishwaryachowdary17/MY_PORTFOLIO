import { useRef, useState } from 'react'
import { education, projects, skills, type Skill } from '../content'
import { useTilePop } from '../lib/reveal'
import { CursorHint, Heading } from './ui'

const all = skills.groups.flatMap((g) => g.items)

function Ribbon() {
  return (
    <svg viewBox="0 0 32 40" className="w-8 shrink-0" aria-hidden="true">
      <path d="M9 22L5 38l7-4 4 5 4-5 7 4-4-16" fill="#fff" stroke="#141414" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="16" cy="14" r="12" fill="#fff" stroke="#141414" strokeWidth="1.8" />
      <circle cx="16" cy="14" r="7" fill="#141414" />
    </svg>
  )
}

export function Skills() {
  const tiles = useRef<HTMLUListElement>(null)
  useTilePop(tiles)
  const [picked, setPicked] = useState<string | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)
  const current: Skill | undefined = all.find((s) => s.name === (hovered ?? picked))
  const used = current ? projects.filter((p) => current.usedIn.includes(p.id)) : []

  return (
    <section id="skills" aria-labelledby="skills-title" className="wrap pb-[clamp(4rem,8vw,8rem)] pt-[clamp(1.5rem,3vw,3rem)]">
      <div className="grid gap-x-10 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Heading id="skills-title">{skills.heading}</Heading>
          <ul className="mt-9 space-y-6">
            {education.certifications.map((c) => (
              <li key={c.name} className="flex items-center gap-4">
                <Ribbon />
                <div>
                  <p className="font-extrabold uppercase leading-tight tracking-tight">{c.name}</p>
                  <p className="text-[0.95rem] text-slate">
                    by {c.by}, {c.year}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-7">
              <ul ref={tiles} className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {all.map((s) => {
                  const on = current?.name === s.name
                  // The tiles that share a project with the current skill stay outlined.
                  const linked = !on && used.some((p) => s.usedIn.includes(p.id))
                  return (
                    <li key={s.name}>
                      <button
                        type="button"
                        aria-pressed={picked === s.name}
                        onClick={() => setPicked(picked === s.name ? null : s.name)}
                        onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(s.name)}
                        onPointerLeave={() => setHovered(null)}
                        onFocus={(e) => e.target.matches(':focus-visible') && setHovered(s.name)}
                        onBlur={() => setHovered(null)}
                        className={`grid min-h-[68px] w-full place-items-center rounded-2xl border-2 px-2 text-center text-[0.95rem] font-bold leading-tight tracking-tight transition-colors ${on ? 'border-navy bg-navy text-white' : linked ? 'border-navy bg-mist' : 'border-mist bg-mist'}`}
                      >
                        {s.name}
                      </button>
                    </li>
                  )
                })}
              </ul>
          <div role="status" className="mt-5 min-h-[5.5rem]">
            {current ? (
              <>
                <p className="font-extrabold uppercase tracking-tight">{current.name}</p>
                {used.length > 0 && <p className="mt-1.5">Used in {used.map((p) => p.title).join(', ')}.</p>}
                {current.also && <p className="mt-1.5">{used.length ? 'Also: ' : ''}{current.also}.</p>}
                {!used.length && !current.also && <p className="mt-1.5">Part of my toolkit, not tied to one of the six projects.</p>}
              </>
            ) : (
              <CursorHint>{skills.intro}</CursorHint>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
