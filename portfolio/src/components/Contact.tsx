import { useRef, useState } from 'react'
import { Portrait } from './Portrait'
import { contact, person, portrait } from '../content'
import { photographers } from '../photos'
import { setMotion, useMotion, useSystemReduced } from '../lib/motion'
import { CursorHint, External, Magnetic, ResumeButton } from './ui'

export function Contact() {
  const [note, setNote] = useState('')
  const motion = useMotion()
  const system = useSystemReduced()
  const taps = useRef<number[]>([])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email)
      setNote('Email address copied.')
    } catch {
      setNote(`Copying is blocked here. The address is ${person.email}`)
    }
    setTimeout(() => setNote(''), 5000)
  }
  // Five quick taps on the name do on a phone what typing "ash" does on a keyboard.
  const tap = () => {
    const now = Date.now()
    taps.current = [...taps.current.filter((t) => now - t < 2500), now]
    if (taps.current.length >= 5) {
      taps.current = []
      window.dispatchEvent(new Event('ash'))
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="overflow-clip bg-gradient-to-b from-mist to-[#dcdee0]">
      <div className="wrap pb-8 pt-[clamp(4rem,8vw,8rem)] text-center">
        <p className="flex justify-center gap-3 text-[0.95rem] font-extrabold">
          <External href={person.linkedin} aria-label="LinkedIn (opens in a new tab)" className="round">
            in
          </External>
          <External href={person.github} aria-label="GitHub (opens in a new tab)" className="round">
            {'</>'}
          </External>
          <a href={`mailto:${person.email}`} aria-label="Email" className="round">
            @
          </a>
        </p>
        <div className="relative mt-6">
          <h2
            id="contact-title"
            className="mx-auto w-fit max-w-full rounded-full bg-paper px-[0.7em] py-[0.42em] text-[clamp(1.75rem,7.6vw,7.4rem)] font-black uppercase leading-none tracking-[-0.05em]"
          >
            {contact.heading}
          </h2>
          <div className="relative z-[1] mx-auto mt-8 w-40 lg:absolute lg:left-0 lg:top-[58%] lg:mt-0 lg:w-[clamp(170px,15vw,230px)]">
            <div className="polaroid-stack drop">
            <div className="polaroid">
              <svg viewBox="0 0 20 48" className="absolute -top-[9%] right-[12%] z-[1] w-[9%] rotate-[14deg]" aria-hidden="true">
                <path d="M5 14v22a5 5 0 0 0 10 0V9a7 7 0 0 0-14 0" transform="translate(2 1)" fill="none" stroke="#8a8a8a" strokeWidth="2" strokeLinecap="round" />
              </svg>
              {portrait.polaroid ? (
                <img
                  src={import.meta.env.BASE_URL + portrait.polaroid.replace(/^\//, '')}
                  alt={portrait.polaroidAlt}
                  width={640}
                  height={640}
                  loading="lazy"
                  className="block aspect-square w-full object-cover"
                />
              ) : (
                <div className="bg-mist">
                  <Portrait still />
                </div>
              )}
            </div>
            </div>
          </div>
        </div>
        <p className="mt-9">
          <a href={`mailto:${person.email}`} className="link break-all text-[clamp(1.05rem,1.7vw,1.4rem)] font-semibold tracking-tight">
            {person.email}
          </a>
        </p>
        <p className="mx-auto mt-3 max-w-[46ch]">{contact.text}</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Magnetic>
            <button type="button" onClick={copy} className="btn btn-line">
              Copy email
            </button>
          </Magnetic>
          <Magnetic>
            <ResumeButton className="btn btn-line">2026 resume</ResumeButton>
          </Magnetic>
          <CursorHint className="w-28 text-left">Click to get my resume</CursorHint>
        </div>
        <p role="status" className="mt-3 min-h-7 font-semibold">
          {note}
        </p>
        <footer className="mt-[clamp(3rem,6vw,6rem)] flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-navy/25 pt-6">
          <p onClick={tap} className="touch-manipulation select-none py-2">
            {person.firstName} {person.lastName}, Atlanta, GA
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {!system && (
              <button type="button" className="link py-2" onClick={() => setMotion(!motion)}>
                {motion ? 'Turn off motion' : 'Turn on motion'}
              </button>
            )}
            <a href="#top" className="link py-2">
              Back to top
            </a>
          </div>
        </footer>
        <details className="mt-3 text-left text-[0.875rem] text-slate">
          <summary className="cursor-pointer py-2">Project photos are from Unsplash, not from my datasets. See credits</summary>
          <p className="flex flex-wrap gap-x-3">
            {photographers.map((n) => (
              <External key={n} href={`https://unsplash.com/@${n}`} className="link py-1">
                @{n}
              </External>
            ))}
          </p>
        </details>
      </div>
    </section>
  )
}
