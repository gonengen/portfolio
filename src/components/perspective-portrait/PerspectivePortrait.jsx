import { useLayoutEffect, useRef } from 'react'
import './PerspectivePortrait.css'

const artworkLabels = [
  'Guitar pick with a lightning bolt',
  'Basketball',
  'Heart',
  'Brain',
  'Portrait of Gonen Maatuk',
]
const finalStage = artworkLabels.length - 1
const readingHold = .68
const finalHold = 1.08
const clamp = (value) => Math.max(0, Math.min(1, value))
const ease = (value) => value * value * (3 - 2 * value)

function storyFrame(progress) {
  const elapsed = progress * (finalStage + finalHold)
  const stage = Math.min(finalStage, Math.floor(elapsed))
  const transition = stage === finalStage ? 0 : clamp((elapsed - stage - readingHold) / (1 - readingHold))
  return { stage, transition }
}

export default function PerspectivePortrait({ insights }) {
  const trackRef = useRef(null)
  const stageRef = useRef(null)
  const artRef = useRef(null)

  useLayoutEffect(() => {
    const track = trackRef.current
    const stageElement = stageRef.current
    const art = artRef.current
    const panels = [...stageElement.querySelectorAll('.perspective-story-panel')]
    const stills = [...stageElement.querySelectorAll('.perspective-story-still')]
    const staticPreference = matchMedia('(prefers-reduced-motion: reduce), (max-height: 520px)')
    const mobile = matchMedia('(width < 768px)')
    const visible = new Set()
    const renders = new Map()
    const lastFrames = new Map()
    let rendererModule
    let loading
    let disposed = false
    let frame = 0

    function paint(canvas, stage, progress) {
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      if (!width || !height) return
      const key = [stage, progress, width, height, window.devicePixelRatio].join(':')
      if (lastFrames.get(canvas) === key) return
      if (!renders.has(canvas)) renders.set(canvas, rendererModule.createPortraitRenderer(canvas))
      renders.get(canvas)(stage, progress, width, height)
      lastFrames.set(canvas, key)
    }

    function draw() {
      frame = 0
      if (document.hidden) return
      if (staticPreference.matches) {
        stills.forEach((canvas, index) => {
          if (visible.has(canvas)) paint(canvas, index, 0)
        })
        return
      }
      if (!visible.has(stageElement)) return

      const travel = Math.max(1, track.offsetHeight - stageElement.offsetHeight)
      const { stage, transition } = storyFrame(clamp(-track.getBoundingClientRect().top / travel))
      const amount = ease(transition)
      paint(art, stage, amount)
      const center = stage === finalStage ? 1 : stage === finalStage - 1 ? amount : 0
      const dx = (stageElement.clientWidth - art.clientWidth) / 2 - art.offsetLeft
      const dy = (stageElement.clientHeight - art.clientHeight) / 2 - art.offsetTop
      art.style.translate = `${center * dx}px ${center * dy}px`
      track.dataset.stage = String(stage)

      panels.forEach((panel, index) => {
        const outgoing = index === stage
        const incoming = index === stage + 1
        const opacity = outgoing ? 1 - ease(clamp(transition / .52)) : incoming ? ease(clamp((transition - .48) / .52)) : 0
        const movement = outgoing ? -18 * amount : incoming ? 18 * (1 - amount) : 0
        panel.style.opacity = opacity
        panel.style.pointerEvents = opacity > .5 ? 'auto' : 'none'
        panel.style.transform = mobile.matches ? `translateX(${movement}%)` : ''
      })
    }

    function schedule() {
      if (!visible.size || document.hidden) return
      if (!rendererModule) {
        loading ??= import('./portraitRenderer').then((module) => {
          if (disposed) return
          rendererModule = module
          schedule()
        }).catch((error) => {
          if (!disposed) console.error('Unable to load About artwork.', error)
        })
      } else if (!frame) {
        frame = requestAnimationFrame(draw)
      }
    }

    const intersection = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target)
        else visible.delete(entry.target)
      }
      schedule()
    })

    function updateLayout() {
      track.toggleAttribute('data-static', staticPreference.matches)
      intersection.disconnect()
      visible.clear()
      if (staticPreference.matches) {
        window.removeEventListener('scroll', schedule)
        stills.forEach((canvas) => intersection.observe(canvas))
      } else {
        window.addEventListener('scroll', schedule, { passive: true })
        intersection.observe(stageElement)
      }
    }

    const resize = new ResizeObserver(schedule)
    resize.observe(stageElement)
    resize.observe(art)
    staticPreference.addEventListener('change', updateLayout)
    mobile.addEventListener('change', schedule)
    window.addEventListener('resize', schedule, { passive: true })
    document.addEventListener('visibilitychange', schedule)
    updateLayout()

    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      intersection.disconnect()
      resize.disconnect()
      staticPreference.removeEventListener('change', updateLayout)
      mobile.removeEventListener('change', schedule)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      document.removeEventListener('visibilitychange', schedule)
    }
  }, [])

  return (
    <section className="perspective-story" ref={trackRef} aria-label="Experiences that shaped me">
      <div className="perspective-story-stage" ref={stageRef}>
        <canvas className="perspective-story-art" ref={artRef} role="img" aria-label="A guitar pick, basketball, heart and brain transform into a portrait of Gonen Maatuk" />
        <div className="perspective-story-copy">
          {insights.map(({ id, lead, emphasis }, index) => (
            <div className="perspective-story-panel" key={id}>
              <canvas className="perspective-story-still" role="img" aria-label={artworkLabels[index]} />
              <p className="type-body">
                <span className="perspective-story-lead">{lead}</span>{' '}
                <em className="type-body-quote">{emphasis}</em>
              </p>
            </div>
          ))}
        </div>
        <canvas className="perspective-story-still perspective-story-final" role="img" aria-label={artworkLabels[finalStage]} />
      </div>
    </section>
  )
}
