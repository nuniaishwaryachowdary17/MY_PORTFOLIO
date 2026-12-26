import { intro, person } from '../content'
import { External, Heading, ResumeButton } from './ui'
import { Portrait } from './Portrait'

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="wrap grid items-start gap-x-6 gap-y-10 pb-[clamp(3rem,6vw,6rem)] pt-[clamp(1.5rem,2.5vw,2.5rem)] md:grid-cols-12">
      <div className="mx-auto w-full max-w-md md:col-span-5 md:max-w-none lg:px-6">
        <Portrait />
      </div>
      <div className="md:col-span-7 md:pt-[clamp(0.5rem,3vw,3rem)] lg:col-span-6 lg:col-start-7">
        <Heading id="about-title">{intro.heading}</Heading>
        <p className="script mt-1 text-[clamp(2.1rem,3.6vw,3.4rem)]">{intro.script}</p>
        <div className="mt-6 max-w-[60ch] space-y-4">
          {intro.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p>
            {person.seeking} {person.location}
          </p>
        </div>
        <h3 className="h-item mt-8">Let’s connect</h3>
        <p className="mt-2 flex flex-wrap gap-x-6 gap-y-1 font-semibold">
          <a href={`mailto:${person.email}`} className="link break-all py-1">
            {person.email}
          </a>
          <External href={person.linkedin} className="link py-1">
            LinkedIn
          </External>
          <External href={person.github} className="link py-1">
            GitHub
          </External>
          <ResumeButton className="link py-1">Resume (PDF)</ResumeButton>
        </p>
      </div>
    </section>
  )
}
