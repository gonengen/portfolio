import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import EditorialSectionHeading from './EditorialSectionHeading'
import HiddenGallery from './hidden-gallery/HiddenGallery'
import { EditorialHeadline } from './case-study/EditorialHeader'
import './HomeHero.css'

const desktopRoles = ['Senior Product Designer', 'Brand Designer', 'Design Engineer']
const mobileRoles = [desktopRoles[0], desktopRoles[2], desktopRoles[1]]

function MobileRoles() {
  const [text, setText] = useState(mobileRoles[0])

  useEffect(() => {
    const animation = matchMedia('(width < 768px) and (prefers-reduced-motion: no-preference)')
    let timer

    function start() {
      clearTimeout(timer)
      setText(mobileRoles[0])
      if (!animation.matches) return

      let role = 0
      let length = mobileRoles[role].length
      let deleting = true

      function tick() {
        length += deleting ? -1 : 1
        setText(mobileRoles[role].slice(0, length))
        if (length === 0) {
          role = (role + 1) % mobileRoles.length
          deleting = false
          timer = setTimeout(tick, 180)
        } else if (length === mobileRoles[role].length) {
          deleting = true
          timer = setTimeout(tick, 2200)
        } else {
          timer = setTimeout(tick, deleting ? 35 : 55)
        }
      }

      timer = setTimeout(tick, 2200)
    }

    animation.addEventListener('change', start)
    start()
    return () => {
      clearTimeout(timer)
      animation.removeEventListener('change', start)
    }
  }, [])

  return (
    <span className="v4-hero-roles md:hidden">
      <span className="sr-only">{mobileRoles.join(', ')}</span>
      <span className="v4-hero-role-measure" aria-hidden="true">{mobileRoles[0]}|</span>
      <span className="v4-hero-role-text" aria-hidden="true">
        {text}<span className="v4-hero-role-cursor">|</span>
      </span>
    </span>
  )
}

export default function HomeHero({ galleryPaused }) {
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
            title={(
              <>
                <span className="md:hidden">Hey, I&apos;m Gonen.</span>
                <span className="max-md:hidden">Hi, I&apos;m Gonen Maatuk.</span>
              </>
            )}
            caption={(
              <>
                <MobileRoles />
                <span className="max-md:hidden">{desktopRoles.join(' · ')}</span>
              </>
            )}
          />
        </div>
        <HiddenGallery paused={galleryPaused} />
        <EditorialHeadline as="h1" id="home-title">
          <span>I build smart and</span>{' '}
          <span>beautiful experiences. Fast.</span>
        </EditorialHeadline>
      </div>
    </section>
  )
}
