import { useState } from 'react'
import { Link } from 'react-router-dom'
import AssetFrame from '../components/AssetFrame'
import Icon from '../components/Icon'
import { useTheme } from '../context/ThemeContext'
import { EMAIL, LINKEDIN } from '../data/contact'
import { capabilities, gallery, projects } from '../data/home'
import darkModeIcon from '@assets/Icons/Property 1=partly_cloudy_night.svg'
import brightModeIcon from '@assets/Icons/Property 1=clear_day.svg'
import portrait from '@assets/home-v4/portrait.webp'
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
        <p className="v4-project-headline">{project.headline}</p>
        <p className="v4-project-description">{project.description}</p>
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

function Capabilities() {
  return (
    <section className="v4-section" aria-labelledby="capabilities-title">
      <h2 id="capabilities-title">Things I&apos;m good at.</h2>
      <div className="v4-capabilities">
        {capabilities.map(({ id, title, description, media }) => (
          <article key={id} className={`v4-capability v4-capability--${id}`}>
            <HomeMedia media={media} />
            <div className="v4-capability-copy">
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function AboutPreview() {
  return (
    <section className="v4-section v4-about" aria-labelledby="about-title">
      <div className="v4-about-copy">
        <h2 id="about-title">A little about me.</h2>
        <p>I&apos;m Gonen, a designer who likes getting involved early, asking questions, and staying around until the thing actually works.</p>
        <p>I&apos;ve spent years designing digital products, brands, interfaces, and animations. These days, I also build with AI and code — which means I can take an idea much further before it needs a larger team.</p>
        <p>I care about how things work, how they look, and the people who have to use them.</p>
        <Link to="/about" className="v4-text-link">More about me</Link>
      </div>
      <AssetFrame src={portrait} alt="Gonen playing guitar outdoors" variant="intrinsic" className="v4-portrait" />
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
          <AboutPreview />
        </main>
        <HomeFooter />
      </div>
    </div>
  )
}
