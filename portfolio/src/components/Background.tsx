import { education, experience } from '../content'
import { Heading } from './ui'

/** Experience and education in the same gray panels as the projects. */
export function Background() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="wrap pb-[clamp(4rem,8vw,8rem)]">
      <div className="text-center">
        <Heading id="experience-title">Experience</Heading>
        <p className="script text-[clamp(1.7rem,2.6vw,2.4rem)]">(and education)</p>
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {experience.map((e) => (
          <article key={e.role} className="panel p-6 md:p-8">
            <h3 className="h-item">{e.role}</h3>
            <p className="mt-1.5 font-semibold">{e.place}</p>
            <p className="text-slate">{e.dates}</p>
            <p className="mt-3">{e.text}</p>
            {e.detail && <p className="mt-2 text-slate">{e.detail}</p>}
          </article>
        ))}
        {education.schools.map((s) => (
          <article key={s.degree} className="panel p-6 md:p-8">
            <p className="text-[clamp(1.6rem,2.7vw,2.5rem)] font-extrabold leading-tight tracking-tighter">{s.score}</p>
            <h3 className="h-item mt-4">{s.degree}</h3>
            <p className="mt-1.5 font-semibold">{s.school}</p>
            <p className="text-slate">{s.dates}</p>
          </article>
        ))}
      </div>
      <p className="mt-6 text-center">
        <strong>Languages:</strong> {education.languages.join(', ')}
      </p>
    </section>
  )
}
