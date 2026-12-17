import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import HomeHero from '../components/HomeHero'
import { EditorialProjectName, EditorialSectionHeader } from '../components/case-study/EditorialHeader'
import { EditorialProse } from '../components/case-study/EditorialTypography'
import Footer from '../components/Footer'
import { projects } from '../data/home'
import { engineeringProjects } from '../data/engineeringProjects'
import '../components/case-study/EditorialCaseStudy.css'
import '../components/case-study/SharedEditorial.css'
import './Home.css'

function ProjectRow({ project, cta }) {
  const content = (
    <>
      <EditorialProjectName as="span">{project.name}</EditorialProjectName>
      <span className="v4-project-copy type-caption">
        <span className="v4-project-description">{project.description}</span>
        {project.to && <span className="v4-project-cta">{cta} ↗</span>}
      </span>
    </>
  )

  return (
    <li id={project.id} className="v4-project editorial-divider">
      {project.to ? (
        <Link className="v4-project-row" to={project.to}>{content}</Link>
      ) : (
        <div className="v4-project-row">{content}</div>
      )}
    </li>
  )
}

function ProjectSection({ id, title, caption, items, cta }) {
  return (
    <section id={id} className="v4-section editorial-section" aria-labelledby={`${id}-title`}>
      <EditorialSectionHeader headingId={`${id}-title`} heading={title} caption={caption} />
      <ul className="v4-projects" role="list">
        {items.map((project) => <ProjectRow key={project.id} project={project} cta={cta} />)}
      </ul>
    </section>
  )
}

const aboutParagraphs = [
  'I care about how things work, how they look, and how they make people feel.',
  'I work across product design, branding, and technology, connecting the big picture with the smallest details. I enjoy taking an idea all the way from an early conversation to a working product. AI and code are a natural part of how I work, allowing me to explore more, experiment freely, and build faster.',
  'That same curiosity follows me outside of work. I play basketball, make music, and write. I like creating things, figuring things out, and getting a little lost in the process.',
  [{ emphasis: 'strong', text: 'I design. I build. I play.' }],
]

const capabilities = [
  'Product Design (UX/UI)',
  'Brand Identity',
  'Web Design',
  'Motion & Illustration',
  'AI & Code',
  'Design Systems',
]

function HomeAbout() {
  return (
    <section className="v4-section editorial-section" aria-labelledby="home-about-title">
      <EditorialSectionHeader headingId="home-about-title" heading="About Me" caption="Autobiography" />
      <EditorialProse paragraphs={aboutParagraphs} />
    </section>
  )
}

function WhatIDo() {
  return (
    <section className="v4-section editorial-section" aria-labelledby="what-i-do-title">
      <EditorialSectionHeader headingId="what-i-do-title" heading="What I Do" caption="The Craft" />
      <ul className="v4-capability-list type-caption" role="list">
        {capabilities.map((capability) => <li key={capability}>{capability}</li>)}
      </ul>
    </section>
  )
}

export default function Home() {
  return (
    <div className="v4-home" data-shared-editorial="">
      <Navbar />
      <div className="v4-wrap">
        <main>
          <HomeHero />
          <ProjectSection id="selected-work" title="Selected Work" caption="The Portfolio" items={projects} cta="View case study" />
          <ProjectSection id="design-engineering" title="Design Engineering" caption="The Laboratory" items={engineeringProjects} cta="View project" />
          <HomeAbout />
          <WhatIDo />
        </main>
        <Footer />
      </div>
    </div>
  )
}
