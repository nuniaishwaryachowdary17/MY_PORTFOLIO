import { useEffect } from 'react'
import { ScrollTrigger } from './lib/gsap'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Background } from './components/Background'
import { Journey } from './components/Journey'
import { Contact } from './components/Contact'
import { EasterEgg } from './components/EasterEgg'

export default function App() {
  useEffect(() => {
    document.fonts.ready.then(() => ScrollTrigger.refresh())
  }, [])
  return (
    <>
      <a href="#projects" className="btn btn-solid fixed left-4 top-3 z-[60] -translate-y-24 focus:translate-y-0">
        Skip to projects
      </a>
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Background />
        <Contact />
      </main>
      <EasterEgg />
    </>
  )
}
