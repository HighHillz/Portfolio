import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { Hero } from './sections/Hero'
import { PlaceholderSection } from './sections/PlaceholderSection'

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-100 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-bg"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <PlaceholderSection
          id="about"
          index="01"
          title="About me"
          plannedContent="Background, education and what I'm currently exploring. Coming in Phase 2."
        />
        <PlaceholderSection
          id="projects"
          index="02"
          title="Projects"
          plannedContent="Selected projects and experiments, with write-ups and source links. Coming in Phase 2."
        />
        <PlaceholderSection
          id="skills"
          index="03"
          title="Skills"
          plannedContent="Languages, frameworks and tools I work with. Coming in Phase 2."
        />
        <PlaceholderSection
          id="contact"
          index="04"
          title="Contact"
          plannedContent="Ways to get in touch. Coming in Phase 2."
        />
      </main>
      <Footer />
    </>
  )
}
