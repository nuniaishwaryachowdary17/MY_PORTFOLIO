import { useRef, type ReactNode } from 'react'
import { alsoBuilding, projects, projectsHeading, type Project, type ProjectId } from '../content'
import { useProjectMotion } from '../lib/reveal'
import { photos, photoUrl, type Photo } from '../photos'
import { CursorHint, Heading, Links } from './ui'

/** One photo, cropped to its frame. */
function Pic({ p, w, h }: { p: Photo; w: number; h: number }) {
  return <img src={photoUrl(p, w * 2, h * 2)} alt="" width={w} height={h} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
}

function Wall({ id }: { id: ProjectId }) {
  const [phone, ...rest] = photos[id]
  return (
    <div data-wall aria-hidden="true" className="grid grid-cols-[1.25fr_1fr_1fr] items-center gap-3 py-4 md:gap-4">
      <div data-drift="12">
        <div className="phone" data-photo>
          <div>
            <Pic p={phone} w={300} h={620} />
          </div>
        </div>
      </div>
      {[0, 3].map((n) => (
        <div key={n} data-drift={n ? 44 : -26} className="space-y-3 md:space-y-4">
          {rest.slice(n, n + 3).map((p, i) => (
            <div key={p.id} data-photo className={`shot ${(i + (n ? 1 : 0)) % 2 ? 'aspect-square' : 'aspect-[4/5]'}`}>
              <Pic p={p} w={260} h={325} />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h4 className="h-item">{title}</h4>
      <div className="mt-1 space-y-1">{children}</div>
    </div>
  )
}

function Study({ p }: { p: Project }) {
  const root = useRef<HTMLElement>(null)
  useProjectMotion(root)
  return (
    <article ref={root} id={p.id} aria-labelledby={`${p.id}-title`} className="pb-[clamp(4.5rem,9vw,9rem)]">
      <div className="grid items-center gap-x-10 gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Heading as="h3" id={`${p.id}-title`}>
            {p.title}
          </Heading>
          <div className="relative mx-auto my-6 size-[92px] overflow-clip rounded-full border-2 border-mist" aria-hidden="true">
            <Pic p={photos[p.id][1]} w={92} h={92} />
          </div>
          <div className="panel space-y-5 p-6 md:p-8">
            <Part title="Details">
              <p>
                <strong>Type:</strong> {p.type}
              </p>
              {p.team && (
                <p>
                  <strong>Team:</strong> {p.team}
                </p>
              )}
              {p.funding && (
                <p>
                  <strong>Funding:</strong> {p.funding}
                </p>
              )}
              {p.status && (
                <p>
                  <strong>Status:</strong> {p.status}
                </p>
              )}
            </Part>
            <Part title="Stack">
              <p>{p.stack.join(', ')}</p>
            </Part>
            <Part title="Goal">
              <p>{p.problem}</p>
            </Part>
            <Part title="Approach">
              <p>{p.approach}</p>
            </Part>
          </div>
        </div>
        <div className="lg:col-span-7">
          <Wall id={p.id} />
        </div>
      </div>

      <div className="mt-[clamp(3rem,5vw,5rem)] text-center">
        <h4 className="text-[clamp(1.4rem,2.5vw,2.2rem)] font-extrabold uppercase leading-none tracking-tighter">Result</h4>
        <p className="script text-[clamp(1.7rem,2.6vw,2.4rem)]">(at a glance)</p>
      </div>
      <div className="mt-6 grid items-center gap-x-[clamp(2.5rem,5vw,5rem)] gap-y-8 lg:grid-cols-12">
        <div data-computer className="lg:col-span-8 lg:pl-8">
          <div className="laptop">
            <div className="relative grid aspect-[16/10] place-items-center overflow-clip bg-navy" aria-hidden="true">
              <Pic p={photos[p.id][7]} w={860} h={538} />
              <div className="absolute inset-0 bg-black/40" />
              <div className="relative px-6 text-center text-white">
                <p className="mx-auto max-w-[17ch] text-[clamp(1.4rem,3.3vw,3.1rem)] font-extrabold uppercase leading-none tracking-[-0.045em]">{p.title}</p>
                <p className="script text-[clamp(1.5rem,2.8vw,2.7rem)]">{p.type}</p>
              </div>
            </div>
          </div>
          <div className="laptop-base" aria-hidden="true" />
        </div>
        <div className="lg:col-span-4">
          <div className="panel space-y-5 p-6 md:p-8">
            <Part title="What it does">
              <p>{p.summary}</p>
            </Part>
            <Part title="Result">
              <p>{p.result}</p>
            </Part>
            <Links links={p.links} />
          </div>
          {p.stats && (
            <dl className="mt-7 flex flex-wrap justify-around gap-x-5 gap-y-5 text-center">
              {p.stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse">
                  <dt className="mt-1 text-[0.875rem] text-slate">{s.label}</dt>
                  <dd data-count className="text-[clamp(1.7rem,2.3vw,2.3rem)] font-extrabold leading-none tracking-[-0.05em]">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </article>
  )
}

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="wrap">
      <div className="relative mx-auto w-fit text-center">
        <Heading id="projects-title">{projectsHeading}</Heading>
        <CursorHint className="mt-3 text-left md:absolute md:left-[calc(100%+1.25rem)] md:top-0 md:mt-0 md:w-36">Click a folder to open it</CursorHint>
      </div>
      <ul className="mx-auto mb-[clamp(4rem,7vw,7rem)] mt-10 grid max-w-[940px] grid-cols-2 gap-x-[clamp(1.5rem,7vw,6.5rem)] gap-y-10 sm:grid-cols-3">
        {projects.map((p) => (
          <li key={p.id}>
            <a href={`#${p.id}`} className="block text-center">
              <span className="folder" aria-hidden="true">
                <i className="tab" />
                <i className="back" />
                <i className="sheet">
                  <Pic p={photos[p.id][3]} w={240} h={180} />
                </i>
                <i className="front" />
              </span>
              <span className="mt-3 block text-[clamp(0.85rem,1.3vw,1.05rem)] font-extrabold uppercase leading-tight tracking-tight">{p.title}</span>
              {p.stats && (
                <span className="mt-1 block text-[0.875rem] text-slate">
                  {p.stats[p.id === 'federated' ? 2 : 0].value} {p.stats[p.id === 'federated' ? 2 : 0].label.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())}
                </span>
              )}
            </a>
          </li>
        ))}
      </ul>

      {projects.map((p) => (
        <Study key={p.id} p={p} />
      ))}

      <div className="pb-[clamp(4rem,8vw,8rem)]">
        <Heading as="h3">{alsoBuilding.heading}</Heading>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {alsoBuilding.items.map((a) => (
            <div key={a.title} className="panel p-6 md:p-8">
              <h4 className="h-item">{a.title}</h4>
              <p className="script text-[1.7rem]">({a.note})</p>
              <p className="mt-3">{a.text}</p>
              <Links links={a.links} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
