import { useEffect, useRef, useSyncExternalStore } from 'react'
import EditorialMedia from './EditorialMedia'
import './EditorialScrollStack.css'

const holdDistance = 20
const entranceDistance = 75
const stepDistance = holdDistance + entranceDistance

const motionQuery = '(prefers-reduced-motion: no-preference)'

function subscribeToMotion(callback) {
  const preference = matchMedia(motionQuery)
  preference.addEventListener('change', callback)
  return () => preference.removeEventListener('change', callback)
}

function motionAllowed() {
  return matchMedia(motionQuery).matches
}

function AnimatedStack({ assets, rotations }) {
  const track = useRef(null)
  const panel = useRef(null)

  useEffect(() => {
    const section = track.current
    const sticky = panel.current
    const slides = Array.from(sticky.querySelectorAll('.editorial-scroll-stack-slide'))
    const captions = Array.from(sticky.querySelectorAll('.editorial-scroll-stack-caption'))
    const steps = slides.length - 1
    let frame = 0
    let current = 0

    function update() {
      frame = 0
      const remainingTravel = section.offsetHeight - sticky.offsetHeight
      const stickyTop = parseFloat(getComputedStyle(sticky).top)
      const progress = Math.min(1, Math.max(0, (stickyTop - section.getBoundingClientRect().top) / remainingTravel)) * steps
      let top = 0

      for (let index = 1; index < slides.length; index++) {
        const withinStep = (progress - index + 1) * stepDistance
        const fraction = Math.min(1, Math.max(0, (withinStep - holdDistance) / entranceDistance))
        const eased = fraction * fraction * (3 - 2 * fraction)
        const slide = slides[index]
        const offset = 1 - eased
        slide.style.transform = `translateY(calc((100% + var(--stack-clearance)) * ${offset})) rotate(${rotations[index] * eased}deg)`
        if (fraction > 0) top = index
      }

      if (current !== top) {
        captions[current].removeAttribute('data-current')
        captions[top].setAttribute('data-current', '')
        current = top
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    const resize = new ResizeObserver(schedule)
    resize.observe(section)
    resize.observe(sticky)
    window.addEventListener('scroll', schedule, { passive: true })
    update()
    return () => {
      resize.disconnect()
      window.removeEventListener('scroll', schedule)
      cancelAnimationFrame(frame)
    }
  }, [rotations])

  return (
    <div className="editorial-scroll-stack" ref={track} style={{ '--stack-travel': `${(assets.length - 1) * stepDistance}svh` }}>
      <div className="editorial-scroll-stack-panel" ref={panel}>
        <div className="editorial-scroll-stack-stage">
          {assets.map((asset) => (
            <div className="editorial-scroll-stack-slide" key={asset.id}>
              <EditorialMedia asset={{ ...asset, caption: undefined }} />
            </div>
          ))}
        </div>
        <div className="editorial-scroll-stack-captions type-caption" aria-hidden="true">
          {assets.map((asset, index) => (
            <p
              className="editorial-scroll-stack-caption"
              data-current={index === 0 ? '' : undefined}
              key={asset.id}
            >
              {asset.caption ?? asset.alt}
            </p>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function EditorialScrollStack({ assets, rotations }) {
  const animate = useSyncExternalStore(subscribeToMotion, motionAllowed, () => false)

  if (animate) return <AnimatedStack assets={assets} rotations={rotations} />

  return (
    <div className="mx-auto grid w-[90%] gap-[var(--spacing-element-y)]">
      {assets.map((asset) => (
        <EditorialMedia key={asset.id} asset={{ ...asset, caption: asset.caption ?? asset.alt }} />
      ))}
    </div>
  )
}
