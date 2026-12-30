import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import CapabilityIcon from '../components/CapabilityIcon'
import '../components/DisciplineTile.css'
import ProjectSection from '../components/ProjectSection'
import Navbar from '../components/Navbar'
import HomeHero from '../components/HomeHero'
import EditorialSectionHeading from '../components/EditorialSectionHeading'
import Footer from '../components/Footer'
import { capabilityGlyphs, capabilityTiming } from '../data/capabilityGlyphs'
import { projects } from '../data/home'
import { engineeringProjects } from '../data/engineeringProjects'
import '../components/case-study/EditorialCaseStudy.css'
import '../components/case-study/SharedEditorial.css'
import './Home.css'

const homepageEngineeringProjects = engineeringProjects.map((project) =>
  project.id === 'design-system' ? { ...project, name: 'g/one/n' } : project,
)

const processCopy = {
  desktop: [
    'I design by choice.',
    'Everything starts with the right question.',
    'I research user needs, business goals, and product opportunities.',
    'I prototype and validate ideas, bringing them to life with Claude Code.',
    'I own the work from discovery to delivery, with a slight obsession for tiny details.',
  ],
  mobile: [
    'Everything starts with the right question.',
    'Research, prototyping, building with Claude Code.',
    'Full ownership from discovery to delivery.',
    'Slightly obsessed with details.',
  ],
}

const processVersions = Object.entries(processCopy).map(([screen, sentences]) => {
  let wordIndex = 0
  const words = sentences.map((sentence) => sentence.split(' ').map((word) => ({
    word,
    index: wordIndex++,
  })))
  return { screen, words, count: wordIndex }
})

function HomeProcess() {
  const textRef = useRef(null)

  useEffect(() => {
    const text = textRef.current
    const track = text.parentElement
    const browserViewport = window.visualViewport
    const motion = matchMedia('(prefers-reduced-motion: no-preference)')
    const mobile = matchMedia('(width < 768px)')
    let frame = 0

    function paint() {
      frame = 0
      const height = text.offsetHeight
      const viewport = browserViewport?.height ?? window.innerHeight
      const inset = (document.getElementById('site-nav')?.offsetHeight ?? 0) + 24
      const fits = height + inset + 24 <= viewport
      const baseDistance = Math.round(Math.max(240, Math.min(520, viewport * .55)))
      const distance = Math.round(baseDistance * (mobile.matches ? 3 : 2.5))
      track.toggleAttribute('data-process-sticky', fits)
      track.style.setProperty('--process-inset', `${inset}px`)
      track.style.setProperty('--process-distance', `${distance}px`)
      const top = track.getBoundingClientRect().top
      const amount = fits ? (inset - top) / distance : (viewport * .94 - top) / (height + viewport * .19)
      text.style.setProperty('--process-progress', Math.min(1, Math.max(0, amount)))
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint)
    }

    const resize = new ResizeObserver(schedule)

    function syncMotion() {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      browserViewport?.removeEventListener('resize', schedule)
      resize.disconnect()
      cancelAnimationFrame(frame)
      frame = 0
      if (motion.matches) {
        paint()
        resize.observe(text)
        window.addEventListener('scroll', schedule, { passive: true })
        window.addEventListener('resize', schedule)
        browserViewport?.addEventListener('resize', schedule)
      }
    }

    syncMotion()
    motion.addEventListener('change', syncMotion)
    return () => {
      motion.removeEventListener('change', syncMotion)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      browserViewport?.removeEventListener('resize', schedule)
      resize.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section className="v4-section editorial-section v4-process" aria-labelledby="home-process-title">
      <EditorialSectionHeading id="home-process-title" title="My Process" caption="Methodology" />
      <div className="v4-process-track">
        <p className="v4-process-text type-h1 w-full text-left" ref={textRef}>
          {processVersions.map(({ screen, words, count }) => (
            <span key={screen} className={screen === 'mobile' ? 'md:hidden' : 'max-md:hidden'} style={{ '--process-words': count }}>
              {words.map((sentence) => (
                <span key={sentence[0].index} data-process-sentence>
                  {sentence.map(({ word, index }) => (
                    <span key={index} className="v4-process-word" style={{ '--process-word-index': index }}>
                      {index > 0 && ' '}{word}
                    </span>
                  ))}
                </span>
              ))}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}

let capabilitySequencePlayed = false

function WhatIDo() {
  const sectionRef = useRef(null)
  const [activeIcon, setActiveIcon] = useState(-1)
  const [playingSequence, setPlayingSequence] = useState(false)

  useEffect(() => {
    if (capabilitySequencePlayed) return
    const mobile = matchMedia('(width < 768px)')
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let timer

    function show(index) {
      setActiveIcon(index)
      timer = setTimeout(() => {
        setActiveIcon(-1)
        const last = index === capabilityGlyphs.length - 1
        const exitDuration = capabilityGlyphs[index].exitDuration ?? capabilityTiming.exit
        timer = setTimeout(() => {
          if (last) setPlayingSequence(false)
          else show(index + 1)
        }, exitDuration + (last ? 0 : capabilityTiming.rest))
      }, capabilityTiming.enter + capabilityTiming.hold)
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .1 || !mobile.matches || motion.matches || capabilitySequencePlayed) return
      capabilitySequencePlayed = true
      observer.disconnect()
      setPlayingSequence(true)
      show(0)
    }, { threshold: .1 })

    function syncPreferences() {
      observer.disconnect()
      if (!mobile.matches || motion.matches) {
        clearTimeout(timer)
        setActiveIcon(-1)
        setPlayingSequence(false)
      } else if (!capabilitySequencePlayed) {
        observer.observe(sectionRef.current)
      }
    }

    if (mobile.matches && !motion.matches) observer.observe(sectionRef.current)
    mobile.addEventListener('change', syncPreferences)
    motion.addEventListener('change', syncPreferences)
    return () => {
      observer.disconnect()
      mobile.removeEventListener('change', syncPreferences)
      motion.removeEventListener('change', syncPreferences)
      clearTimeout(timer)
    }
  }, [])

  return (
    <section className="v4-section editorial-section" aria-labelledby="what-i-do-title" ref={sectionRef}>
      <EditorialSectionHeading id="what-i-do-title" title="What I Do" caption="The Craft" />
      <ul className="v4-capability-list type-caption" role="list">
        {capabilityGlyphs.map((definition, index) => (
          <li className="discipline-tile" key={definition.id}>
            <CapabilityIcon definition={definition} index={index} automatic={index === activeIcon} replayEnabled={!playingSequence} />
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function Home() {
  const [workOpen, setWorkOpen] = useState(false)
  const previousColor = useRef(null)
  const homeRef = useRef(null)

  useLayoutEffect(() => {
    const home = homeRef.current
    const mobile = matchMedia('(width < 768px)')
    const header = home.querySelector('#site-nav')
    const selectedWork = home.querySelector('#selected-work')
    const heading = selectedWork.firstElementChild

    function measure() {
      if (!mobile.matches) return
      const spacing = parseFloat(getComputedStyle(selectedWork).marginBlockStart)
      const offset = header.getBoundingClientRect().height + spacing + heading.getBoundingClientRect().height
      home.style.setProperty('--mobile-hero-offset', `${offset}px`)
    }

    const observer = new ResizeObserver(measure)
    observer.observe(header)
    observer.observe(heading)
    mobile.addEventListener('change', measure)
    measure()

    return () => {
      observer.disconnect()
      mobile.removeEventListener('change', measure)
    }
  }, [])

  return (
    <div className="v4-home" data-shared-editorial="" ref={homeRef}>
      <Navbar onWorkChange={setWorkOpen} />
      <div className="v4-wrap">
        <main>
          <HomeHero galleryPaused={workOpen} />
          <ProjectSection id="selected-work" title="Selected Work" caption="The Anthology" items={projects} className="v4-section" sharedPreviousColor={previousColor} cta="Case study" />
          <ProjectSection id="design-engineering" title="Design Engineering" caption="The Laboratory" items={homepageEngineeringProjects} compact className="v4-section" sharedPreviousColor={previousColor} cta="Project" />
          <HomeProcess />
          <WhatIDo />
        </main>
        <Footer />
      </div>
    </div>
  )
}
