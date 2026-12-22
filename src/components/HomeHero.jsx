import { useLayoutEffect, useRef } from 'react'
import EditorialSectionHeading from './EditorialSectionHeading'
import HeroImageTrail from './HeroImageTrail'
import { EditorialHeadline } from './case-study/EditorialHeader'
import './HomeHero.css'

export default function HomeHero({ trailPaused }) {
  const introductionRef = useRef(null)

  useLayoutEffect(() => {
    const introduction = introductionRef.current
    const canvas = introduction.parentElement

    function centerHeadline() {
      const reservedHeight = introduction.offsetTop + introduction.getBoundingClientRect().height
      canvas.style.setProperty('--hero-headline-offset', reservedHeight / 2 + 'px')
    }

    const observer = new ResizeObserver(centerHeadline)
    observer.observe(introduction)
    observer.observe(canvas)
    centerHeadline()
    return () => observer.disconnect()
  }, [])

  return (
    <section className="v4-hero" aria-labelledby="home-title">
      <div className="v4-hero-canvas">
        <div className="v4-hero-introduction site-header-inset" ref={introductionRef}>
          <EditorialSectionHeading
            as="p"
            showDivider={false}
            tone="primary"
            title={(
              <>
                <span className="md:hidden">Hey, I&apos;m Gonen.</span>
                <span className="max-md:hidden">Hi, I&apos;m Gonen Maatuk.</span>
              </>
            )}
            caption={(
              <>
                <span className="md:hidden">Senior Product Designer and AI Builder</span>
                <span className="max-md:hidden">Senior Product Designer · Brand Designer · AI Builder</span>
              </>
            )}
          />
        </div>
        <HeroImageTrail paused={trailPaused} />
        <EditorialHeadline as="h1" id="home-title">
          <span>I build smart and</span>
          <span>beautiful experiences. Fast.</span>
        </EditorialHeadline>
      </div>
    </section>
  )
}
