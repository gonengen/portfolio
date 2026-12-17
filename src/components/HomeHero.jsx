import { Fragment, useEffect, useRef } from 'react'
import { EditorialHeadline } from './case-study/EditorialHeader'
import faceIcon from '@assets/Icons/Property 1=face_5.svg'
import './HomeHero.css'

const trailAssets = Object.entries(import.meta.glob('../../assets/home-v4/hero-trail/*.png', {
  eager: true,
  import: 'default',
  query: '?url',
})).sort(([left], [right]) => left.localeCompare(right, 'en', { numeric: true })).map(([, src]) => src)

const revealDistance = 100
const visibleLimit = 3

function HeroTrail() {
  const canvas = useRef(null)

  useEffect(() => {
    const region = canvas.current
    const images = Array.from(region.querySelectorAll('img'))
    const active = []
    let lastPosition
    let distance = 0
    let nextImage = 0
    let preloaded = false
    let disposed = false

    Promise.allSettled(images.map((image) => image.decode())).then(() => {
      if (!disposed) preloaded = true
    })

    function resetPosition() {
      lastPosition = undefined
      distance = 0
    }

    function reveal(event) {
      const image = images[nextImage]
      if (!image?.naturalWidth) return
      nextImage = (nextImage + 1) % images.length

      if (active.length >= visibleLimit) active.shift().cancel()

      const bounds = region.getBoundingClientRect()
      image.style.left = `${event.clientX - bounds.left}px`
      image.style.top = `${event.clientY - bounds.top}px`
      image.style.zIndex = String(nextLayer++)

      const animation = image.animate([
        { opacity: 0, transform: 'scale(.95)', offset: 0, easing: 'ease-out' },
        { opacity: 1, transform: 'scale(1)', offset: .16 },
        { opacity: 1, transform: 'scale(1)', offset: .24, easing: 'ease-in-out' },
        { opacity: 0, transform: 'scale(1)', offset: 1 },
      ], { duration: 1000 })
      active.push(animation)
      animation.onfinish = () => {
        const index = active.indexOf(animation)
        if (index >= 0) active.splice(index, 1)
      }
    }

    let nextLayer = 1

    function handleMove(event) {
      if (!preloaded || event.pointerType === 'touch' || !region.getClientRects().length) return

      const position = { x: event.clientX, y: event.clientY }
      if (lastPosition) {
        distance += Math.hypot(position.x - lastPosition.x, position.y - lastPosition.y)
      }
      if (!lastPosition || distance >= revealDistance) {
        reveal(event)
        distance = 0
      }
      lastPosition = position
    }

    function clearTrail() {
      resetPosition()
      for (const animation of active.splice(0)) animation.cancel()
    }

    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
    const desktopPointer = matchMedia('(min-width: 48rem) and (hover: hover) and (pointer: fine)')
    region.addEventListener('pointermove', handleMove, { passive: true })
    region.addEventListener('pointerleave', resetPosition)
    reducedMotion.addEventListener('change', clearTrail)
    desktopPointer.addEventListener('change', clearTrail)

    return () => {
      disposed = true
      region.removeEventListener('pointermove', handleMove)
      region.removeEventListener('pointerleave', resetPosition)
      reducedMotion.removeEventListener('change', clearTrail)
      desktopPointer.removeEventListener('change', clearTrail)
      clearTrail()
    }
  }, [])

  return (
    <div className="v4-hero-canvas" ref={canvas} aria-hidden="true">
      {trailAssets.map((src) => <img key={src} src={src} alt="" width="160" height="160" />)}
    </div>
  )
}

const titleParts = ['I build', 'smart and', 'beautiful', 'experiences.']

export default function HomeHero() {
  return (
    <section className="v4-hero" aria-labelledby="home-title">
      <EditorialHeadline as="h1" id="home-title">
        {titleParts.map((part, index) => (
          <Fragment key={part}>
            {index > 0 && ' '}
            {part}
            {index < titleParts.length - 1 && (
              <img className="v4-hero-inline-art" src={trailAssets[index]} alt="" aria-hidden="true" />
            )}
          </Fragment>
        ))}
        <br />
        Fast.
      </EditorialHeadline>
      <HeroTrail />
      <p className="editorial-header-meta">
        <img src={faceIcon} alt="" width="24" height="24" />
        <span>Senior Product Designer · Brand Designer · AI Builder</span>
      </p>
    </section>
  )
}
