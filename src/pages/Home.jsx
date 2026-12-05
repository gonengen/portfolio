import { useState } from 'react'
import { Link } from 'react-router-dom'
import Capabilities from '../components/Capabilities'
import Icon from '../components/Icon'
import CaseStudyTitleText from '../components/case-study/CaseStudyTitleText'
import { useTheme } from '../context/ThemeContext'
import { EMAIL, LINKEDIN } from '../data/contact'
import { gallery, projects } from '../data/home'
import darkModeIcon from '@assets/Icons/Property 1=partly_cloudy_night.svg'
import brightModeIcon from '@assets/Icons/Property 1=clear_day.svg'
import './Home.css'

const workLinks = [
  { label: 'Product', href: '#selected-work' },
  { label: 'Brand', href: '#branding' },
  { label: 'AI', href: '#design-system' },
]

function HomeNavigation() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <header className="v4-header">
      <div className="v4-wrap v4-header-inner">
        <Link to="/" className="v4-wordmark">GONEN MAATUK</Link>
        <nav className="v4-nav" aria-label="Main navigation">
          {workLinks.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
          <Link to="/about">About</Link>
          <a href="#footer">Contact</a>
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

function HomeMedia({ media, loading = 'lazy' }) {
  return (
    <div className={`v4-media v4-media--${media.tone}`}>
      {media.src ? (
        <img src={media.src} alt={media.alt} loading={loading} decoding="async" />
      ) : (
        <p className="v4-media-slot">{media.label}</p>
      )}
    </div>
  )
}

function HomeHero() {
  return (
    <section className="v4-hero" aria-labelledby="home-title">
      <p className="v4-eyebrow">Senior Product Designer · Brand Designer · AI Builder</p>
      <h1 id="home-title">I build smart and beautiful experiences. <em>Fast.</em></h1>
      <div className="v4-gallery">
        {gallery.map(({ id, to, media }) => {
          const tile = <HomeMedia media={media} loading="eager" />
          const className = `v4-gallery-${id}`
          return to ? (
            <Link key={id} className={className} to={to}>{tile}</Link>
          ) : (
            <div key={id} className={className}>{tile}</div>
          )
        })}
      </div>
    </section>
  )
}

function ProjectCopy({ project }) {
  return (
    <>
      <h3>{project.name}</h3>
      <div className="v4-project-summary">
        <p className="v4-category">{project.category}</p>
        <p className="v4-project-headline"><CaseStudyTitleText title={project.headline} impact={project.impact} /></p>
      </div>
    </>
  )
}

function SelectedWork() {
  const [hoveredId, setHoveredId] = useState(null)
  const [focusedId, setFocusedId] = useState(null)
  const activeId = focusedId ?? hoveredId ?? projects[0].id
  const activeProject = projects.find(({ id }) => id === activeId)

  return (
    <section id="selected-work" className="v4-section v4-work" aria-labelledby="work-title">
      <h2 id="work-title">Selected Work</h2>
      <div className="v4-work-layout">
        <ul className="v4-projects">
          {projects.map((project) => (
            <li
              key={project.id}
              id={project.id}
              className="v4-project"
              data-active={project.id === activeId}
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') setHoveredId(project.id)
              }}
              onPointerLeave={() => setHoveredId(null)}
              onFocus={() => setFocusedId(project.id)}
              onBlur={() => setFocusedId(null)}
              tabIndex={project.to ? undefined : 0}
            >
              {project.to ? (
                <Link className="v4-project-row" to={project.to}>
                  <ProjectCopy project={project} />
                  <span className="v4-project-indicator" aria-hidden="true" />
                </Link>
              ) : (
                <div className="v4-project-row">
                  <ProjectCopy project={project} />
                </div>
              )}
              <div className="v4-inline-preview"><HomeMedia media={project.media} /></div>
            </li>
          ))}
        </ul>
        <aside className="v4-work-preview" aria-label="Project preview">
          <HomeMedia key={activeId} media={activeProject.media} />
        </aside>
      </div>
    </section>
  )
}

const workSteps = [
  {
    caption: '01 / DISCOVERY',
    sentence: 'I use user research and product insights to understand where people struggle and why.',
  },
  {
    caption: '02 / DESIGN',
    sentence: 'I explore ideas through UX flows, visual design, and interactive prototypes.',
  },
  {
    caption: '03 / BUILD & ITERATE',
    sentence: "I work with developers or build with AI and code to test ideas and improve what doesn't work.",
  },
  {
    caption: '04 / DELIVERY',
    sentence: 'I work through the final details with the team, refining interactions and preparing the experience for launch.',
  },
]

function HowIWork() {
  return (
    <section className="v4-section v4-how-i-work" aria-labelledby="how-i-work-title">
      <h2 id="how-i-work-title">How I Work</h2>
      <ol className="v4-work-steps" role="list">
        {workSteps.map(({ caption, sentence }) => (
          <li key={caption}>
            <p className="v4-work-step-caption">{caption}</p>
            <p>{sentence}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

function HomeFooter() {
  return (
    <footer id="footer" className="v4-footer">
      <section className="v4-section v4-contact" aria-labelledby="contact-title">
        <h2 id="contact-title">Get in touch.</h2>
        <div className="v4-contact-links">
          <a className="v4-text-link" href={`mailto:${EMAIL}`}>Email</a>
          <span aria-hidden="true">·</span>
          <a className="v4-text-link" href={LINKEDIN}>LinkedIn</a>
        </div>
      </section>
      <div className="v4-footer-line">
        <Link to="/" className="v4-wordmark">GONEN MAATUK</Link>
        <nav aria-label="Work navigation">
          {workLinks.map(({ label, href }, index) => (
            <span key={href}>{index > 0 && <span aria-hidden="true"> · </span>}<a href={href}>{label}</a></span>
          ))}
        </nav>
        <small>© 2026 Gonen Maatuk</small>
      </div>
    </footer>
  )
}

export default function Home() {
  return (
    <div className="v4-home">
      <HomeNavigation />
      <div className="v4-wrap">
        <main>
          <HomeHero />
          <SelectedWork />
          <Capabilities />
          <HowIWork />
        </main>
        <HomeFooter />
      </div>
    </div>
  )
}
