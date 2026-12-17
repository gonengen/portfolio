import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import CaseStudyTitleText from '../components/case-study/CaseStudyTitleText'
import { EditorialHeadline, EditorialProjectName, EditorialSectionHeader } from '../components/case-study/EditorialHeader'
import { EditorialProse } from '../components/case-study/EditorialTypography'
import { useTheme } from '../context/ThemeContext'
import { EMAIL, LINKEDIN } from '../data/contact'
import { engineeringProjects, projects } from '../data/home'
import darkModeIcon from '@assets/Icons/Property 1=partly_cloudy_night.svg'
import brightModeIcon from '@assets/Icons/Property 1=clear_day.svg'
import '../components/case-study/EditorialCaseStudy.css'
import '../components/case-study/SharedEditorial.css'
import './Home.css'

function HomeNavigation() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <header className="v4-header">
      <div className="v4-wrap v4-header-inner">
        <Link to="/" className="v4-wordmark">GONEN MAATUK</Link>
        <nav className="v4-nav" aria-label="Main navigation">
          <Link to="/" aria-current="page">Home</Link>
          <Link to="/about">About</Link>
          <a href="#contact">Contact</a>
        </nav>
        <button
          className="v4-theme"
          type="button"
          onClick={toggleTheme}
          aria-label={isDark ? 'Switch to bright mode' : 'Switch to dark mode'}
        >
          <Icon src={isDark ? brightModeIcon : darkModeIcon} />
        </button>
      </div>
    </header>
  )
}

function HomeHero() {
  return (
    <section className="v4-hero" aria-labelledby="home-title">
      <p className="editorial-header-meta">Senior Product Designer · Brand Designer · AI Builder</p>
      <EditorialHeadline as="h1" id="home-title">I build smart and beautiful experiences. Fast.</EditorialHeadline>
    </section>
  )
}

function ProjectRow({ project }) {
  const [previewOpen, setPreviewOpen] = useState(false)
  const previewId = `${project.id}-preview`
  const content = (
    <>
      <span className="v4-project-copy">
        <EditorialProjectName as="span">{project.name}</EditorialProjectName>
        <span className="editorial-supporting-text"><CaseStudyTitleText title={project.headline} impact={project.impact} separateImpact /></span>
        <span className="v4-category editorial-supporting-text">{project.category}</span>
      </span>
      <span id={previewId} className="v4-project-preview" aria-hidden="true">
        {project.preview && <img src={project.preview} alt="" loading="lazy" decoding="async" />}
      </span>
    </>
  )

  return (
    <li id={project.id} className="v4-project">
      {project.to ? (
        <Link className="v4-project-row" to={project.to}>{content}</Link>
      ) : (
        <button
          className="v4-project-row"
          type="button"
          aria-expanded={previewOpen}
          aria-controls={previewId}
          onClick={() => setPreviewOpen((open) => !open)}
        >
          {content}
        </button>
      )}
    </li>
  )
}

function ProjectSection({ id, title, caption, items }) {
  return (
    <section id={id} className="v4-section editorial-section" aria-labelledby={`${id}-title`}>
      <EditorialSectionHeader headingId={`${id}-title`} heading={title} caption={caption} />
      <ul className="v4-projects" role="list">
        {items.map((project) => <ProjectRow key={project.id} project={project} />)}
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
      <ul className="v4-capability-list editorial-supporting-text" role="list">
        {capabilities.map((capability) => <li key={capability}>{capability}</li>)}
      </ul>
    </section>
  )
}

function HomeFooter() {
  return (
    <footer id="footer" className="v4-footer">
      <section id="contact" className="v4-section editorial-section v4-contact" aria-labelledby="contact-title">
        <EditorialSectionHeader headingId="contact-title" heading="Get in Touch" caption="Epilogue" />
        <div className="v4-contact-links editorial-supporting-text">
          <a className="v4-text-link" href={`mailto:${EMAIL}`}>Email</a>
          <span aria-hidden="true">·</span>
          <a className="v4-text-link" href={LINKEDIN}>LinkedIn</a>
        </div>
      </section>
      <div className="v4-footer-line">
        <Link to="/" className="v4-wordmark">GONEN MAATUK</Link>
        <nav aria-label="Footer navigation">
          <Link to="/">Home</Link><span aria-hidden="true"> · </span><Link to="/about">About</Link><span aria-hidden="true"> · </span><a href="#contact">Contact</a>
        </nav>
        <small>© 2026 Gonen Maatuk</small>
      </div>
    </footer>
  )
}

export default function Home() {
  return (
    <div className="v4-home" data-shared-editorial="">
      <HomeNavigation />
      <div className="v4-wrap">
        <main>
          <HomeHero />
          <ProjectSection id="selected-work" title="Selected Work" caption="The Portfolio" items={projects} />
          <ProjectSection id="design-engineering" title="Design Engineering" caption="The Laboratory" items={engineeringProjects} />
          <HomeAbout />
          <WhatIDo />
        </main>
        <HomeFooter />
      </div>
    </div>
  )
}
