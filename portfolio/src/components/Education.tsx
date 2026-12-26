import { education } from '../content'
import { Heading } from './ui'

export function Education() {
  const [ms, btech] = education.schools
  return (
    <section id="education" aria-labelledby="education-title" className="wrap section-y">
      <Heading id="education-title">{education.heading}</Heading>
      <div className="mt-[clamp(2.5rem,5vw,4.5rem)] grid gap-x-6 gap-y-6 md:grid-cols-12">
        <article className="flex flex-col justify-between gap-16 panel p-6 md:col-span-7 md:p-10">
          <p className="text-[clamp(3rem,7.5vw,7rem)] font-extrabold leading-[0.9] tracking-[-0.06em]">{ms.score}</p>
          <div>
            <h3 className="h-item">{ms.degree}</h3>
            <p className="mt-2 text-[1.125rem] font-semibold">{ms.school}</p>
            <p>{ms.dates}</p>
          </div>
        </article>
        <article className="flex flex-col justify-between gap-12 panel p-6 md:col-span-5 md:p-10">
          <p className="text-[clamp(1.6rem,2.7vw,2.5rem)] font-extrabold leading-tight tracking-tighter">{btech.score}</p>
          <div>
            <h3 className="h-item">{btech.degree}</h3>
            <p className="mt-2 text-[1.125rem] font-semibold">{btech.school}</p>
            <p>{btech.dates}</p>
          </div>
        </article>
      </div>
      <p className="mt-8 text-[1.0625rem]">
        <strong>Languages:</strong> {education.languages.join(', ')}
      </p>
    </section>
  )
}
