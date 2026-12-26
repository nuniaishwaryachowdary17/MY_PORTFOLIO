import { research } from '../content'
import { Heading, Links } from './ui'

export function Research() {
  const { entries, partners, funders } = research
  return (
    <section id="research" aria-labelledby="research-title" className="wrap section-y">
      <Heading id="research-title">{research.heading}</Heading>
      <div className="mt-[clamp(2.5rem,5vw,4.5rem)] border-t-2 border-navy">
        {entries.map((e) => (
          <article key={e.title} className="grid gap-x-6 gap-y-3 border-b border-rule py-9 md:grid-cols-12 md:py-12">
            <div className="md:col-span-4">
              <p className="text-[clamp(1.6rem,2.6vw,2.4rem)] font-extrabold leading-none tracking-tighter">{e.venue}</p>
              <p className="script mt-1 text-[1.8rem]">({e.status})</p>
            </div>
            <div className="md:col-span-8">
              <h3 className="h-item">{e.title}</h3>
              <p className="mt-3 max-w-[62ch]">{e.text}</p>
              <Links links={e.links} />
            </div>
          </article>
        ))}
      </div>
      <div className="mt-10 grid gap-x-6 gap-y-8 md:grid-cols-12">
        <p className="font-semibold md:col-span-4">Behind the sewage research</p>
        {[partners, funders].map((g) => (
          <div key={g.label} className="md:col-span-4">
            <h3 className="text-slate">{g.label}</h3>
            <ul className="mt-1.5 text-[1.175rem] font-semibold leading-relaxed">
              {g.list.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
