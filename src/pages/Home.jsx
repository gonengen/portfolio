import { useRef } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import HomeHero from '../components/HomeHero'
import { EditorialProjectName } from '../components/case-study/EditorialHeader'
import EditorialSectionHeading from '../components/EditorialSectionHeading'
import { pickInteractionColor } from '../data/interactionPalette'
import Footer from '../components/Footer'
import { projects } from '../data/home'
import { engineeringProjects } from '../data/engineeringProjects'
import '../components/case-study/EditorialCaseStudy.css'
import '../components/case-study/SharedEditorial.css'
import './Home.css'

function ProjectRow({ project, cta, nextColor }) {
  return (
    <li id={project.id} className="v4-project editorial-divider">
      <Link
        className="v4-project-row"
        to={project.to}
        aria-label={`${project.name} — ${project.description}`}
        onPointerEnter={(event) => {
          if (event.pointerType === 'touch') return
          nextColor(event.currentTarget)
          event.currentTarget.setAttribute('data-project-hover', '')
        }}
        onPointerLeave={(event) => event.currentTarget.removeAttribute('data-project-hover')}
        onPointerCancel={(event) => event.currentTarget.removeAttribute('data-project-hover')}
        onFocus={(event) => {
          if (event.currentTarget.matches(':focus-visible')) nextColor(event.currentTarget)
        }}
      >
        <EditorialProjectName as="span">{project.name}</EditorialProjectName>
        <span className="v4-project-copy type-caption" aria-hidden="true">
          <span className="v4-project-description">{project.description}</span>
          <span className="v4-project-cta">{cta} ↗</span>
        </span>
      </Link>
    </li>
  )
}

function ProjectSection({ id, title, caption, items, cta, nextColor }) {
  return (
    <section id={id} className="v4-section editorial-section" aria-labelledby={`${id}-title`}>
      <EditorialSectionHeading id={`${id}-title`} title={title} caption={caption} />
      <ul className="v4-projects" role="list">
        {items.map((project) => <ProjectRow key={project.id} project={project} cta={cta} nextColor={nextColor} />)}
      </ul>
    </section>
  )
}

const capabilities = [
  'Product Design (UX/UI)',
  'Brand Identity',
  'Web Design',
  'Motion & Illustration',
  'AI & Code',
  'Design Systems',
]

function HomeAbout() {
  const previousColor = useRef(null)

  function colorAsterisk(event) {
    if (event.pointerType === 'touch') return
    const color = pickInteractionColor(previousColor.current)
    previousColor.current = color
    event.currentTarget.style.setProperty('--asterisk-interaction', 'var(--interaction-' + color + ')')
    event.currentTarget.setAttribute('data-asterisk-hover', '')
  }

  return (
    <section className="v4-section editorial-section v4-about" aria-labelledby="home-about-title">
      <EditorialSectionHeading id="home-about-title" title="About Me" caption="Autobiography" />
      <p className="type-h1 w-full text-left">
        I care about how things work, how they look, and how they make people feel.{'\u00a0'}
        <span
          className="v4-about-asterisk"
          aria-hidden="true"
          onPointerEnter={colorAsterisk}
          onPointerLeave={(event) => event.currentTarget.removeAttribute('data-asterisk-hover')}
          onPointerCancel={(event) => event.currentTarget.removeAttribute('data-asterisk-hover')}
        >{'✳\uFE0E'}</span>
        {' '}I design products, build things with code and AI, and enjoy getting a little lost in the process.
      </p>
    </section>
  )
}

function WhatIDo() {
  return (
    <section className="v4-section editorial-section" aria-labelledby="what-i-do-title">
      <EditorialSectionHeading id="what-i-do-title" title="What I Do" caption="The Craft" />
      <ul className="v4-capability-list type-caption" role="list">
        {capabilities.map((capability) => (
          <li key={capability}>
            <svg aria-hidden="true" width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M24 5v38M7.55 14.5l32.9 19m0-19-32.9 19" />
            </svg>
            <span>{capability}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function Home() {
  const previousColor = useRef(null)

  function nextColor(row) {
    const color = pickInteractionColor(previousColor.current)
    row.style.setProperty('--project-interaction', `var(--interaction-${color})`)
    previousColor.current = color
  }

  return (
    <div className="v4-home" data-shared-editorial="">
      <Navbar />
      <div className="v4-wrap">
        <main>
          <HomeHero />
          <div className="v4-introduction">
            <EditorialSectionHeading
              as="p"
              title="Hi, I'm Gonen Maatuk."
              caption="Senior Product Designer · Brand Designer · AI Builder"
            />
          </div>
          <ProjectSection id="selected-work" title="Selected Work" caption="The Anthology" items={projects} nextColor={nextColor} cta="Case study" />
          <ProjectSection id="design-engineering" title="Design Engineering" caption="The Laboratory" items={engineeringProjects} nextColor={nextColor} cta="Project" />
          <HomeAbout />
          <WhatIDo />
        </main>
        <Footer />
      </div>
    </div>
  )
}
