import { useRef, useState } from 'react'
import DisciplineTile from '../components/DisciplineTile'
import ProjectSection from '../components/ProjectSection'
import Navbar from '../components/Navbar'
import HomeHero from '../components/HomeHero'
import EditorialSectionHeading from '../components/EditorialSectionHeading'
import Footer from '../components/Footer'
import { projects } from '../data/home'
import { engineeringProjects } from '../data/engineeringProjects'
import '../components/case-study/EditorialCaseStudy.css'
import '../components/case-study/SharedEditorial.css'
import './Home.css'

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
    <section className="v4-section editorial-section v4-about" aria-labelledby="home-about-title">
      <EditorialSectionHeading id="home-about-title" title="About Me" caption="Autobiography" />
      <p className="type-h1 w-full text-left">
        <span className="md:hidden">
          I&apos;m curious by nature and a product designer by choice. I combine research, design, code, and AI to simplify complex products and create value for people and businesses.
        </span>
        <span className="max-md:hidden">
          I&apos;m curious by nature and a product designer by choice. I turn complex problems into intuitive, beautifully crafted experiences that serve both people and businesses. By combining research, design, code, and AI, I help teams make better decisions and build better products, faster.
        </span>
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
          <DisciplineTile key={capability}>
            <span>{capability}</span>
          </DisciplineTile>
        ))}
      </ul>
    </section>
  )
}

export default function Home() {
  const [workOpen, setWorkOpen] = useState(false)
  const previousColor = useRef(null)

  return (
    <div className="v4-home" data-shared-editorial="">
      <Navbar onWorkChange={setWorkOpen} />
      <div className="v4-wrap">
        <main>
          <HomeHero trailPaused={workOpen} />
          <ProjectSection id="selected-work" title="Selected Work" caption="The Anthology" items={projects} className="v4-section" sharedPreviousColor={previousColor} mobileLayout cta="Case study" />
          <ProjectSection id="design-engineering" title="Design Engineering" caption="The Laboratory" items={engineeringProjects} className="v4-section" sharedPreviousColor={previousColor} mobileLayout cta="Project" />
          <HomeAbout />
          <WhatIDo />
        </main>
        <Footer />
      </div>
    </div>
  )
}
