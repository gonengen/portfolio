import { useEffect, useRef } from 'react'
import { EditorialHeadline } from './case-study/EditorialHeader'
import faceIcon from '@assets/Icons/Property 1=face_5.svg'
import './HomeHero.css'

const heroImages = Object.entries(import.meta.glob('../../assets/home-v4/hero-trail/*.png', {
  eager: true,
  import: 'default',
  query: '?url',
})).sort(([left], [right]) => left.localeCompare(right, 'en', { numeric: true })).map(([, src]) => src)

const speed = 45
const cornerTolerance = 0.000001

function BouncingImage() {
  const spriteRef = useRef(null)

  useEffect(() => {
    const sprite = spriteRef.current
    const canvas = sprite.parentElement
    const images = Array.from(sprite.querySelectorAll('img'))
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let index = 0
    let x = 0
    let y = 0
    let dx = speed
    let dy = speed
    let maxX = 0
    let maxY = 0
    let frame
    let previous
    let visible = false
    let ready = false
    let disposed = false

    function position() {
      sprite.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }

    function measure() {
      maxX = canvas.clientWidth - sprite.offsetWidth
      maxY = canvas.clientHeight - sprite.offsetHeight
      x = Math.max(0, Math.min(x, maxX))
      y = Math.max(0, Math.min(y, maxY))
      position()
      updatePlayback()
    }

    function advanceImage() {
      images[index].hidden = true
      index = (index + 1) % images.length
      images[index].hidden = false
    }

    function tick(now) {
      let remaining = previous === undefined ? 0 : Math.min((now - previous) / 1000, 0.05)
      previous = now

      while (remaining > 0) {
        const toX = ((dx > 0 ? maxX : 0) - x) / dx
        const toY = ((dy > 0 ? maxY : 0) - y) / dy
        const step = Math.min(remaining, toX, toY)
        x += dx * step
        y += dy * step
        remaining -= step

        const hitX = Math.abs(toX - step) < cornerTolerance
        const hitY = Math.abs(toY - step) < cornerTolerance
        if (hitX) {
          x = dx > 0 ? maxX : 0
          dx = -dx
        }
        if (hitY) {
          y = dy > 0 ? maxY : 0
          dy = -dy
        }
        if (hitX || hitY) advanceImage()
      }

      position()
      frame = requestAnimationFrame(tick)
    }

    function updatePlayback() {
      const shouldPlay = ready && visible && !motion.matches && maxX > 0 && maxY > 0
      if (shouldPlay && frame === undefined) {
        frame = requestAnimationFrame(tick)
      } else if (!shouldPlay) {
        cancelAnimationFrame(frame)
        frame = undefined
        previous = undefined
      }
    }

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      updatePlayback()
    })
    const resize = new ResizeObserver(measure)
    intersection.observe(canvas)
    resize.observe(canvas)
    resize.observe(sprite)
    motion.addEventListener('change', updatePlayback)
    measure()

    Promise.allSettled(images.map((image) => image.decode())).then(() => {
      if (disposed) return
      ready = true
      updatePlayback()
    })

    return () => {
      disposed = true
      intersection.disconnect()
      resize.disconnect()
      motion.removeEventListener('change', updatePlayback)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="v4-hero-sprite" ref={spriteRef} aria-hidden="true">
      {heroImages.map((src, index) => <img key={src} src={src} alt="" hidden={index !== 0} />)}
    </div>
  )
}

export default function HomeHero() {
  return (
    <section className="v4-hero" aria-labelledby="home-title">
      <div className="v4-hero-canvas">
        <BouncingImage />
        <EditorialHeadline as="h1" id="home-title">
          <span>I build smart and</span>
          <span>beautiful experiences. Fast.</span>
        </EditorialHeadline>
      </div>
      <p className="editorial-header-meta type-caption">
        <img src={faceIcon} alt="" width="24" height="24" />
        <span>Senior Product Designer · Brand Designer · AI Builder</span>
      </p>
    </section>
  )
}
